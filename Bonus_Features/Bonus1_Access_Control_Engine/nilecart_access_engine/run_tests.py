"""Runs the documented tests T1-T8 (writing the sample audit log) and the full automated suite.
Writes results/test_results.txt. Run:  python3 run_tests.py"""
import os
import sys
import unittest
import datetime

HERE = os.path.dirname(os.path.abspath(__file__))
sys.path.insert(0, HERE)
from engine import Request
from engine.access_engine import build_engine, DEFAULT_LOG
from tests.cases import TCASES

out = []
def say(s=""):
    print(s); out.append(s)

if os.path.exists(DEFAULT_LOG):
    os.remove(DEFAULT_LOG)
pep = build_engine()

say(f"NileCart access engine test run - {datetime.datetime.now().isoformat(timespec='seconds')}")
say("Part 1: documented tests T1-T8 (actual results from the engine)")
say(f"{'ID':<4}{'Rule':<26}{'Risk':<9}{'Expected':<9}{'Actual':<8}{'Status':<7}Reason")
bad = 0
for tid, desc, rule, risk, kw, expected in TCASES:
    d = pep.enforce(Request(**kw))
    status = "PASS" if d.decision == expected else "FAIL"
    bad += status == "FAIL"
    say(f"{tid:<4}{rule:<26}{risk:<9}{expected:<9}{d.decision:<8}{status:<7}{d.reason}")
say(f"T1-T8: {len(TCASES)-bad} passed, {bad} failed. Audit log: logs/audit_log.jsonl")
say()
say("Part 2: full automated suite (matrix match, rule deny tests, constraints, audit log)")
suite = unittest.defaultTestLoader.discover(os.path.join(HERE, "tests"), top_level_dir=HERE)
class W:
    def write(self, s): sys.stdout.write(s); out.append(s.rstrip("\n"))
    def flush(self): pass
res = unittest.TextTestRunner(stream=W(), verbosity=2).run(suite)
os.makedirs(os.path.join(HERE, "results"), exist_ok=True)
with open(os.path.join(HERE, "results", "test_results.txt"), "w", encoding="utf-8") as f:
    f.write("\n".join(out) + "\n")
sys.exit(0 if (bad == 0 and res.wasSuccessful()) else 1)
