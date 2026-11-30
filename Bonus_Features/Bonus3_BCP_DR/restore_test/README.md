# Sample Backup/Restore Exercise

## Purpose

Demonstrate a repeatable backup-copy and restore procedure on three synthetic NileCart CSV files, verify byte-level equality with SHA-256, detect a changed test copy, and record elapsed recovery time plus scenario-only data age. This supports CT3 and R4/R5/R6; it does not test production infrastructure.

## Run

With Node.js installed, from this folder run:

```powershell
node run_restore_test.js
```

The script uses only Node.js built-ins. It creates/refreshes `backup/`, `restored/`, `tamper_test/`, and `results/` beneath this directory. It never modifies `sample_data/`. The tamper check changes only a disposable copy under `tamper_test/`.

## Test design

- Synthetic incident time is the start of the run.
- The synthetic source snapshot is labelled as 30 minutes before that incident time. This is deliberately within the proposed one-hour RPO for the test case; it is scenario metadata, not evidence of a real scheduled backup.
- Restore elapsed time is measured by the script from exercise start through restore/hash checks. Compare it against the four-hour illustrative RTO for the critical order service, but do not infer production performance from this local test.
- Original and restored file SHA-256 values should match. The altered disposable backup copy should not match its original hash.
- Outputs: `results/restore_results.csv` and `results/restore_run.log`.

## Acceptance criteria

1. All three original/restored comparisons are `MATCH`.
2. Tamper check is `DETECTED` (different SHA-256).
3. Actual elapsed restore duration is recorded and is below the selected scenario RTO.
4. Synthetic data age is recorded and within the selected scenario RPO.
5. Any failure is reported, not hidden; rerun only after documenting the correction.

## Limitations

This is a local copy of synthetic files. It does not validate account recovery, application consistency, encrypted backups, offline/immutable storage, network isolation, production throughput, external service SLAs, or business-owner acceptance. The 30-minute age is set by the scenario metadata and is not a measured production recovery point.
