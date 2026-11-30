# NileCart Egypt — Governance, Risk and Compliance (GRC) Project

> **Status:** Fictional academic case study. The organization, people, records, systems, scenarios, and figures in this package are illustrative and do not represent a real organization.

This package contains the integrated final report for Sections 1–9, the team members’ source materials, and the completed **Bonus 1, Bonus 3, and Bonus 4** deliverables. The presentation and Bonus 2 are intentionally excluded from this submission.

## Project overview

NileCart Egypt is a fictional e-commerce retailer used to demonstrate an end-to-end cybersecurity GRC workflow: business context and data flows; assets, risks, and illustrative financial estimates; control selection; policies and governance; access control; business continuity and disaster recovery; and security-awareness training.

The final report is available as `Final_Report.docx`, with a searchable Markdown version at `Final_Report.md`. Original member materials are retained under `Core_Project/`. Completed bonus deliverables, source code, test artifacts, and supporting evidence are grouped under `Bonus_Features/`.

## Team responsibilities

| Member | Responsibility | Included materials |
|---|---|---|
| **Member 1 — Business and risk foundation** | Sections 2–4: business description and data flows, asset inventory, risk register and assessment, financial estimates, and treatment decision. | `NileCart_Risk_Workbook.xlsx`, the Sections 2–4 report, the source package, and the handover summary. |
| **Member 2 — Policies and governance** | Sections 5–6: policies and procedures, RACI, KPIs, and governance/compliance mapping. | Original Sections 2–6 report source, source note, and Member 1-to-Member 2 handover file. |
| **Member 3 — Access governance** | Section 7 and Bonus 1: role/resource matrix, access rules, executable Allow/Deny engine, tests, and audit log. | Section 7 source documents, Bonus 1 reports, Python engine, and test artifacts. |
| **Member 4 — Resilience and awareness** | Sections 8–9, Bonus 3, and Bonus 4: BIA, BCP/DR plans, a synthetic-data restore exercise, and an Arabic awareness mini-app. | Continuity and recovery plans, synthetic test files/results, the mini-app, and interface preview images. |

## File-by-file guide

All paths below are relative to the repository root, `NileCart_Final_Submission/`.

### Root files and final report

| File | Description |
|---|---|
| `README.md` | This guide to the project, team responsibilities, files, test commands, evidence limits, and open follow-ups. |
| `README_Submission_Summary.md` | Short English summary of the final submission package. |
| `Final_Report.docx` | Formatted Word version of the integrated final report covering Sections 1–9. |
| `Final_Report.md` | Searchable Markdown version of the final report, including the documented follow-ups. |
| `Open_Follow_Up_Register.md` | Separate register of validation and approval items that remain open; it does not imply that they have been closed. |
| `FILE_TREE.txt` | Text listing of the package file paths. |

### `Core_Project/Member1_Business_Risk/` — Member 1

| File | Description |
|---|---|
| `Handover_Summary_Member1_to_Member2.docx` | Handover summary from Member 1 to Member 2. |
| `Member1_Package.zip` | Archive of Member 1’s original package. |
| `NileCart_Risk_Workbook.xlsx` | Excel workbook for assets, risks, the risk matrix, and illustrative financial estimates. |
| `Report_Sections_2-4_Member1.docx` | Member 1’s source report for Sections 2–4. |

### `Core_Project/Member2_Policies_Governance/` — Member 2

| File | Description |
|---|---|
| `Handover_Summary_Member1_to_Member2.docx` | Handover summary associated with transferring work to Member 2. |
| `Original_Report_Sections_2-6.docx` | Original report source covering Sections 2–6, including policy and governance material. |
| `SOURCE_NOTE.md` | Source and context note for this workstream’s files. |

### `Core_Project/Member3_Section7_Source/` — Section 7 source

| File | Description |
|---|---|
| `Section7_Part1_Matrix_and_Rules.docx` | Section 7 source, Part 1: access-control matrix and rules. |
| `Section7_Part2_Design_Tests_and_Results.docx` | Section 7 source, Part 2: test design and results. |

### `Bonus_Features/Bonus1_Access_Control_Engine/` — Bonus 1

| File | Description |
|---|---|
| `Report_Bonus1_Access_Control_Engine.docx` | Report documenting the access-control engine. |
| `Matrix_and_Rules.docx` | Access-permission matrix and accompanying rules. |
| `Design_Tests_and_Results.docx` | Test design and recorded results for the engine. |
| `secpolicy(nile cart).drawio` | Draw.io diagram related to the access-control policy/design. |
| `simpleeee.drawio` | Simplified Draw.io design diagram. |
| `nilecart_access_engine/README.md` | Engine setup and run instructions, decision sequence, assumptions, and limitations. |
| `nilecart_access_engine/run_tests.py` | Entry point for documented and automated tests; saves test outputs. |
| `nilecart_access_engine/data/policy.json` | Permission matrix, constraints, and decision rules L1–L3. |
| `nilecart_access_engine/data/users.json` | Fictional sample user records for testing; these are not real accounts. |
| `nilecart_access_engine/engine/__init__.py` | Python package initializer for the engine. |
| `nilecart_access_engine/engine/access_engine.py` | Allow/Deny decision logic and policy enforcement for access requests. |
| `nilecart_access_engine/tests/__init__.py` | Python package initializer for the test suite. |
| `nilecart_access_engine/tests/cases.py` | Inputs and expected outcomes for documented test cases T1–T8. |
| `nilecart_access_engine/tests/test_access.py` | Automated Python tests for the access engine. |
| `nilecart_access_engine/logs/audit_log.jsonl` | Example JSONL decision log showing the audit-record format; it is not real activity. |
| `nilecart_access_engine/results/test_results.txt` | Test output saved when the package was prepared. |

### `Bonus_Features/Bonus3_BCP_DR/` — Bonus 3

| File | Description |
|---|---|
| `01_BIA_RTO_RPO.md` | Business impact analysis and proposed RTO/RPO objectives. The proposed objectives still require business-owner approval. |
| `02_BCP_DR_Plan.md` | Business continuity and disaster recovery plan for the fictional case. |
| `Bonus3_BCP_DR_and_Bonus4_Awareness_Report_Sections_8-9.md` | Combined source material for Sections 8–9, covering continuity/recovery and awareness. |
| `restore_test/README.md` | Instructions, acceptance criteria, and evidence limitations for the local restore exercise. |
| `restore_test/run_restore_test.js` | Node.js script that copies test files, restores them, compares SHA-256 hashes, and records results. |
| `restore_test/sample_data/inventory.csv` | Synthetic inventory data used as the source for the exercise. |
| `restore_test/sample_data/orders.csv` | Synthetic order data used as the source for the exercise. |
| `restore_test/sample_data/payment_summary.csv` | Synthetic payment summary used as the source for the exercise. |
| `restore_test/backup/SNAPSHOT_METADATA.txt` | Metadata for the exercise backup, including scenario timing/description. |
| `restore_test/backup/inventory.csv` | Inventory file in the exercise backup folder. |
| `restore_test/backup/orders.csv` | Orders file in the exercise backup folder. |
| `restore_test/backup/payment_summary.csv` | Payment summary in the exercise backup folder. |
| `restore_test/restored/SNAPSHOT_METADATA.txt` | Metadata for the restored exercise copy. |
| `restore_test/restored/inventory.csv` | Inventory file restored during the exercise. |
| `restore_test/restored/orders.csv` | Orders file restored during the exercise. |
| `restore_test/restored/payment_summary.csv` | Payment summary restored during the exercise. |
| `restore_test/results/restore_results.csv` | Recorded copy/restore comparisons and tamper-test results. |
| `restore_test/results/restore_run.log` | Text log of the restore exercise run and its results. |
| `restore_test/tamper_test/orders_tamper_test.csv` | Separate modified test copy used to verify hash-change detection; not operational data. |

### `Bonus_Features/Bonus4_Arabic_Awareness_App/` — Bonus 4

| File | Description |
|---|---|
| `README.md` | App instructions, logic-test command, user journey, and limitations. |
| `index.html` | Interactive Arabic-language awareness mini-app page. Open it in a modern browser. |
| `style.css` | Responsive interface styles, including right-to-left Arabic layout. |
| `script.js` | Awareness scenarios, interaction logic, scoring, and feedback. |
| `preview.js` | Optional static preview states used for representative screenshots. |
| `test_app.js` | Automated checks for scenarios, answer keys, score calculation, and score bands. |
| `test_results.txt` | App logic-check output saved when the package was prepared. |
| `Evidence/EVIDENCE_CHECKLIST.md` | Checklist describing the app interface evidence images. |
| `Evidence/awareness_welcome.png` | Preview image of the welcome screen. |
| `Evidence/awareness_question.png` | Preview image of an awareness question. |
| `Evidence/awareness_feedback.png` | Preview image of answer feedback. |
| `Evidence/awareness_results.png` | Preview image of the results screen; illustrative, not an actual employee training record. |

## Run the tests

### Access-control engine — Python

Requires Python 3.8 or later and uses only the standard library. From the repository root:

```powershell
cd "Bonus_Features\Bonus1_Access_Control_Engine\nilecart_access_engine"
python run_tests.py
```

To run only the `unittest` suite:

```powershell
python -m unittest discover -s tests -t . -v
```

The run writes test output to `results/test_results.txt` and example decisions to `logs/audit_log.jsonl`.

### Restore exercise — Node.js

Requires Node.js. From the repository root:

```powershell
cd "Bonus_Features\Bonus3_BCP_DR\restore_test"
node run_restore_test.js
```

The script recreates `backup/`, `restored/`, `tamper_test/`, and `results/` under the exercise folder; it does not modify the source files in `sample_data/`. The tamper test operates on a separate disposable test copy.

### Awareness mini-app — browser and Node.js

Open `Bonus_Features/Bonus4_Arabic_Awareness_App/index.html` in a modern browser to use the app. It does not require a server or internet connection. To run the logic check, change to the app folder and run:

```powershell
node test_app.js
```

## Evidence limits and open follow-ups

- **RTO/RPO approval:** Objectives are proposed for the case study and are not presented as approved by real management.
- **Backup and recovery:** Member 4’s restore exercise was local and used synthetic CSV files. Matching hashes or a successful exercise do not establish production backups, offline/immutable copies, or successful recovery of a production environment.
- **App verification:** Logic checks and preview screenshots do not replace testing the app in the course browser and on a physical phone; that validation remains open.
- **Saved test outputs:** Result/log files are project examples or test outputs from package preparation. They are not independent audits or evidence of operation in an organization.
- **Project status:** This package is not a compliance certification, legal opinion, management approval, or production security assessment.

These items remain documented in `Open_Follow_Up_Register.md` and the final report; the project does not claim they have been closed. The awareness mini-app intentionally remains Arabic as the Arabic-language Bonus 4 deliverable.
