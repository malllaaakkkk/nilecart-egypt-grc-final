# NileCart Egypt — Cybersecurity Governance, Risk and Compliance Final Report

**Integrated project report | Sections 1–9**  
**Submission package:** Core project plus completed Bonus 1, Bonus 3 and Bonus 4.  
**Case status:** Academic case; the organization, vendors, people, records, scenarios and financial figures are fictional.  
**Prepared:** 30 November 2026

<!-- PAGEBREAK -->

## Contents

1. Executive Summary and Project Scope  
2. Business Description and Data Flow  
3. Assets, Risks and Financial Assessment  
4. Control Selection and Budget Decision  
5. Information Security Policies and Procedures  
6. RACI, KPIs and Compliance Mapping  
7. Access-Control Matrix, Rules and Tests  
8. Business Continuity and Disaster Recovery  
9. Arabic Security Awareness Mini-App  
Conclusion and Documented Follow-up Actions

## 1. Executive Summary and Project Scope

NileCart Egypt is a fictional Egyptian online retailer used to demonstrate an integrated GRC workflow. The project connects business context and data flows to an asset inventory, risk register, financial estimates, control decisions, policies, access rules, continuity planning and security-awareness training. The scenario assumes one online store, a Cairo office, a warehouse, approximately 25 staff and roughly 300 orders per day; these are academic assumptions, not observations of a real organization.

The project objectives are to (1) describe the business and information flows; (2) identify assets and owners; (3) assess confidentiality, integrity and availability risks; (4) select proportionate controls within an illustrative EGP 30,000 annual budget; (5) define policies and measurable responsibilities; (6) demonstrate access decisions in a tested prototype; and (7) plan recovery and provide interactive Arabic awareness practice.

The team used a qualitative likelihood-impact scale, scenario-based annual loss estimates, a simple one-year control-cost comparison, a policy-to-risk/control mapping, documented access-control tests, and a local synthetic-data restore exercise. The calculations and test outcomes are evidence for this fictional case only; they are not a production audit, legal opinion, certification, or management approval.

| Workstream | Main contribution | Evidence included |
|---|---|---|
| Member 1 — Business and risk foundation | Sections 2–4; business/data-flow model, asset and risk registers, estimates, treatment decision | Risk workbook, diagrams and report source |
| Member 2 — Policies and governance | Sections 5–6; policy set, procedure, RACI, KPIs and framework mapping | Report source for Sections 5–6 |
| Member 3 — Access governance | Section 7 and Bonus 1; role/resource matrix, rules, executable Allow/Deny engine and tests | Matrix/rules reports, Python engine, test output and audit log |
| Member 4 — Resilience and awareness | Sections 8–9, Bonus 3 and Bonus 4; BIA/BCP/DR, restore test and Arabic mini-app | Plans, synthetic test results, app, screenshots and tests |

The package includes the core project sources and the completed bonus work requested for this submission. The follow-up register at the end deliberately keeps three validation matters open: approval of proposed RTO/RPO objectives, production/offline-backup validation, and confirmation of the app on the class browser and a physical mobile device.

## 2. Business Description and Data Flow

### 2.1 How this section was done

| Item | What we did |
| --- | --- |
| Input | Case summary from the kickoff slides (NileCart Egypt, e-commerce, Cairo office and warehouse; customer orders, stock, payment reports) and the project plan. |
| Tool | Written description, a data-flow diagram drawn with Python (matplotlib; can be redrawn in draw.io or PowerPoint), and the shared workbook. |
| Steps | 1) Described the business. 2) Listed systems and the data in them. 3) Named the people and roles. 4) Drew who sends what to whom. 5) For every key data type asked: who owns it, and what happens if it is lost, changed or exposed. |
| Result | A business profile, a system and data table, nine numbered data flows (F1-F9) and a data-impact table. |
| Evidence | Diagram file data_flow_diagram.png (E04); assumptions AS1, AS2, AS13, AS14 (E03). |

### 2.2 NileCart Egypt at a glance

| Item | Description (fictional) |
| --- | --- |
| Business | Online retailer of household and electronic goods selling to customers across Egypt. |
| Locations | A head office in Cairo (management, customer support, finance, IT) and a warehouse for stock and packing. |
| Size (AS2) | About 25 staff (15 in the office, 10 in the warehouse) and about 300 orders per day. |
| Sales channel | One public online store. Customers order and pay online. No physical shop. |
| Main data | Customer orders, customer contact details, stock records, payment settlement reports, staff accounts. |
| Payments (AS13) | A payment gateway handles card details. NileCart does not store card numbers; it keeps settlement reports only. |
| Third parties (AS14) | Store hosting provider, payment gateway, courier / shipping provider. Provider details are treated as fictional assumptions; this report makes no independent vendor-security assessment. |

### 2.3 Systems and data

| System / data | What it holds | Who uses it | Asset |
| --- | --- | --- | --- |
| Online store | Product pages, checkout, order entry | Customers, IT, Operations | A6 |
| Order file and exports | Orders with names, addresses, phones, items | Operations, Customer support | A1 |
| Customer personal data | Contact details of customers | Customer support, Operations | A2 |
| Inventory database | Stock levels and shelf locations | Warehouse staff | A3 |
| Payment reports | Gateway settlement and reconciliation reports | Finance officer | A4 |
| Staff login accounts | Usernames, passwords, roles | All staff, IT | A5 |
| Backup files | Daily copies of orders, stock and settings | IT administrator | A7 |
| Admin console | Prices, payment settings, shipping rules, user roles | IT administrator | A8 |

### 2.4 People and roles

Four working roles appear in the access-control work that Member 3 will do (AS15). Managers own the assets.

Customer support - answers customers, sees assigned orders, requests refunds.

Warehouse staff - reads orders to pick and pack, updates stock.

Finance officer - reads payment reports, approves refunds.

IT administrator - manages accounts, backups and the admin console.

Managers (Operations, Warehouse, Finance, IT, Customer Support Lead) - own the assets and the risks linked to them.

### 2.5 System and data-flow diagram

Figure 2.1 - NileCart system and data-flow diagram (fictional)

| Flow | From -> To | Data that moves | Assets involved |
| --- | --- | --- | --- |
| F1 | Customer -> Online store | Items, name, address, phone | A6, A2 |
| F2/F3 | Online store <-> Payment gateway | Payment request and result (no card data stored) | A6 |
| F4 | Online store -> Order file | New order record | A1, A2 |
| F5 | Order file -> Operations | Daily order list | A1 |
| F6 | Operations -> Warehouse | Pick list and stock updates | A1, A3 |
| F7 | Warehouse -> Courier | Parcel and delivery details | A2, A3 |
| F8 | Payment gateway -> Finance | Settlement report | A4 |
| F9 | Systems -> Backup | Daily backup copy | A7 |

### 2.6 What happens if the data is lost, changed or exposed?

| Data | Owner | If lost | If changed | If exposed |
| --- | --- | --- | --- | --- |
| Orders (A1) | Operations Manager | Orders cannot be shipped | Wrong goods or addresses | Customer details leak |
| Customer data (A2) | Customer Support Lead | Cannot contact customers | Failed deliveries | Privacy breach, lost trust |
| Stock (A3) | Warehouse Manager | Picking stops | Overselling or empty shelves | Low (business data) |
| Payment reports (A4) | Finance Manager | Cannot reconcile money | Losses hidden | Financial data seen by others |
| Accounts (A5) | IT Manager | Staff locked out | Wrong permissions | Attacker enters systems |
| Backups (A7) | IT Manager | No recovery option | Restore gives bad data | Copy of all data stolen |

### 2.7 Limitations of this section

The company, its size and its systems are invented (AS1, AS2). A real assessment would interview staff and inspect systems.

The diagram shows business data flows only. It leaves out servers, networks and firewalls, which this project does not cover.

Third-party details (hosting, gateway, and courier) remain assumptions AS13 and AS14 in this report.

## 3. Assets, Risks and Money Calculations

### 3.1 How this section was done

| Item | What we did |
| --- | --- |
| Input | The data-flow diagram and system table from Section 2; the scoring and money formulas from the kickoff slides. |
| Tool | Excel risk workbook (NileCart_Risk_Workbook.xlsx) with live formulas; risk matrix drawn from the same data. |
| Steps | 1) Listed 8 assets with an owner and C/I/A rating. 2) Wrote 8 risks as asset + weakness + threat = impact. 3) Scored each risk (Likelihood x Impact). 4) Placed risks on a 5 x 5 matrix. 5) Estimated SLE and ATLE in EGP for all 8 risks (two are shown step by step). |
| Result | 8 assets, 8 risks (1 Critical, 5 High, 2 Medium), total estimated yearly loss of EGP 141,700 before controls. |
| Evidence | Workbook sheets Assets, Risk_Register, Risk_Matrix, Money (E05-E08); assumptions AS4-AS9. |

### 3.2 Asset inventory

Each asset has an owner and a rating for Confidentiality (C), Integrity (I) and Availability (A): H = High, M = Medium, L = Low. Values are estimates of replacement cost plus business loss (AS4), not accounting values.

| ID | Asset | Owner | C | I | A | Value (EGP, est.) | Why it matters |
| --- | --- | --- | --- | --- | --- | --- | --- |
| A1 | Customer order file | Operations Manager | H | H | M | 150,000 | Contains names, addresses and phone numbers; errors send wrong goods |
| A2 | Customer personal data | Customer Support Lead | H | M | M | 120,000 | Personal data: PDPL obligations and loss of customer trust if exposed |
| A3 | Inventory database | Warehouse Manager | M | H | H | 200,000 | Wrong or unavailable stock stops picking, shipping and sales |
| A4 | Payment reports | Finance Manager | H | H | M | 100,000 | Used to match money received to orders; tampering hides losses |
| A5 | Staff login accounts | IT Manager | H | H | H | 80,000 | A stolen account gives access to most other assets |
| A6 | Online store website | IT Manager | M | H | H | 250,000 | All sales go through it; downtime means no revenue |
| A7 | Backup files | IT Manager | H | H | H | 90,000 | Only way to recover after ransomware, deletion or failure |
| A8 | Store admin console and settings | IT Manager | H | H | H | 60,000 | A wrong change can redirect money or break the store |

### 3.3 Risk method

A risk statement links an asset, a weakness, a threat and an impact. Score = Likelihood (1-5) x Impact (1-5). The scales and thresholds below are the team's own definitions (AS5-AS7).

| Level | Likelihood (yearly chance) | Impact |
| --- | --- | --- |
| 1 | Rare: under 10% | Negligible: no real effect |
| 2 | Unlikely: 10% to 30% | Minor: small delay, easily fixed |
| 3 | Possible: above 30% to 60% | Moderate: about a day of disruption |
| 4 | Likely: above 60% to 85% | Major: several days or data exposure |
| 5 | Almost certain: above 85% | Severe: long outage, large exposure or legal problems |

| Score | Level | Meaning |
| --- | --- | --- |
| 1 - 5 | Low | Accept or monitor |
| 6 - 11 | Medium | Plan a low-cost control |
| 12 - 19 | High | Control needed this year |
| 20 - 25 | Critical | Act first |

### 3.4 Risk register

| ID | Asset (owner) | Weakness and threat | Impact | L | I | Score | Level | Ctrl |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| R1 | A1 Customer order file(Operations Manager) | Order exports shared with a public 'anyone with the link' address, no expiry. Threat: unauthorized person opens a shared order file. | Customer names, addresses and phones exposed; reputation and PDPL problems | 4 | 4 | 16 | High | CT6 |
| R2 | A5 Staff login accounts(IT Manager) | Password-only login, no multi-factor authentication, weak awareness. Threat: phishing or password reuse leads to account takeover. | Attacker reads orders and customer data, issues fraudulent refunds | 4 | 5 | 20 | Critical | CT1 |
| R3 | A2 Customer personal data(Customer Support Lead) | No regular access review; leavers and role-changers keep access. Threat: staff view or copy customer data they do not need. | Customer personal data misused or leaked by insiders | 3 | 4 | 12 | High | CT2 |
| R4 | A7 Backup files(IT Manager) | Backups are never test-restored and are kept on one location only. Threat: backup is corrupted or missing when needed. | Long downtime and permanent loss of orders and stock records | 3 | 5 | 15 | High | CT3 |
| R5 | A3 Inventory database(Warehouse Manager) | Warehouse PCs have no managed endpoint protection and are updated late. Threat: ransomware from a malicious email attachment. | Inventory database encrypted; picking and shipping stop | 3 | 4 | 12 | High | CT4 |
| R6 | A6 Online store website(IT Manager) | Store plug-ins not patched on time and no regular vulnerability scan. Threat: web attack (injection or broken access control). | Store defaced or down, data stolen, sales lost | 3 | 5 | 15 | High | CT5 |
| R7 | A4 Payment reports(Finance Manager) | One person can export and edit settlement reports; no second check. Threat: payment report altered or misused by an insider. | Wrong accounting and undetected financial loss | 2 | 4 | 8 | Medium | CT8 |
| R8 | A8 Store admin console and settings(IT Manager) | Shared admin account and no log review of settings changes. Threat: unauthorized change of store admin settings. | Payments or prices changed, money redirected, store misconfigured | 2 | 5 | 10 | Medium | CT1 |

Every risk is linked to an asset, to that asset's owner and to a primary control (Ctrl column). The full register with supporting controls is in the workbook, sheet Risk_Register.

### 3.5 Risk matrix

Figure 3.1 - Risk matrix before controls (left) and after primary controls (right)

The matrix shows one Critical risk (R2, account takeover) and five High risks (R1, R3, R4, R5, R6). R7 and R8 are Medium. The right-hand panel is explained in Section 4.7.

### 3.6 Money calculations (all values are estimates)

Two formulas from the kickoff method are used: SLE = asset value x % lost in one event, and ATLE = frequency per year x SLE. The percentages and frequencies are team estimates (AS8, AS9). As a check, the brief's own example gives 50,000 x 20% = 10,000 and 2 x 10,000 = 20,000.

Worked example 1 - R1 (public file link).

Asset A1 estimated value EGP 150,000; estimated loss per event 20%.

SLE = 150,000 x 20% = EGP 30,000 (estimate).

Estimated frequency 0.80 per year, so ATLE = 0.80 x 30,000 = EGP 24,000 per year (estimate).

Worked example 2 - R2 (account takeover).

Asset A5 estimated value EGP 80,000; estimated loss per event 50% (fraud, clean-up and lost work).

SLE = 80,000 x 50% = EGP 40,000 (estimate).

Estimated frequency 0.80 per year, so ATLE = 0.80 x 40,000 = EGP 32,000 per year (estimate).

| Risk | Asset value (est.) | Loss per event | SLE (est.) | Frequency / year | ATLE (est.) | Note |
| --- | --- | --- | --- | --- | --- | --- |
| R1 | 150,000 | 20% | 30,000 | 0.80 | 24,000 | Worked example above |
| R2 | 80,000 | 50% | 40,000 | 0.80 | 32,000 | Worked example above |
| R3 | 120,000 | 15% | 18,000 | 0.50 | 9,000 |  |
| R4 | 90,000 | 60% | 54,000 | 0.35 | 18,900 |  |
| R5 | 200,000 | 30% | 60,000 | 0.50 | 30,000 |  |
| R6 | 250,000 | 20% | 50,000 | 0.40 | 20,000 |  |
| R7 | 100,000 | 10% | 10,000 | 0.30 | 3,000 |  |
| R8 | 60,000 | 40% | 24,000 | 0.20 | 4,800 |  |
| Total |  |  |  |  | 141,700 | EGP per year (est.) |

All amounts in EGP and all marked as estimates. The three biggest yearly losses are R5 (30,000), R2 (32,000) and R1 (24,000).

### 3.7 Limitations of this section

There is no incident history for a fictional company, so loss percentages and frequencies are judgement, not data (AS8, AS9).

Asset values mix replacement cost and business loss and could be argued either way (AS4). Changing them in the workbook updates every result.

Risks are treated one by one. In real life they overlap (for example one stolen account can cause R1, R3 and R8 together).

Scores of 1-5 are ordinal: a score of 20 is not "twice as bad" as 10.

## 4. Decision Tree and Budget Choice

### 4.1 How this section was done

| Item | What we did |
| --- | --- |
| Input | The 8 risks and their ATLE values (Section 3) and the fictional budget of EGP 30,000. |
| Tool | Excel workbook sheets Controls_Budget and Decision; decision trees drawn from the same numbers. |
| Steps | 1) Listed 10 control options with estimated costs. 2) Linked each risk to one primary control. 3) Compared the expected cost of buying the control and of accepting the risk. 4) Drew decision trees for R2 and R4. 5) Chose the controls that pay off and fit the budget. 6) Recalculated what risk is left. |
| Result | Eight controls selected for EGP 28,500 (EGP 1,500 reserve). Estimated yearly loss falls from EGP 141,700 to EGP 53,170. |
| Evidence | Workbook Controls_Budget, Decision, Handover_Checks (E09, E10); assumptions AS10-AS12, AS16. |

### 4.2 Control options

| ID | Control | What it is | Cost (EGP, est.) | Covers | Chosen? |
| --- | --- | --- | --- | --- | --- |
| CT1 | Multi-factor login (MFA) | MFA for all staff accounts and the admin console, plus unique admin accounts | 5,500 | R2, R8 | Yes |
| CT2 | Monthly access review | IT and asset owners review who has access to what and remove extra access | 3,000 | R3 | Yes |
| CT3 | Backup restoration test and offline copy | Monthly test restore plus one offline backup copy | 7,000 | R4 | Yes |
| CT4 | Managed endpoint protection | Antivirus/EDR and update management for about 10 PCs | 4,500 | R5 | Yes |
| CT5 | Web vulnerability scan and patching | Quarterly scan, plug-in patching routine and secure settings review | 4,000 | R6 | Yes |
| CT6 | Secure file-sharing settings | Disable public links, require sign-in and link expiry for order files | 1,500 | R1 | Yes |
| CT7 | Staff awareness campaign | Arabic poster, quiz and short briefing (built later by Member 4) | 2,000 | R1, R2, R3, R5 | Yes |
| CT8 | Dual approval for payment reports | Second person approves changes and exports of settlement reports | 1,000 | R7 | Yes |
| CT9 | Web application firewall (WAF) | Managed WAF in front of the store | 12,000 | R6 | No |
| CT10 | Monitoring service (SIEM-as-a-service) | 24/7 log monitoring and alerts | 15,000 | R2, R8 | No |

Costs are rough one-year estimates for a small business, not supplier quotes (AS10).

### 4.3 Decision rule and cost-benefit

Figure 4.1 - The rule used for every control

For each control the team compared two expected yearly costs. If we accept the risk, the cost is the ATLE. If we buy, the cost is the control price plus the loss that remains (ATLE minus the saving). We buy when the second number is lower. Each risk uses one primary control so that savings are not counted twice (AS11).

| Control | Cost | ATLE covered | Saving | Cost if buy | Net benefit | Decision |
| --- | --- | --- | --- | --- | --- | --- |
| CT1 | 5,500 | 36,800 | 24,800 | 17,500 | 19,300 | BUY |
| CT2 | 3,000 | 9,000 | 4,500 | 7,500 | 1,500 | BUY |
| CT3 | 7,000 | 18,900 | 13,230 | 12,670 | 6,230 | BUY |
| CT4 | 4,500 | 30,000 | 15,000 | 19,500 | 10,500 | BUY |
| CT5 | 4,000 | 20,000 | 10,000 | 14,000 | 6,000 | BUY |
| CT6 | 1,500 | 24,000 | 19,200 | 6,300 | 17,700 | BUY |
| CT8 | 1,000 | 3,000 | 1,800 | 2,200 | 800 | BUY |
| CT7 | 2,000 | n/a | n/a | n/a | n/a | BUY (supporting) |

All figures EGP per year and estimates. CT1 covers both R2 and R8, so its saving adds the two. CT7 (awareness) is chosen as a supporting control for human-factor risks; its benefit is not turned into EGP (AS16). It is also required work for Member 4.

### 4.4 Decision trees

Because every estimated frequency is below one event a year, it is read as the yearly chance that the event happens (AS9). Two trees are shown: R2 (the Critical risk) and R4 (the backup risk).

Figure 4.2 - Decision tree for R2: buy MFA (CT1) or accept the risk

R2: accepting costs an expected EGP 32,000 a year. Buying MFA costs EGP 5,500 plus a remaining expected loss of EGP 9,600, total EGP 15,100. Buying saves about EGP 16,900 a year. The whole price of CT1 is charged to R2 here, although it also protects R8, so this is a cautious comparison.

Figure 4.3 - Decision tree for R4: buy a backup restore test (CT3) or accept the risk

R4: accepting costs an expected EGP 18,900. Buying costs EGP 7,000 plus EGP 5,670 remaining loss, total EGP 12,670, which saves about EGP 6,230 a year. CT3 is the most expensive chosen control, but it protects recovery from R4, R5 and R6 and feeds the BCP/DR bonus.

### 4.5 Options not chosen

CT9 Web application firewall (EGP 12,000): about 60% effect on R6 against 50% for CT5. The extra saving is EGP 2,000 a year for EGP 8,000 more, so it does not pay back (workbook Decision sheet, alternative check).

CT10 Monitoring service (EGP 15,000): too expensive for the budget, and a team of this size has nobody to act on 24/7 alerts. It can be listed as a future option.

### 4.6 Budget decision

| ID | Control | Cost (EGP, est.) | Main risks |
| --- | --- | --- | --- |
| CT1 | Multi-factor login (MFA) | 5,500 | R2, R8 |
| CT2 | Monthly access review | 3,000 | R3 |
| CT3 | Backup restoration test and offline copy | 7,000 | R4 |
| CT4 | Managed endpoint protection | 4,500 | R5 |
| CT5 | Web vulnerability scan and patching | 4,000 | R6 |
| CT6 | Secure file-sharing settings | 1,500 | R1 |
| CT7 | Staff awareness campaign | 2,000 | R1, R2, R3, R5 |
| CT8 | Dual approval for payment reports | 1,000 | R7 |
|  | Total selected | 28,500 |  |
|  | Budget | 30,000 |  |
|  | Reserve left | 1,500 | Total spend is within EGP 30,000 |

The team keeps about 5% of the budget as a reserve for price differences. This stays within the EGP 30,000 limit. All costs are estimates (AS10).

### 4.7 Risk left after the controls

Figure 4.4 - Estimated yearly loss per risk before and after controls

With the primary controls, the estimated total yearly loss falls from EGP 141,700 to EGP 53,170, a drop of about 62%. In the right-hand panel of Figure 3.1 no risk is High or Critical any more: R2, R3, R4, R5 and R6 become Medium and R1, R7 and R8 become Low. The remaining risk must still be accepted by the owners and watched through KPIs that Member 2 will define.

### 4.8 Limitations of this section

Effectiveness percentages and costs are estimates (AS10, AS11). A real project would get quotes and test the controls.

The method is one-year and simple: no inflation, no discounting and no overlap between controls (AS12). Multiple controls on one risk (for example CT7 and CT2 on R3) would lower risk further than shown.

The residual likelihoods used for the matrix are judgements; the impact is assumed unchanged.

The awareness benefit (CT7) is not quantified (AS16).

### 4.9 Link to the next stages

Each risk leads to a control, which Member 2 turns into policy and KPI work, and Member 3 turns into access rules and tests.

| Risk | Control | Control in plain words | Where the next stages use it |
| --- | --- | --- | --- |
| R1 | CT6 | No public links; expiry on shared files | Information Security Policy (data handling); KPI: public links found |
| R2 | CT1 | MFA for all staff and admin | Access Control Policy; Member 3 access tests; KPI: % accounts with MFA |
| R3 | CT2 | Monthly access review | Access Control Policy; KPI: % accounts reviewed per month |
| R4 | CT3 | Backup restore test | Backup/recovery procedure; Member 4 BCP/DR bonus |
| R5 | CT4 | Endpoint protection | Acceptable use / device policy; incident exercise (ransomware) |
| R6 | CT5 | Scan and patch the store | Supporting policy; OWASP mapping by Member 2 |
| R7 | CT8 | Dual approval of payment reports | Finance procedure; RACI |
| R8 | CT1 | Unique admin accounts and MFA | Access Control Policy; Member 3 matrix (admin settings) |

## 5. Policies

### 5.1 How this section was done

| Item | What we did |
| --- | --- |
| Input | Member 1’s handover package: risk register R1-R8, assets A1-A8 with owners, controls CT1-CT10 and the chosen controls CT1-CT8 (EGP 28,500 of the EGP 30,000 budget), and assumptions AS1-AS17. The brief’s rule for the policy pack: 1 high-level policy, 2 supporting policies and 1 short procedure. |
| Tool | Word. Every document in the pack uses the same layout: purpose, scope, policy statements, roles, linked risks and controls, review and version. |
| Steps | 1. Reviewed Member 1’s work and listed change requests. 2. Chose the four documents and decided which controls go in each, so that every risk and every chosen control has a home. 3. Wrote P1 with numbered statements, each tied to risk and control IDs. 4. Added owners. |
| Result | A four-document plan (table 5.2) and a first draft of P1 (v0.1) with 13 statements that cover R1-R8. |
| Evidence | P1 Information Security Policy (v0.1); Member 1’s workbook sheets Risk_Register, Assets and Controls_Budget; Member 1’s handover summary. |

### 5.2 The policy pack at a glance

The pack follows the brief: one high-level policy, two supporting policies and one short procedure. Each control chosen by Member 1 is placed in exactly one document, and CT2 and CT7 also support other risks, as the workbook shows.

| ID | Document | Type | Main controls | Risks covered |
| --- | --- | --- | --- | --- |
| P1 | Information Security Policy | High-level | CT6, CT7, plus incident, third-party and data rules | R1-R8 |
| P2 | Access Control Policy | Supporting | CT1, CT2, CT8 | R1, R2, R3, R7, R8 |
| P3 | Secure Operations Policy | Supporting | CT4, CT5 | R5, R6 |
| PR1 | Backup and Restore Procedure | Procedure | CT3 | R4 (also R5, R6) |

### 5.3 P1 Information Security Policy (high-level)

P1 is the top-level document. It says why NileCart protects information and which overall rules apply. It does not give technical details that are left to P2, P3 and PR1.

| Item | Detail |
| --- | --- |
| Document ID / version | P1 / v0.1 |
| Policy owner | IT Manager (maintains the policy) |
| Purpose | To protect the confidentiality, integrity and availability of NileCart’s customer, order, stock and payment information, and to show management’s commitment to security. |
| Scope | All employees in the Cairo office and the warehouse (about 25 staff, AS2), all NileCart information and systems (assets A1-A8), and third parties that handle NileCart data such as the payment gateway, the hosting provider and the courier. |
| Review | Every year, and after any major incident |

### 5.3.1 What does P1 contains

| No. | Statement | Risks | Control |
| --- | --- | --- | --- |
| S1 | NileCart sets aside a security budget every year (EGP 30,000 for the first year, estimate) | All | - |
| S2 | Asset ownership. Every asset has a named owner (table 5.3.2) who is responsible for protecting it, approving who may use it and reporting problems. | R1-R8 | - |
| S3 | Data handling. Customer personal data (A2), the order file (A1) and payment reports (A4) are confidential. They must not be copied to personal email, USB drives or personal cloud storage. | R1, R3, R7 | - |
| S4 | Secure file sharing. Files with customer or payment data may only be shared with a link that requires sign-in and expires. Links that work for “anyone with the link” are not allowed. | R1 | CT6 |
| S5 | Access control. Access is given by role and limited to what each person needs. Login, access reviews and approvals follow the Access Control Policy (P2). | R2, R3, R7, R8 | CT1, CT2, CT8 |
| S6 | Secure operations. Devices and the online store are protected and kept up to date as set out in the Secure Operations Policy (P3). | R5, R6 | CT4, CT5 |
| S7 | Backup and recovery. Critical data is backed up and backups are tested by restoring them, as set out in the Backup and Restore Procedure (PR1). | R4 | CT3 |
| S8 | Awareness. Every employee completes security awareness training when they join. It covers phishing, passwords, safe file sharing, and how to report problems. | R1, R2, R3, R5 | CT7 |
| S9 | Incident reporting. Staff report any suspected security incidents to the IT Administrator without delay. The IT Administrator records every incident in an incident log and reviews what was learned. | All | - |
| S10 | Third parties. Vendors that handle NileCart data must meet minimum security requirements. They are assessed before use and at least once a year if they are critical, and their contracts include security terms (supplier assessment is outside this report). | R2, R6 | - |
| S11 | Personal data. Customer personal data is collected only for taking and delivering orders and is shared only with the courier and the payment gateway as needed. NileCart aims to align with Egypt’s Personal Data Protection Law (PDPL). This is alignment, not a claim of legal compliance. | R1, R3 | - |
| S12 | Risk review. The risk register, this policy, and its supporting documents are reviewed once a year and after any major incident. | All | - |
| S13 | Breaches. Breaking this policy may lead to consequences. An exception needs written approval from the IT Manager and is recorded. | All | - |

### 5.3.2 Roles and responsibilities under P1

| Role | Responsibility |
| --- | --- |
| IT Manager | Owns and maintains P1, owns assets A5-A8 (staff login accounts, online store, backup files, admin console), and approves exceptions. |
| Operations Manager | Owns A1 (customer order file). |
| Customer Support Lead | Owns A2 (customer personal data). |
| Warehouse Manager | Owns A3 (inventory database). |
| Finance Manager | Owns A4 (payment reports). |
| All staff | Follow the policy, complete training and report incidents. |

### 5.3.3 Risks and controls linked to P1

| Risk | Short description | Primary control | Where it is covered |
| --- | --- | --- | --- |
| R1 | Public link on the order file | CT6 | P1 (S3, S4); CT2 and CT7 support |
| R2 | Account takeover from password-only login | CT1 | P2; CT7 supports (S8) |
| R3 | Staff see customer data they do not need | CT2 | P2; CT7 supports (S8) |
| R4 | Backups corrupted or missing | CT3 | PR1 |
| R5 | Ransomware on warehouse PCs | CT4 | P3; CT3 and CT7 support |
| R6 | Web attack on the online store | CT5 | P3; CT3 supports |
| R7 | One person can alter payment reports | CT8 | P2; CT2 supports |
| R8 | Unauthorized change of admin settings | CT1 | P2; CT2 supports |

### 5.4 Limitations of this section

P1 sets rules only. The detail sits in P2, P3 and PR1

The company, its staff and its incidents were invented (AS1, AS2). A real policy would be checked with the owners and with legal advice.

### 5.5 P2 Access Control Policy (supporting)

P2 supports P1. It says who may use which NileCart resources and under what conditions. It gives the roles, the resources and the rules that Member 3 turns into the access-control matrix, the logic rules and the tests in section 7. It does not contain the matrix itself.

### 5.5.1 Document details

| Item | Detail |
| --- | --- |
| Document ID / version | P2 / v0.1 (draft) |
| Policy owner | IT Manager (maintains the policy) |
| Purpose | To make sure only the right people can reach NileCart systems and data, and only to the extent their job needs. |
| Scope | All employees in the Cairo office and the warehouse (about 25 staff, AS2), all staff accounts, and the five resources in table 5.5.3. |
| Review | Every year, and after any major incident |

### 5.5.2 What P2 requires

| No. | Statement | Risks | Control |
| --- | --- | --- | --- |
| AC1 | Role-based access. Access to NileCart systems and data is given by job roles. Every user has one of the four working roles in table 5.5.3. | R3 | - |
| AC2 | Least privilege. Each role gets only the access its job needs, and no more. | R3, R7 | - |
| AC3 | Allow and deny. Which role may read or change each resource is set in the access-control matrix, which applies to this policy. Access that is not clearly allowed is denied. | R3, R7, R8 | - |
| AC4 | Payment reports (A4). Only the Finance officer and manager may use payment reports. A change to, or an export of, a settlement report must be approved by a second person who is not the person making the change. | R7 | CT8 |
| AC5 | Admin console (A8). Only the IT administrator may use the admin console and store settings. Every administrator has a personal account. Shared admin accounts are not allowed. | R8 | CT1 |
| AC6 | Customer personal data (A2). Customer personal data may be seen only by roles that need it to serve or deliver to customers. Warehouse staff see only the delivery details needed to pack and ship an order. | R1, R3 | - |
| AC7 | Multi-factor login. Every staff account uses multi-factor authentication (MFA). The admin console cannot be used until MFA has been completed. | R2, R8 | CT1 |
| AC8 | Leavers and role changes. When a person leaves, the IT administrator disables their account no later than the end of their last working day. A disabled account is denied all access. When a person changes role, the old access is removed, and the new role access is given. | R3 | CT2 |
| AC9 | Monthly access review. Every month the IT Manager and the asset owners review who have access to each resource and remove access that is not needed. The result of each review is recorded. | R3 (also R1, R7, R8) | CT2 |
| AC10 | Records of changes. Changes to admin settings and access rights are recorded with the name of the person who made them. The records are checked in the monthly review and are used for accountability, not for monitoring staff. | R3, R8 | CT2 |
| AC11 | The order file (A1) may be used only by Customer support (assigned orders) and Warehouse staff (pick list). The inventory database (A3) may be changed only by Warehouse staff. | R3 |  |

### 5.5.3 Roles and resources

The four working roles come from Member 1 (AS15). The role descriptions are taken from section 2.4.

| Role | What the role does |
| --- | --- |
| Customer support | Answers customers, sees assigned orders and requests refunds. |
| Warehouse staff | Reads orders to pick and pack, and updates stock. |
| Finance officer | Reads payment reports and approves refunds. |
| IT administrator | Manages accounts, backups, and the admin console. |

The five assets that need access control. Owners come from section 3.2.

| Resource | Asset | Owner | What it holds |
| --- | --- | --- | --- |
| Order file and exports | A1 | Operations Manager | Orders with names, addresses, phones and items |
| Customer personal data | A2 | Customer Support Lead | Contact details of customers |
| Inventory database | A3 | Warehouse Manager | Stock levels and shelf locations |
| Payment reports | A4 | Finance Manager | Gateway settlement and reconciliation reports |
| Admin console and settings | A8 | IT Manager | Prices, payment settings, shipping rules, user roles |

### 5.5.4 Roles and responsibilities under P2

| Role | Responsibility |
| --- | --- |
| IT Manager | Owns and maintains P2, approves exceptions, and runs the monthly access review with the asset owners. |
| IT administrator | Creates and changes accounts, sets up MFA, disables leaver accounts and removes access that is no longer needed. |
| Asset owners (Operations Manager, Customer Support Lead, Warehouse Manager, Finance Manager) | Decide who may use their assets and take part in the monthly access review. The Finance Manager is the second approver for payment report changes. |
| All staff | Use only the access their role gives them, never share accounts, and report access problems. |

### 5.5.5 Risks and controls linked to P2

| Risk | Short description | Primary control | Where it is covered in P2 |
| --- | --- | --- | --- |
| R1 | Public link on the order file | CT6 | CT6 is in P1. P2 supports it through AC6 and CT2 (AC9) |
| R2 | Account takeover from password-only login | CT1 | AC7 |
| R3 | Staff see customer data they do not need | CT2 | AC1, AC2, AC6, AC8, AC9, AC10 |
| R7 | One person can alter payment reports | CT8 | AC4 (with CT2 support in AC9) |
| R8 | Unauthorized change of admin settings | CT1 | AC5, AC7 (with CT2 support in AC9, AC10) |

### 5.5.6 Assumptions and limitations of P2

P2 is policy text only. It does not contain the matrix, the tests, or the engine, which Member 3 builds in Stage 3.

The IT Manager owns the policy and also approves exceptions. The monthly access review is the check on this.

The company, its staff and its systems were invented (AS1, AS2). A real policy would be checked with the owners and with legal advice.

### 5.6 P3 Secure Operations Policy (supporting)

P3 supports P1. It says how NileCart keeps its computers and its online store protected and up to date, so that ransomware and web attacks are less likely to succeed. It turns the controls CT4 and CT5 chosen by Member 1 into rules.

### 5.6.1 Document details

| Item | Detail |
| --- | --- |
| Document ID / version | P3 / v0.1 (draft) |
| Policy owner | IT Manager (maintains the policy) |
| Purpose | To keep NileCart’s computers and online store protected and up to date, so that malware and web attacks are less likely to succeed. |
| Scope | All NileCart computers in the Cairo office and the warehouse, the online store website (A6) at the external hosting provider (AS14), and the staff who use or look after them. |
| Review | Every year, and after any major incident |

### 5.6.2 What P3 requires

| No. | Statement | Risks | Control |
| --- | --- | --- | --- |
| SO1 | Endpoint protection. Every NileCart computer that opens email or the inventory database has the managed endpoint protection installed and switched on. Staff must not turn it off. | R5 | CT4 |
| SO2 | Updates. Updates for the operating system, the browser and the endpoint protection are installed on every computer. Critical updates are installed within 7 days of release and other updates within 30 days. | R5 | CT4 |
| SO3 | Approved software. Only software approved by the IT administrator may be installed on NileCart computers. | R5 | - |
| SO4 | Reporting warnings. A staff member who sees a virus warning or suspects malware stops using the computer and reports it to the IT administrator at once, as set out in P1 (S9). | R5 | - |
| SO5 | Quarterly store scan. The IT administrator runs a vulnerability scan of the online store every quarter and keeps the report. | R6 | CT5 |
| SO6 | Patching routine. Store software and plug-ins are updated through a regular routine. Critical security fixes are installed within 7 days of release, and all other updates at least once a quarter. | R6 | CT5 |
| SO7 | Secure settings review. Every quarter the IT administrator reviews the store’s security settings, removes plug-ins that are not used and fixes weak settings. The IT Manager checks the result. | R6 | CT5 |
| SO8 | Fixing findings. Serious problems found by a scan or review are fixed within 14 days and the fix is recorded. Other problems are fixed in order of seriousness. | R6 | CT5 |
| SO9 | Backup before change. Before a major update to the store, a fresh backup is taken so that the store can be restored if the update fails. Backups follow the Backup and Restore Procedure (PR1). | R6 | - |
| SO10 | Records. The IT administrator records when each computer and the store were last updated and scanned, and keeps the scan reports. | R5, R6 | CT4, CT5 |

### 5.6.3 Systems covered

The two systems that P3 protects. Owners come from section 3.2. CT4 is costed for about 10 PCs (section 4.2).

| System | Asset | Owner | Controls |
| --- | --- | --- | --- |
| Warehouse and office computers | A3 | Warehouse Manager | CT4 endpoint protection and updates |
| Online store website | A6 | IT Manager | CT5 scanning, patching and settings review |

### 5.6.4 Roles and responsibilities under P3

| Role | Responsibility |
| --- | --- |
| IT Manager | Owns and maintains P3, approves exceptions, and checks the results of the quarterly scan and settings review. |
| IT administrator | Installs and monitors endpoint protection, applies updates and patches, runs the quarterly scan and settings review, fixes findings and keeps the records. |
| Warehouse Manager | Makes sure warehouse computers are available for updates and that warehouse staff follow the rules. |
| All staff | Keep endpoint protection switched on, install only approved software, restart when updates ask for it, and report warnings and suspicious email. |

### 5.6.5 Risks and controls linked to P3

| Risk | Short description | Primary control | Where it is covered in P3 |
| --- | --- | --- | --- |
| R5 | Ransomware on warehouse PCs | CT4 | SO1, SO2, SO3, SO4, SO10 (CT3 backups are in PR1, CT7 awareness is in P1) |
| R6 | Web attack on the online store | CT5 | SO5, SO6, SO7, SO8, SO9, SO10 (CT3 backups are in PR1) |

### 5.6.6 Assumptions and limitations of P3

P3 is policy text only. It does not choose products or technical settings.

The company, its staff and its systems were invented (AS1, AS2). A real policy would be checked with the owners and with legal advice.

### 5.7 PR1 Backup and Restore Procedure (procedure)

PR1 is the short procedure for the pack. A policy says what must happen. A procedure says, step by step, who does what and when. PR1 turns control CT3 into numbered steps. Member 4 builds the BCP/DR bonus on it.

### 5.7.1 Document details

| Item | Detail |
| --- | --- |
| Document ID / version | PR1 / v0.1 (draft) |
| Owner | IT Manager (maintains the procedure) |
| Purpose | To make sure NileCart can get its orders, stock records and settings back from a backup, by taking backups every day and proving every month that they can be restored. |
| Applies to | The backup files (A7): the daily copies of orders, stock and settings (section 2.3). |
| Supports | P1 statement S7 (backup and recovery) |
| Review | Every year, and after any real restore or major incident |

### 5.7.2 Steps

| 1 | Check that the daily backup of orders, stock and settings finished without errors and record the result. If it failed, run it again. If it fails twice, tell the IT Manager. | Every working day |
| --- | --- | --- |
| 2 | Copy the latest backup to an offline storage device that is not connected to the network and record the date. | Once a week |
| 3 | Keep the offline copy in a locked place away from the main backup. | After each copy |
| 4 | Choose a recent backup for the test. Use the main backup for one month and the offline copy the next. | First week of each month |
| 5 | Check that files open, nothing is missing, and order and stock counts look right. If a tool is available, compare file fingerprints (a hash such as SHA-256) with the originals. | Same day |
| 6 | Record the result in the restore log: date, backup used, pass or fail, problems found and who tested. | Same day |
| 7 | If a test fails: find the cause, fix it, take a new backup, and repeat the test until it passes. Record what was learned. | Within 7 days of the failure |

### 5.7.3 Roles and responsibilities under PR1

| Role | Responsibility |
| --- | --- |
| IT Manager | Owns and maintains PR1, |
| IT administrator | Takes and checks the backups, makes the offline copy, runs the monthly test restore and keeps the logs. |
| Asset owners | After a real restore, check the data of their asset before it is used again. |

### 5.7.4 Risks and controls linked to PR1

| Risk | Short description | Primary control | Where it is covered in PR1 |
| --- | --- | --- | --- |
| R4 | Backups corrupted or missing | CT3 | Steps 1 to 9 |
| R5 | Ransomware on warehouse PCs | CT4 | CT3 supports: steps 2, 3 and 10 (an offline copy cannot be reached by ransomware) |
| R6 | Web attack on the online store | CT5 | CT3 supports: step 10 (restoring the store data) |

### 5.7.5 Limitations of PR1

PR1 is a short procedure. It does not contain the BCP/DR plan, the recovery time and recovery point targets, or the restore simulation, which Member 4 builds in the Bonus 3 package.

The company, its staff and its systems were invented (AS1, AS2). A real procedure would be checked with the owners and tested on the real systems.

## 6. RACI, KPIs and Compliance Mapping

### 6.1 How this section was done

| Item | What we did |
| --- | --- |
| Input | The policy pack in section 5 (P1, P2, P3 and PR1), the risk register R1-R8 and the chosen controls CT1-CT8 from sections 3 and 4, and the brief rules: one accountable person per task, measurable KPIs, and at least six mappings with official sources. |
| Tool | Word tables. Framework names and numbers were checked on the official framework pages listed in table 6.4.2. |
| Steps | 1) Listed the tasks that the policy statements and procedure steps create. 2) Gave each task one accountable person and the people who do the work are consulted or are informed. 3) Wrote a measurable KPI for every chosen control and for the main P1 statements. 4) Mapped policy statements and controls to six frameworks and wrote how each one aligns. |
| Result | A RACI chart with 17 tasks, 15 KPIs and 18 mappings to six frameworks. |
| Evidence | Tables 6.2 to 6.4 in this section; the official sources in table 6.4.2 |

### 6.2 RACI chart

R = does the work, A = check if the work is completed, C = gives feedback or advice, I = gets updates. The columns are the five managers from Stage 1, the IT administrator and all staff. The Finance officer works under the Finance Manager. Each task shows the policy statement or steps it comes from.

| Task | IT Mgr | IT admin | Ops Mgr | Support Lead | WH Mgr | Fin Mgr | All staff |
| --- | --- | --- | --- | --- | --- | --- | --- |
| Maintain P1 Information Security Policy (S1-S13) | A/R | C | C | C | C | C | I |
| Maintain P2 Access Control Policy | A/R | C | C | C | C | C | I |
| Maintain P3 Secure Operations Policy | A/R | C | I | I | C | I | I |
| Maintain PR1 Backup and Restore Procedure | A/R | C | I | I | I | I | I |
| Approve exceptions to a policy (P1 S13) | A/R | I | I | I | I | I | I |
| Run the monthly access review (AC9) | A | R | R | R | R | R | I |
| Set up MFA and personal admin accounts (AC5, AC7) | A | R | I | I | I | I | I |
| Disable leaver accounts and remove old access (AC8) | A | R | C | C | C | C | I |
| Approve changes to and exports of payment reports (AC4) | I | I | I | I | I | A/R | I |
| Set up and check secure file sharing (P1 S4) | A | R | I | I | I | I | I |
| Keep endpoint protection on and computers updated (SO1-SO4) | A | R | I | I | C | I | R |
| Run the quarterly store scan, patching and settings review (SO5-SO8) | A | R | I | I | I | I | I |
| Take daily backups, make the offline copy and run the monthly test restore (PR1) | A | R | I | I | I | I | I |
| Run the staff awareness campaign (P1 S8) | A/R | C | C | C | C | C | R |
| Report suspected incidents and keep the incident log (P1 S9) | A | R | I | I | I | I | I |
| Assess vendors that handle NileCart data (P1 S10) | A/R | C | C | I | I | C | I |
| Review the risk register once a year (P1 S12) | A/R | C | C | C | C | C | I |

IT Mgr = IT Manager, IT admin = IT administrator, Ops Mgr = Operations Manager, Support Lead = Customer Support Lead, WH Mgr = Warehouse Manager, Fin Mgr = Finance Manager (AS26).

### 6.3 KPI table

| ID | KPI | Policy or control | Target | How measured | Frequency | Owner |
| --- | --- | --- | --- | --- | --- | --- |
| K1 | Staff accounts with MFA switched on | AC7, CT1 | 100% | Accounts with MFA divided by all staff accounts | Monthly | IT Manager |
| K2 | Shared admin accounts found | AC5, CT1 | 0 | Count from the admin console user list | Monthly | IT Manager |
| K3 | Access reviews completed and recorded | AC9, CT2 | 12 a year | Signed review records | Monthly | IT Manager |
| K4 | Leaver accounts disabled by the last working day | AC8, CT2 | 100% | Leaver list compared with the account log | Monthly | IT Manager |
| K5 | Payment report changes and exports with a second approval | AC4, CT8 | 100% | Approved changes divided by all changes in the report log | Monthly | Finance Manager |
| K6 | Public “anyone with the link” shares found | P1 S4, CT6 | 0 | Check of file-sharing settings | Monthly | Operations Manager |
| K7 | Computers with managed endpoint protection switched on | SO1, CT4 | 100% | Protection console report | Monthly | IT Manager |
| K8 | Critical updates installed within 7 days of release | SO2, CT4 | 95% | Update records | Monthly | IT Manager |
| K9 | Store vulnerability scans done | SO5, CT5 | 4 a year | Scan reports | Quarterly | IT Manager |
| K10 | Serious scan findings fixed within 14 days | SO8, CT5 | 100% | Finding log dates | Quarterly | IT Manager |
| K11 | Test restores passed | PR1, CT3 | 12 a year, all passed | Restore log | Monthly | IT Manager |
| K12 | Offline backup copies made | PR1, CT3 | Every week | Backup log | Monthly | IT Manager |
| K13 | Staff who completed awareness training | P1 S8, CT7 | 90% | Training or quiz records divided by all staff | Yearly | IT Manager |
| K14 | Incidents logged within 24 hours of being reported | P1 S9 | 95% | Incident log timestamps | Monthly | IT Manager |
| K15 | Risk register reviewed | P1 S12 | Once a year | Signed review record | Yearly | IT Manager |

### 6.4 Compliance mapping

The mapping shows how NileCart’s policies and controls line up with six frameworks. It shows alignment only and is not a claim of legal compliance or certification. Source numbers refer to table 6.4.2. Assumptions are in the workbook (AS24 and AS25).

### 6.4.1 Mapping table

| No. | Framework and reference | NileCart item | How it aligns | Source | Assumption |
| --- | --- | --- | --- | --- | --- |
| M1 | Egypt PDPL (Law No. 151 of 2020), Article 7: personal data breach reported to the PDPC within 72 hours | P1 S9 and S11; incident log (R1, R3) | Staff must report incidents without delay and the IT Manager keeps an incident log, which supports a 72-hour duty. The policies have no step for notifying the PDPC, so this is a gap. | S1 | AS24 |
| M2 | Egypt PDPL: duties of controllers and processors to keep personal data secure (article number to be confirmed in the official text) | P1 S3 and S11; P2 AC6, AC9 (R1, R3) | Customer personal data is limited to the roles that need it and access is reviewed every month. | S1 | AS24 |
| M3 | ISO/IEC 27001:2022 Annex A 5.15 Access control and 5.18 Access rights | P2 AC1-AC3, AC9; CT2 (R3) | Access is given by role, kept to what the job needs, denied unless allowed and reviewed monthly. | S2 | AS24 |
| M4 | ISO/IEC 27001:2022 Annex A 8.5 Secure authentication | P2 AC5, AC7; CT1 (R2, R8) | MFA for staff accounts and for the admin console, with personal admin accounts. | S2 | AS24 |
| M5 | ISO/IEC 27001:2022 Annex A 8.7 Protection against malware and 8.8 Management of technical vulnerabilities | P3 SO1-SO8; CT4, CT5 (R5, R6) | Managed endpoint protection, update time limits, quarterly store scan and a fixing routine. | S2 | AS24 |
| M6 | ISO/IEC 27001:2022 Annex A 8.13 Information backup | PR1; CT3 (R4) | Daily backups, a weekly offline copy and a monthly test restore with a log. | S2 | AS24 |
| M7 | ISO/IEC 27001:2022 Annex A 5.3 Segregation of duties | P2 AC4; CT8 (R7) | A second person approves changes to and exports of payment reports. | S2 | AS24 |
| M8 | ISO/IEC 27001:2022 Annex A 6.3 Information security awareness, education and training | P1 S8; CT7 (R1, R2, R3, R5) | Every employee takes awareness training when they join. | S2 | AS24 |
| M9 | NIST CSF 2.0 PR.AA-05: access permissions are defined, managed, enforced and reviewed, using least privilege and separation of duties | P2 AC2, AC4, AC9; CT2, CT8 (R3, R7) | Least privilege, a second approver for payment reports and a monthly review. | S3 | AS24 |
| M10 | NIST CSF 2.0 PR.PS-02 (software is maintained) and ID.RA-01 (vulnerabilities are identified and recorded) | P3 SO2, SO5, SO6; CT4, CT5 (R5, R6) | Updates within set times, a quarterly scan and a patching routine for the store. | S3 | AS24 |
| M11 | NIST CSF 2.0 PR.DS-11: backups are created, protected, maintained and tested | PR1; CT3 (R4) | The monthly test restore and the offline copy keep backups tested and protected. | S3 | AS24 |
| M12 | COBIT 2019 APO13 Managed Security | P1 (all risks) | P1 sets the overall security rules, owners and review. There is no top-management approver in the case, which limits this alignment. | S4 | AS24 |
| M13 | COBIT 2019 DSS05 Managed Security Services | P2 AC7; P3 SO1-SO8 (R2, R5, R6) | Protection against malware, account security and keeping systems updated. | S4 | AS24 |
| M14 | COBIT 2019 DSS04 Managed Continuity (practice DSS04.07 Manage backup arrangements) | PR1; CT3 (R4) | Backups are taken, copied offline and test restored. | S4 | AS24 |
| M15 | OWASP Top 10:2025 A01 Broken Access Control | P2 AC3, AC5; CT5 (R6, R8) | Access that is not clearly allowed is denied and only the IT administrator uses the admin console. | S5 | AS24 |
| M16 | OWASP Top 10:2025 A02 Security Misconfiguration | P3 SO7; CT5 (R6) | Each quarter the store’s security settings are reviewed, unused plug-ins removed and weak settings fixed. | S5 | AS24 |
| M17 | CIS Controls v8.1 Control 6 Access Control Management (safeguard 6.5, MFA for administrative access) | P2 AC5, AC7; CT1 (R2, R8) | MFA is required before the admin console can be used. | S6 | AS24, AS25 |
| M18 | CIS Controls v8.1 Control 11 Data Recovery | PR1; CT3 (R4) | Backups are protected with an offline copy and checked by a test restore. | S6 | AS24, AS25 |

### 6.4.2 Official sources

| No. | Framework | Official source |
| --- | --- | --- |
| S1 | Egypt Personal Data Protection Law (PDPL), Law No. 151 of 2020 | Official Gazette, published 15 July 2020 (the official Arabic text prevails). Personal Data Protection Centre (PDPC): https://pdpc.gov.eg |
| S2 | ISO/IEC 27001:2022 | International Organization for Standardization: https://www.iso.org/standard/27001 |
| S3 | NIST Cybersecurity Framework (CSF) 2.0 | National Institute of Standards and Technology: https://www.nist.gov/cyberframework |
| S4 | COBIT 2019 | ISACA: https://www.isaca.org/resources/cobit |
| S5 | OWASP Top 10:2025 | OWASP Foundation: https://owasp.org/Top10/2025/ |
| S6 | CIS Critical Security Controls v8.1 (the extra framework) | Center for Internet Security: https://www.cisecurity.org/controls |

### 6.5 Limitations of this section

The RACI chart uses the managers named in Stage 1. The case has no senior manager, so most tasks are accountable to the IT Manager (AS26).

The mapping is made at the level of framework titles and numbers, not full clauses. ISO/IEC 27001 is a paid standard, so its Annex A titles were checked against public listings, and the PDPL article for security duties still has to be confirmed in the official text (AS24).

M1 and M12 show gaps: the policies have no step for notifying the PDPC and no top-management approver.

The company, its staff and its systems were invented (AS1, AS2). A real mapping would be reviewed by a specialist.



## 7. Access-Control Matrix, Rules and Tests

### 7.1 How this section was done

| Item | What we did |
| --- | --- |
| Input | Member 2’s policy pack (P2 Access Control Policy v0.1, statements AC1-AC11, roles and resources in table 5.5.3); Member 1’s assets A1-A8, risks R1-R8 and assumptions AS15, AS18, AS19. The matrix and rules come from P2 and were not invented again. |
| Tool | Python 3 (standard library only) for the engine and tests; unittest for the automated suite; draw.io (source file of the authorization diagram); Word for the report. |
| Steps | 1) Reviewed Member 2’s handover and listed gaps (7.2). 2) Built the 4 roles x 5 resources matrix (role-based, RBAC) with a reason for every cell, and listed the attribute conditions (ABAC) that apply to some cells (7.4). 3) Turned P2 statements into three logic rules written as formulas (7.5). 4) Explained PAP, PIP, PDP and PEP and drew the authorization diagram (7.6). 5) Wrote the engine and the tests, ran them, and recorded the real results (7.7). |
| Result | A 20-cell matrix (8 cells allow something, 12 are denied), 3 logic rules written as formulas, 8 documented tests T1-T8 that all gave the expected result, and 13 automated tests that all passed. |
| Evidence | The engine folder (policy.json, users.json, access_engine.py, tests, README); results/test_results.txt; logs/audit_log.jsonl; Figures 7.1 to 7.3 (in part 2). The Extension chapter has its own file. |

### 7.2 Review of the handover from Member 2

Before building, Member 3 checked the roles, resources and rules in P2. P2 is clear enough to work from, but it is still a draft (v0.1) and has gaps. Where P2 was silent, Member 3 made an assumption and wrote it down. These points are to be confirmed by Member 2 or sent as change requests, because Stage 2 files are frozen.

| No. | What was found | How it was handled in Stage 3 |
| --- | --- | --- |
| 1 | P2, P3 and PR1 are marked v0.1 (draft). | Work is based on the draft. If P2 changes, only data/policy.json needs updating and the tests are run again. |
| 2 | The ‘who needs what’ table named in AS19 is not in the files received. | The matrix was built from P2 AC1-AC11 and from sections 2.3 and 2.4. |
| 3 | P2 does not define the actions a role can take. | Assumption: five actions: read, update, export, request and approve. Second approval of changes and exports of payment reports is handled by rule L2. |
| 4 | AC4 needs a second approver (the Finance Manager), but P2 has only four roles. | Assumption: the Finance Manager is a user with the Finance officer role and a can_approve_payment attribute. No fifth role. |
| 5 | Section 2.4 and P2 table 5.5.3 say that Customer support requests refunds and the Finance officer approves them. Member 1’s handover calls resource A4 ‘Payment reports / refunds’. But P2 has no statement about refunds. | Assumption: refunds are part of A4. Customer support may only request a refund; the Finance officer may approve it. Member 2 should add a refund statement to P2. |
| 6 | Section 2.3 lists Operations as a user of the order file, but Operations Manager is not one of the four roles. Section 2.3 also does not list Warehouse staff for the order file, but AC11 allows them. | Managers own assets and are not users in the matrix (AS15). AC11 is followed. |
| 7 | AS18 and AS19 are marked ‘to be confirmed’. | Followed as written. They are repeated as assumptions in the engine README. |
| 8 | Small errors in Stage 2 text: PR1 section 5.7.4 refers to steps 1-10 but PR1 has 7 steps; P3 section 5.6.3 gives the computers asset ID A3, which is the inventory database in the workbook; AS24-AS26 are cited in section 6 but are not in the workbook; section 5.1 still describes only a first draft of P1; P2 has no statement for refunds (row 5). | Not changed (frozen files). Listed as change requests for Member 2. They do not affect the engine. |

### 7.3 Roles and resources

The four roles and five resources are those of P2 (table 5.5.3). Managers (Operations Manager, Customer Support Lead, Warehouse Manager, Finance Manager, IT Manager) own the assets and are not roles in the matrix (AS15).

| Role | What the role does |
| --- | --- |
| Customer support | Answers customers, sees assigned orders, requests refunds. |
| Warehouse staff | Reads orders to pick and pack, updates stock. |
| Finance officer | Reads payment reports, approves refunds. |
| IT administrator | Manages accounts, backups and the admin console. |

Resource

Asset

Owner

Order file and exports

A1

Operations Manager

Customer personal data

A2

Customer Support Lead

Inventory database

A3

Warehouse Manager

Payment reports and refunds

A4

Finance Manager

Admin console and settings

A8

IT Manager

### 7.4 Access-control matrix

The matrix shows what each role may do with each resource. Anything not clearly allowed is denied (AC3). The conditions in the table (assigned orders only, pick list only, delivery fields only, L1, L2) are checked by the engine as well.

RBAC and ABAC. The matrix is role-based access control (RBAC): a person gets access because of the role. Some cells also depend on attributes (ABAC): the order is assigned to the user, the order is on the pick list, only delivery fields are asked for, the account is active, MFA is completed, and the approver is a different person who may approve payments. The engine checks the role first and the attributes second. Using both keeps the matrix small (four roles) and still allows rules such as ‘assigned orders only’ to be tested.

| Resource | Customer support | Warehouse staff | Finance officer | IT administrator |
| --- | --- | --- | --- | --- |
| A1 Order file | Allow read (assigned orders only) | Allow read (pick list only) | Deny | Deny |
| A2 Customer personal data | Allow read | Allow read (delivery fields only) | Deny | Deny |
| A3 Inventory database | Deny | Allow read and update | Deny | Deny |
| A4 Payment reports and refunds | Allow request (refunds only) | Deny | Allow read and approve refunds; update and export need a second approval (L2) | Deny |
| A8 Admin console | Deny | Deny | Deny | Allow read and update, after MFA (L1) |

Reason for every cell (20 of 20):

| Role | Resource | Decision | Reason | P2 |
| --- | --- | --- | --- | --- |
| Customer support | A1 | Allow read | Answers customers, so needs the orders assigned to them. | AC11 |
| Customer support | A2 | Allow read | Needs contact details to serve customers. | AC6 |
| Customer support | A3 | Deny | Stock is not part of the job. | AC3 |
| Customer support | A4 | Allow request (refunds) | Asks Finance to refund a customer; cannot read reports or approve. | P2 5.5.3 |
| Customer support | A8 | Deny | The admin console is for the IT administrator only. | AC5 |
| Warehouse staff | A1 | Allow read | Needs the pick list to pick and pack. | AC11 |
| Warehouse staff | A2 | Allow read (delivery fields) | Sees only the details needed to ship an order. | AC6 |
| Warehouse staff | A3 | Allow read, update | The only role that may change stock. | AC11 |
| Warehouse staff | A4 | Deny | Payment reports and refunds are for Finance only. | AC4 |
| Warehouse staff | A8 | Deny | The admin console is for the IT administrator only. | AC5 |
| Finance officer | A1 | Deny | Not needed for reconciliation work. | AC3 |
| Finance officer | A2 | Deny | Not needed for the job. | AC3 |
| Finance officer | A3 | Deny | Not part of the job. | AC3 |
| Finance officer | A4 | Allow read, approve; update and export with L2 | Core job: reads reports and approves refunds; a second person must approve changes and exports of reports. | AC4 |
| Finance officer | A8 | Deny | The admin console is for the IT administrator only. | AC5 |
| IT administrator | A1 | Deny | Least privilege; no regular need (AS18). | AC2 |
| IT administrator | A2 | Deny | Least privilege. | AC2 |
| IT administrator | A3 | Deny | Only Warehouse staff may change stock. | AC11 |
| IT administrator | A4 | Deny | No regular access to payment reports (AS18). | AC4 |
| IT administrator | A8 | Allow read, update after MFA (L1) | Manages the console; MFA is required before use. | AC5, AC7 |

### 7.5 Logic rules

Every decision follows one general formula. The three logic rules fill in the two parts that depend on the account and on the situation.

ALLOW = account_active AND role_allows(role, resource, action) AND conditions_ok

Each rule comes from a P2 statement and has at least one deliberate Deny test.

| Rule | Statement | Formula | P2 | Risk | Deliberate Deny test |
| --- | --- | --- | --- | --- | --- |
| L1 | The admin console (A8) cannot be used until MFA has been completed. | conditions_ok (A8) = mfa_verified | AC7, AC5 | R2, R8 | T4 |
| L2 | Update or export of payment reports (A4) needs approval from a different person who has the right to approve payment reports. Reading needs no approval. | conditions_ok (A4 update, export) = approver_present AND approver != requester AND approver_can_approve AND approver_active | AC4 | R7 | T2 |
| L3 | A disabled account (for example a leaver) is denied everything, whatever its role. | account_active = (status is active); if false, DENY | AC8 | R3 | T5 |

Three conditions belong to matrix cells rather than to the rules: Customer support may read only orders assigned to them (AC11); Warehouse staff may read only orders on the pick list (AC11); Warehouse staff may read only delivery fields of customer data (AC6). T6 is the deliberate Deny test for the first condition.

### 7.6 Authorization model: PAP, PIP, PDP and PEP

Every request goes through four parts. Each part has one job, which keeps the system easy to check.

| Part | Full name | Job at NileCart |
| --- | --- | --- |
| PAP | Policy Administration Point | Where the policy is written and changed: the matrix, the reasons and the rules L1-L3 (data/policy.json). The IT Manager owns P2. |
| PIP | Policy Information Point | Gives facts about the user at decision time: role, whether the account is active, and whether the user may approve payment reports (data/users.json). |
| PDP | Policy Decision Point | Decides Allow or Deny, with a reason, from the request, the policy and the user facts. It does not block anything itself. |
| PEP | Policy Enforcement Point | The gate. It receives the request, asks the PDP, lets the request through only if the answer is Allow, and writes one line in the audit log. |

Figure 7.1: Authorization model. A staff request goes to the PEP, which asks the PDP. The PDP reads the policy from the PAP and user facts from the PIP and returns Allow or Deny. The PEP lets the request reach the resource only if the answer is Allow, and writes the audit log.

Example (test T4): the IT administrator asks to update admin settings without MFA. 1) The request reaches the PEP. 2) The PEP asks the PDP. 3) The PDP reads the matrix and rule L1 from the PAP and the user’s role and status from the PIP. 4) MFA is missing, so the PDP answers Deny with the reason ‘L1’. 5) The PEP refuses the request and writes the audit line.

Keeping policy (PAP) apart from the decision code (PDP) means that when P2 changes, the policy file is edited and the tests are run again; the code does not change.

### 7.7 Access tests and results

The expected result comes from the policy. The actual result is what the engine returned when run_tests.py was run; the date and time of the run are shown in Figure 7.2. Nothing in the Actual column was typed by hand. T1-T6 are the first six tests; T7 and T8 were added to test the role-based part (a wrong role) and refunds.

| ID | Scenario | Rule | Risk | Expected | Actual | Status |
| --- | --- | --- | --- | --- | --- | --- |
| T1 | Finance officer exports a payment report with the Finance Manager’s approval | L2 | R7 | Allow | Allow | PASS |
| T2 | Finance officer exports a payment report with no second approval | L2 | R7 | Deny | Deny | PASS |
| T3 | IT administrator updates admin settings after completing MFA | L1 | R8 | Allow | Allow | PASS |
| T4 | IT administrator updates admin settings without MFA | L1 | R2, R8 | Deny | Deny | PASS |
| T5 | Customer support user with a disabled account reads customer data | L3 | R3 | Deny | Deny | PASS |
| T6 | Customer support reads an order assigned to someone else | AC11 condition | R3 | Deny | Deny | PASS |
| T7 | Warehouse staff (wrong role) reads a payment report | RBAC matrix | R3, R7 | Deny | Deny | PASS |
| T8 | Customer support tries to approve a refund (only Finance approves) | RBAC matrix | R2, R7 | Deny | Deny | PASS |

Result: 8 of 8 documented tests gave the expected result, and no test failed. The reason returned by the engine for each test is shown in Figure 7.2, saved in results/test_results.txt and written to the audit log.

The same tests shown as a truth table for ALLOW = account_active AND role_ok AND conditions_ok:

| Test | Account | Role OK? | Conditions OK? | Expected | Actual |
| --- | --- | --- | --- | --- | --- |
| T1 | Active | Yes | Yes (second approval given) | Allow | Allow |
| T3 | Active | Yes | Yes (MFA completed) | Allow | Allow |
| T2 | Active | Yes | No (no second approval) | Deny | Deny |
| T4 | Active | Yes | No (no MFA) | Deny | Deny |
| T6 | Active | Yes | No (order not assigned) | Deny | Deny |
| T5 | Disabled | Yes | Yes | Deny | Deny |
| T7 | Active | No | Not reached | Deny | Deny |
| T8 | Active | No (action not allowed) | Not reached | Deny | Deny |

Figure 7.2: Result of the documented tests T1-T8 (run_tests.py). All eight tests PASS.

The full automated suite (13 tests) also passed. It includes a check of all 100 combinations of role, resource and action (4 roles x 5 resources x 5 actions) against a copy of the matrix typed by hand from this report, so the engine and the report matrix agree.

Figure 7.3: Result of the automated suite from the same run: 13 tests, all ok.

### 7.8 Access findings and links to risks

| Risk | Control in P2 | What the engine and tests show |
| --- | --- | --- |
| R2 Account takeover | CT1 (AC7) | Admin console use is denied without MFA (T4), and Customer support cannot approve refunds (T8), which limits fraudulent refunds after a takeover. MFA itself is not tested; it is a flag in the request. |
| R3 Staff see data they do not need | CT2 (AC1, AC2, AC6, AC8, AC11) | Roles are limited by the matrix; leaver accounts and unassigned orders are denied (T5, T6). The monthly review (AC9) is a people process and is not covered by the engine. |
| R7 One person alters payment reports | CT8 (AC4) | No export or update without a different approver (T2); roles other than Finance cannot read payment reports (T7); self-approval and an approver without the right are also denied in the automated tests. |
| R8 Unauthorized change of admin settings | CT1 (AC5, AC7) | Only the IT administrator, and only after MFA (T3, T4). |

Findings: no test failed. The main finding is about the policy, not the code: P2 leaves the actions, the second approver and refunds undefined (7.2), so Stage 3 had to make assumptions that Member 2 should confirm. The refund statement is the most important of these.

### 7.9 Limitations of this section

The matrix, users and rules are based on a draft policy (P2 v0.1) and on assumptions listed in 7.2 and in the engine README.

The test results show that the engine follows the policy as written. They do not prove that the policy is right for a real company.

The users are invented sample users. MFA, approval and order assignment are values passed in the request, not real systems.

The four parts of the authorization model run inside one program. In a real system they could be separate services.

Refunds are modelled only as the actions request and approve on A4. The refund process itself is not simulated.

The company, its staff and its systems are fictional (AS1, AS2).

## 8. Business Continuity and Disaster Recovery (BCP/DR)

### 8.1 Purpose and basis

This section extends the risk and asset work in Member 1's Sections 2–4. It addresses continuity of order intake and fulfillment, payment reconciliation, and recovery of supporting data. The source risk register identifies R4 (backup files kept in one location and never test-restored), R5 (inventory database outage), R6 (online-store outage), R1 (order-file loss), and R2 (staff-account compromise) as relevant. CT3—backup restoration testing and an offline copy—was selected in the project, but the source material does not establish that an offline copy has been deployed.

The case provides no outage history, approved service levels, or quantified process-impact interviews. Accordingly, this BIA and the target times below are reasoned academic assumptions and are not approved operational objectives.

### 8.2 BIA and recovery objectives

The highest recovery priority is restoring a trustworthy order-intake path and the order data required for fulfillment. Inventory is next; payment processing depends partly on a fictional external payment gateway. The case states that payment-card data is not stored by NileCart, so recovery focuses on service availability and reconciliation reports rather than cardholder data.

| Service/asset | Priority | Proposed RTO | Proposed RPO | Rationale / risks |
|---|---:|---:|---:|---|
| Online store A6 | Critical | 4 hours | 1 hour | Order intake is customer-facing; R6/R1. |
| Order file A1 | Critical | 4 hours | 1 hour | Orders are needed for shipping; R1. |
| Staff accounts A5 | High | 4 hours for verified access restoration | 1 hour for recoverable account/configuration records | Trusted access is needed, but suspected compromised accounts stay disabled; R2/R3. |
| Inventory database A3 | High | 8 hours | 4 hours | A prolonged outage stops picking/shipping; R5. |
| Customer data A2 | High | 8 hours | 4 hours | Needed for customer service and delivery; access must remain restricted; R3. |
| Payment reports A4 | High | 8 hours | 4 hours | Reconciliation depends on provider references; R7. |
| Backup repository A7 | Critical recovery dependency | 1 hour to identify/validate a usable restore point | 1 hour target for the newest usable copy | R4; validate copies before recovery. |
| Admin console/settings A8 | Medium/high recovery dependency | 12 hours | 24 hours | Restore only after integrity and privileged-access checks; R8/R2. |

RTO means target maximum time to restore usable service; RPO means target maximum age of data restored before the disruption. An equal or lower data age does not, by itself, prove that a production RPO has been met; the source backup schedule and incident time must also be evidenced.

### 8.3 Continuity and recovery approach

For a website interruption, the incident lead records the event and IT assesses whether the cause may be a security compromise. If a pre-approved restricted workflow exists, the business may temporarily queue only the minimum necessary order references in a controlled company location; otherwise, order intake is paused and customers are given a service-delay message. Personal email, uncontrolled spreadsheets, consumer file-sharing, and manual collection of payment-card data are prohibited in this scenario.

For corrupted or unavailable order/inventory data, IT stops writes, preserves relevant evidence, chooses a known-good backup that predates the incident, and restores to an isolated location rather than overwriting the source or only backup. The IT administrator and relevant process owner validate hashes, record timestamps, check representative records, and approve staged return to service. Suspected account compromise requires disabling the account, preserving logs, verifying identity, and requiring MFA before privileged access is restored. Finance reconciles payment references with the external provider and avoids blind retries that could create duplicate transactions.

The full step-by-step plan, roles, communications, access safeguards, and improvement actions are in `BCP_DR/02_BCP_DR_Plan.md`. Proposed RTO/RPO values should be confirmed by the fictional business owners before operational use.

### 8.4 Sample backup/restore exercise

A repeatable Node.js script copied three synthetic CSV files to a backup directory, restored them to a new directory, calculated SHA-256 digests before and after restoration, altered a separate disposable copy of the order file, and checked whether the altered copy had a different digest. The final run was recorded on 2026-11-30 at 13:37:47 UTC.

| File / check | SHA-256 before | SHA-256 after | Result |
|---|---|---|---|
| `inventory.csv` | `EFF7D3CC0B1BBFF691F596C4DDDC0306A76417C6910E95C3B2B8ED143D7BA9B7` | Same value | MATCH |
| `orders.csv` | `98AAE9F200E9860C3B74A8FA53F5C2787FDF297CB0CC5A7B591A4569C73C4D4F` | Same value | MATCH |
| `payment_summary.csv` | `742C3159AB08636AE1CF649F94CBF9D05B9C91D2B621147E78CE1E6691385815` | Same value | MATCH |
| Tampered disposable order copy | Original: `98AAE9F200E9860C3B74A8FA53F5C2787FDF297CB0CC5A7B591A4569C73C4D4F` | Modified: `2877046DDF6685FA1396DAD1DCAE50C5AFBC8CF133141CE4C18763F07154FCC3` | DETECTED |

The final measured local restore-and-check duration was **0.016 seconds** (run started 2026-11-30 at 13:37:47 UTC), below the illustrative four-hour RTO. The scenario metadata defines the source snapshot as **30 minutes** before the simulated incident (13:07:47 UTC), within the illustrative one-hour RPO. The age is a scenario value, not a measured production backup age; therefore the exercise does **not** prove production RTO/RPO achievement. Results and repeatable instructions are in `BCP_DR/restore_test/results/` and `BCP_DR/restore_test/README.md`.

SHA-256 checks help detect a content change when a trusted reference digest is available; hashing does not encrypt files or prevent modification. The exercise does not test a real application, offline/immutable backups, malware recovery, production throughput, or external-provider commitments.

## 9. Arabic Security Awareness Mini-App

### 9.1 Design and implementation

The static application is written in HTML, CSS, and JavaScript. It opens locally in a modern browser, uses Arabic right-to-left layout, and does not require a server, login, internet connection, analytics, or personal data. Six fictional multiple-choice scenarios cover phishing, unexpected MFA requests, safe handling of customer files, password sharing, unknown USB devices, and finance/backup requests. Each answer produces immediate feedback, an explanation, and a link to relevant risks or controls. The final screen reports a score, an interpretation, an answer review, and a retry option.

The app's content links to R2/R3/R4/R7/R8 and CT1/CT3/CT6/CT7/CT8. It complements awareness material by letting users practice situations rather than merely repeating poster text. Source files and run instructions are in `Awareness_App/`.

### 9.2 Test evidence

The Node.js logic test passed. It verified six scenarios, valid answer indexes, scenario feedback and control links, full/zero/partial score calculations, and score-band messages. The JavaScript files passed Node syntax checks. Browser-rendered screenshots show the welcome page, first scenario, correct-answer feedback, and an illustrative results screen. Responsive layout rules are included, but visual verification on the class's target browser and a physical mobile device remains pending. The sample results screen is a design preview—not an employee result or evidence of training completion.

### 9.3 Limitations

The app's score is formative feedback for six scenarios, not a scientific measure of staff awareness. It does not authenticate users, record completion, enforce a training policy, or replace an enterprise learning platform. Screenshots demonstrate interface states only. All scenarios and data are fictional.




## Conclusion and Documented Follow-up Actions

The project links the fictional NileCart business context to its assets, prioritized risks, selected controls, governance rules, tested access prototype, continuity plans and Arabic awareness practice. The included evidence supports the work completed within this academic scenario. It does not establish live operational effectiveness or compliance. The following actions remain open and must not be represented as completed.

| ID | Follow-up | Accountable role | Evidence needed to close | Status |
|---|---|---|---|---|
| F1 | Validate and formally approve proposed RTO/RPO objectives for each critical service with process owners; adjust them to actual business tolerance. | Business/service owners | Dated approval record and agreed service objectives | OPEN — proposed values are not approved |
| F2 | Verify whether a separate offline or immutable backup exists; if implemented, document its isolation, access protection and retention. | IT Manager / IT administrator | Backup architecture/configuration evidence and a successful controlled restore record | OPEN — deployment is not evidenced |
| F3 | Conduct a production-equivalent recovery exercise using an authorized test environment and measure end-to-end service recovery and data-loss window. | IT and relevant process owners | Test plan, timestamps, validation results and remediation log | OPEN — the current exercise used synthetic CSV files only |
| F4 | Open the awareness app in the class target browser and on a physical phone; check layout, text, controls and navigation, then capture evidence. | Member 4 / project team | Browser/device details, screenshots and completed checklist | OPEN — physical-device and target-browser verification pending |

The final report and supporting files should retain these qualifications until the corresponding evidence is obtained. No RTO/RPO approval, real recovery capability, deployed offline backup, employee training completion or mobile compatibility is claimed here.

## Included Submission Files

The folder Core_Project contains the source materials for Member 1, Member 2 and Section 7. The folder Bonus_Features contains the completed Bonus 1 access-control engine, Bonus 3 BCP/DR work and Bonus 4 Arabic awareness mini-app. Member 4's report section, test records, evidence screenshots and repeatable instructions are included. No presentation deck is included.
