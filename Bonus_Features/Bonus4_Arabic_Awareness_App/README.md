# Arabic Security Awareness Mini-App

## Run it

Open `index.html` in a current desktop or mobile browser. The app is static and does not require a server, login, internet connection, third-party library, build step, or web font download. The regular URL starts at the welcome page; the optional `preview.js` is inactive unless a screenshot-preview query string is supplied.

## Contents and user journey

- Arabic-first, right-to-left responsive interface.
- Welcome page with a fictional-training and privacy notice.
- Six multiple-choice scenarios covering phishing, unexpected MFA, customer-data handling, password sharing, unknown USB devices, and finance/backup requests.
- Immediate answer feedback, rationale, and a link to relevant project risks/controls.
- Final score, percentage, interpretation, answer review, and retry.
- No names, logins, free-text responses, analytics, network calls, or personal data collection.

## Automated logic check

With Node.js installed, run:

```powershell
node test_app.js
```

The test checks scenario count/content, answer-key bounds, feedback and risk/control links, full/zero/partial score calculation, and score bands. Open the app in a browser separately to verify rendering and interactions. The captured `test_results.txt` contains the logic-check result.

## Screenshots

The app can be opened in a browser with one of these optional query values to show a representative, non-interactive evidence state: `?preview=welcome`, `?preview=question`, `?preview=feedback`, or `?preview=results`. With no query value, the normal interactive flow is unchanged. The screenshots in `../Evidence/` are browser-rendered previews of the interface; the results screen shown is illustrative and is not an employee's actual training record.

## Learning design and limitations

The six scenarios are fictional and connect to NileCart project risks and selected controls, especially R2/R3/R4/R7/R8 and CT1/CT3/CT6/CT7/CT8. Correct-answer feedback gives a safe action and short explanation. The score is formative feedback for this small quiz; it is not a scientific measurement of employee awareness, a substitute for approved policy/training, or evidence that staff completed training. The app stores progress only in page memory and resets when retried or closed.
