"""The eight documented access tests T1-T8. 'expected' is what the policy says should happen.
The ACTUAL result is only ever produced by running the engine (run_tests.py)."""

TCASES = [
    ("T1", "Finance officer exports a payment report with the Finance Manager's approval",
     "L2", "R7", dict(user_id="u04", action="export", resource="A4", approved_by="u05"), "Allow"),
    ("T2", "Finance officer exports a payment report with NO second approval",
     "L2", "R7", dict(user_id="u04", action="export", resource="A4"), "Deny"),
    ("T3", "IT administrator updates admin settings after completing MFA",
     "L1", "R8", dict(user_id="u06", action="update", resource="A8", mfa_verified=True), "Allow"),
    ("T4", "IT administrator updates admin settings WITHOUT MFA",
     "L1", "R2, R8", dict(user_id="u06", action="update", resource="A8", mfa_verified=False), "Deny"),
    ("T5", "Customer support user with a DISABLED account reads customer data",
     "L3", "R3", dict(user_id="u02", action="read", resource="A2"), "Deny"),
    ("T6", "Customer support reads an order that is assigned to someone else",
     "AC11 (matrix constraint)", "R3", dict(user_id="u01", action="read", resource="A1", order_assigned_to="u99"), "Deny"),
    ("T7", "Warehouse staff (wrong role) reads a payment report",
     "RBAC matrix", "R3, R7", dict(user_id="u03", action="read", resource="A4"), "Deny"),
    ("T8", "Customer support tries to approve a refund (only Finance approves)",
     "RBAC matrix", "R2, R7", dict(user_id="u01", action="approve", resource="A4"), "Deny"),
]
