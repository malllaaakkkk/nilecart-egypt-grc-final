"""NileCart Access-Control Engine (Bonus 1).

Four parts, named after the standard authorization model:
  PAP - Policy Administration Point: loads the policy (matrix + rules) from data/policy.json
  PIP - Policy Information Point: supplies facts about users from data/users.json
  PDP - Policy Decision Point: decides Allow or Deny and gives a reason
  PEP - Policy Enforcement Point: the gate that asks the PDP and writes the audit log

The matrix and rules come from policy P2 (AC1-AC11). Nothing is allowed unless the
matrix says so (default deny, AC3). The audit log is for accountability, not monitoring (AC10).
All users and data are fictional sample data.
"""
import json
import os
import datetime
from dataclasses import dataclass, field
from typing import Optional

BASE = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DEFAULT_POLICY = os.path.join(BASE, "data", "policy.json")
DEFAULT_USERS = os.path.join(BASE, "data", "users.json")
DEFAULT_LOG = os.path.join(BASE, "logs", "audit_log.jsonl")


@dataclass
class Request:
    user_id: str
    action: str
    resource: str
    # Extra facts sent with the request (all optional):
    mfa_verified: bool = False             # L1: MFA completed in this session
    approved_by: Optional[str] = None      # L2: user id of the second approver
    order_assigned_to: Optional[str] = None  # constraint assigned_only
    on_pick_list: bool = False             # constraint pick_list
    fields: list = field(default_factory=list)  # constraint delivery_fields_only


@dataclass
class Decision:
    decision: str          # "Allow" or "Deny"
    reason: str
    rules: list            # e.g. ["L3"], ["matrix", "L1"]


class PAP:
    """Loads and holds the policy."""

    def __init__(self, path=DEFAULT_POLICY):
        with open(path, encoding="utf-8") as f:
            self.policy = json.load(f)

    def permission(self, role, resource):
        return self.policy["matrix"].get(role, {}).get(resource)

    def reason(self, role, resource):
        return self.policy["matrix_reasons"].get(role, {}).get(resource, "Not allowed by the matrix (AC3).")


class PIP:
    """Gives facts about users."""

    def __init__(self, path=DEFAULT_USERS):
        with open(path, encoding="utf-8") as f:
            self.users = json.load(f)["users"]

    def get(self, user_id):
        return self.users.get(user_id)


class PDP:
    """Makes the decision. Order: default deny -> L3 -> matrix -> constraints -> L1 -> L2."""

    def __init__(self, pap, pip):
        self.pap = pap
        self.pip = pip

    def decide(self, req: Request) -> Decision:
        policy = self.pap.policy
        user = self.pip.get(req.user_id)

        if user is None:
            return Decision("Deny", "Unknown user (AC3 default deny).", ["default"])
        if req.resource not in policy["resources"] or req.action not in policy["actions"]:
            return Decision("Deny", "Unknown resource or action (AC3 default deny).", ["default"])

        # L3: disabled account is denied everything (AC8)
        if user["status"] != "active":
            return Decision("Deny", "L3: account is disabled; all access is denied (AC8).", ["L3"])

        role = user["role"]
        perm = self.pap.permission(role, req.resource)

        # Matrix check (AC1-AC3)
        if perm is None or req.action not in perm["allow"]:
            return Decision("Deny", self.pap.reason(role, req.resource) + f" Action '{req.action}' not allowed.", ["matrix"])

        # Constraints that belong to the matrix cell
        c = perm.get("constraint")
        if c == "assigned_only" and req.order_assigned_to != req.user_id:
            return Decision("Deny", "Constraint: order is not assigned to this user (AC11).", ["matrix", "assigned_only"])
        if c == "pick_list" and not req.on_pick_list:
            return Decision("Deny", "Constraint: order is not on the pick list (AC11).", ["matrix", "pick_list"])
        if c == "delivery_fields_only":
            extra = [x for x in req.fields if x not in policy["delivery_fields"]]
            if extra:
                return Decision("Deny", f"Constraint: only delivery fields may be read; not {extra} (AC6).", ["matrix", "delivery_fields_only"])

        # L1: admin console needs MFA (AC7)
        if req.resource == "A8" and not req.mfa_verified:
            return Decision("Deny", "L1: MFA has not been completed for the admin console (AC7).", ["matrix", "L1"])

        # L2: second approval for update/export of payment reports (AC4)
        if req.resource == "A4" and req.action in ("update", "export"):
            approver = self.pip.get(req.approved_by) if req.approved_by else None
            if approver is None:
                return Decision("Deny", "L2: a second approval is required for this action (AC4).", ["matrix", "L2"])
            if req.approved_by == req.user_id:
                return Decision("Deny", "L2: the approver must be a different person (AC4).", ["matrix", "L2"])
            if approver["status"] != "active" or not approver.get("can_approve_payment"):
                return Decision("Deny", "L2: the approver is not allowed to approve payment reports (AC4).", ["matrix", "L2"])
            return Decision("Allow", f"Matrix allows {role} {req.action} on {req.resource}; L2 second approval by {req.approved_by} accepted (AC4).", ["matrix", "L2"])

        rules = ["matrix"] + (["L1"] if req.resource == "A8" else [])
        return Decision("Allow", f"Matrix allows {role} {req.action} on {req.resource} ({perm['ref']}).", rules)


class PEP:
    """The gate. Asks the PDP, writes one audit line per decision, returns the decision."""

    def __init__(self, pdp, log_path=DEFAULT_LOG):
        self.pdp = pdp
        self.log_path = log_path
        os.makedirs(os.path.dirname(log_path), exist_ok=True)
        self._n = 0

    def enforce(self, req: Request) -> Decision:
        d = self.pdp.decide(req)
        self._n += 1
        user = self.pdp.pip.get(req.user_id)
        entry = {
            "time": datetime.datetime.now(datetime.timezone.utc).isoformat(timespec="seconds"),
            "seq": self._n,
            "user": req.user_id,
            "role": user["role"] if user else None,
            "action": req.action,
            "resource": req.resource,
            "mfa_verified": req.mfa_verified,
            "approved_by": req.approved_by,
            "decision": d.decision,
            "rules": d.rules,
            "reason": d.reason,
        }
        with open(self.log_path, "a", encoding="utf-8") as f:
            f.write(json.dumps(entry, ensure_ascii=False) + "\n")
        return d


def build_engine(policy_path=DEFAULT_POLICY, users_path=DEFAULT_USERS, log_path=DEFAULT_LOG):
    return PEP(PDP(PAP(policy_path), PIP(users_path)), log_path)
