# Member 4 Evidence Checklist

## BCP/DR

- [x] BIA table links business processes to project assets, impact, and priority.
- [x] Proposed RTO/RPO targets include rationale and are explicitly marked as unapproved assumptions.
- [x] Continuity and recovery steps cover website/order intake, inventory/order data, account compromise, and payment-gateway disruption.
- [x] Repeatable local restore script and synthetic CSV inputs are included.
- [x] Actual local file-copy test was run; three restored file hashes matched and the altered disposable copy was detected.
- [x] Actual elapsed duration and scenario data-age assumption are recorded in `BCP_DR/restore_test/results/`.
- [ ] Obtain owner approval for RTO/RPO and verify separate offline/immutable backup implementation.

## Awareness mini-app

- [x] Arabic RTL static app source (HTML/CSS/JavaScript) and six scenarios included.
- [x] Automated logic test passed; see `Awareness_App/test_results.txt`.
- [x] Browser-rendered screenshots captured for welcome, question, feedback, and illustrative results screens.
- [ ] Confirm visual appearance on the class's target browser and mobile device before submission.

## Submission caveat

Do not mark uncompleted owner approval as obtained. The sample-file exercise does not prove production recovery or offline backup deployment; the illustrative results-screen screenshot is not an employee training record.
