import os
import sys
import json
import tempfile
import unittest

sys.path.insert(0, os.path.dirname(os.path.dirname(os.path.abspath(__file__))))
from engine import Request
from engine.access_engine import build_engine
from tests.cases import TCASES

ROLE_USER = {"Customer support": "u01", "Warehouse staff": "u03",
             "Finance officer": "u04", "IT administrator": "u06"}
RESOURCES = ["A1", "A2", "A3", "A4", "A8"]
ACTIONS = ["read", "update", "export", "request", "approve"]

# Expected matrix typed by hand from the report (NOT read from policy.json),
# so the test proves that the engine's policy file matches the matrix in the report.
EXPECTED_ALLOW = {
    ("Customer support", "A1"): {"read"},
    ("Customer support", "A2"): {"read"},
    ("Customer support", "A4"): {"request"},
    ("Warehouse staff", "A1"): {"read"},
    ("Warehouse staff", "A2"): {"read"},
    ("Warehouse staff", "A3"): {"read", "update"},
    ("Finance officer", "A4"): {"read", "update", "export", "approve"},
    ("IT administrator", "A8"): {"read", "update"},
}


class Base(unittest.TestCase):
    def setUp(self):
        self.tmp = tempfile.NamedTemporaryFile(delete=False, suffix=".jsonl")
        self.tmp.close()
        self.pep = build_engine(log_path=self.tmp.name)

    def tearDown(self):
        os.unlink(self.tmp.name)

    def log_lines(self):
        with open(self.tmp.name, encoding="utf-8") as f:
            return [json.loads(x) for x in f if x.strip()]


class TestDocumentedTests(Base):
    """T1-T8 from the report."""

    def test_T1_T8(self):
        for tid, desc, rule, risk, kw, expected in TCASES:
            with self.subTest(test=tid):
                self.assertEqual(self.pep.enforce(Request(**kw)).decision, expected, f"{tid}: {desc}")


class TestMatrixMatchesReport(Base):
    """Engine == matrix: every role x resource x action, with all conditions satisfied."""

    def test_full_matrix(self):
        for role, uid in ROLE_USER.items():
            for res in RESOURCES:
                for act in ACTIONS:
                    req = Request(user_id=uid, action=act, resource=res, mfa_verified=True,
                                  approved_by="u05", order_assigned_to=uid, on_pick_list=True,
                                  fields=["delivery_address"])
                    expected = "Allow" if act in EXPECTED_ALLOW.get((role, res), set()) else "Deny"
                    with self.subTest(role=role, resource=res, action=act):
                        self.assertEqual(self.pep.enforce(req).decision, expected)


class TestRulesDeliberateDeny(Base):
    """Every logic rule has at least one deliberate Deny test."""

    def test_L1_no_mfa(self):
        d = self.pep.enforce(Request("u06", "read", "A8", mfa_verified=False))
        self.assertEqual(d.decision, "Deny"); self.assertIn("L1", d.rules)

    def test_L2_self_approval(self):
        d = self.pep.enforce(Request("u05", "export", "A4", approved_by="u05"))
        self.assertEqual(d.decision, "Deny"); self.assertIn("L2", d.rules)

    def test_L2_approver_without_permission(self):
        d = self.pep.enforce(Request("u04", "update", "A4", approved_by="u06"))
        self.assertEqual(d.decision, "Deny"); self.assertIn("L2", d.rules)

    def test_L2_read_needs_no_approval(self):
        self.assertEqual(self.pep.enforce(Request("u04", "read", "A4")).decision, "Allow")

    def test_L3_disabled_account(self):
        for res in RESOURCES:
            d = self.pep.enforce(Request("u02", "read", res, mfa_verified=True, order_assigned_to="u02"))
            self.assertEqual(d.decision, "Deny"); self.assertEqual(d.rules, ["L3"])


class TestConstraintsAndDefaults(Base):
    def test_warehouse_other_fields_denied(self):
        d = self.pep.enforce(Request("u03", "read", "A2", fields=["delivery_address", "email"]))
        self.assertEqual(d.decision, "Deny")

    def test_warehouse_not_on_pick_list_denied(self):
        self.assertEqual(self.pep.enforce(Request("u03", "read", "A1", on_pick_list=False)).decision, "Deny")

    def test_support_requests_but_cannot_approve_refund(self):
        self.assertEqual(self.pep.enforce(Request("u01", "request", "A4")).decision, "Allow")
        self.assertEqual(self.pep.enforce(Request("u01", "approve", "A4")).decision, "Deny")
        self.assertEqual(self.pep.enforce(Request("u04", "approve", "A4")).decision, "Allow")

    def test_unknown_user_denied(self):
        self.assertEqual(self.pep.enforce(Request("u404", "read", "A1")).decision, "Deny")

    def test_unknown_resource_and_action_denied(self):
        self.assertEqual(self.pep.enforce(Request("u01", "read", "A9")).decision, "Deny")
        self.assertEqual(self.pep.enforce(Request("u01", "delete", "A1")).decision, "Deny")


class TestAuditLog(Base):
    def test_every_decision_is_logged(self):
        self.pep.enforce(Request("u01", "read", "A2"))
        self.pep.enforce(Request("u01", "read", "A4"))
        lines = self.log_lines()
        self.assertEqual(len(lines), 2)
        for k in ("time", "user", "role", "action", "resource", "decision", "reason", "rules"):
            self.assertIn(k, lines[0])
        self.assertEqual([x["decision"] for x in lines], ["Allow", "Deny"])


if __name__ == "__main__":
    unittest.main(verbosity=2)
