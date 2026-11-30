# NileCart Access-Control Engine (Bonus 1)

A small Python program that makes real **Allow / Deny** decisions for NileCart roles and writes every decision to an **audit log**.
Fictional case, sample data only. No internet and no extra packages needed (Python 3.8+ standard library).

## Run it (from a clean folder)
    python3 run_tests.py

This runs the eight documented tests T1-T8, then the full automated suite, and writes:
- `results/test_results.txt` - the real test output
- `logs/audit_log.jsonl` - sample audit log (one JSON line per decision)

Run only the automated suite: `python3 -m unittest discover -s tests -t . -v`

## Folder
| Path | What it is |
|---|---|
| `data/policy.json` | The matrix (4 roles x 5 resources), the reason for every cell, and the logic rules L1-L3 (from P2) |
| `data/users.json` | Fictional sample users (PIP data) |
| `engine/access_engine.py` | PAP, PIP, PDP and PEP |
| `tests/` | T1-T8 (`cases.py`) and the automated tests (`test_access.py`) |
| `run_tests.py` | Runs everything and saves results |

## Rules as formulas
    ALLOW = account_active AND role_allows(role, resource, action) AND conditions_ok
    L3: account_active is false -> DENY, whatever the role
    L1: for A8, conditions_ok includes mfa_verified
    L2: for A4 update/export, conditions_ok includes (approver exists AND approver != requester
        AND approver.can_approve_payment AND approver is active)
    Matrix conditions: assigned_only (Customer support, A1), pick_list (Warehouse, A1),
        delivery_fields_only (Warehouse, A2)

## How a decision is made (PDP order)
1. Unknown user, resource or action -> **Deny** (default deny, AC3)
2. **L3** disabled account -> Deny everything (AC8)
3. **Matrix**: the role must have the action on the resource (AC1-AC3, AC11)
4. Matrix constraints: assigned orders only, pick list only, delivery fields only (AC11, AC6)
5. **L1** admin console (A8) needs MFA (AC7)
6. **L2** update/export of payment reports (A4) needs a different approver with `can_approve_payment` (AC4)

## Request fields
`user_id`, `action` (read / update / export / request / approve), `resource` (A1, A2, A3, A4, A8), plus optional facts:
`mfa_verified`, `approved_by`, `order_assigned_to`, `on_pick_list`, `fields`.

## Assumptions (not stated in P2, chosen by Member 3 - to be confirmed)
1. Actions are read, update, export, request and approve. Second approval of payment-report changes and exports is handled by rule L2.
2. The Finance Manager is a user with the Finance officer role plus `can_approve_payment` (not a fifth role).
3. Refunds are part of A4 "Payment reports and refunds" (Member 1 handover). Customer support may only `request` a refund; the Finance officer may `approve` it (P2 5.5.3 role descriptions). P2 has no AC statement for refunds yet; Member 2 should add one.
4. Managers own assets and are not users in the matrix (AS15).
5. "Assigned orders" = `order_assigned_to` equals the user. "Delivery fields" = order_id, customer_name, delivery_address, phone.
6. Anything not clearly allowed is denied (AC3).

## Limits
The audit log is for accountability, not monitoring (AC10). The engine is a prototype: no real login, no database, MFA is a flag passed in the request.
