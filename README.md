# Testmail.app Testing

A small Node.js utility for sending and retrieving test emails using Testmail.app and Gmail (nodemailer).

## What this project contains

- `send.js` — sends a batch of test emails (uses `nodemailer` and Gmail credentials).
- `retrieve.js` — retrieves recent emails from the Testmail.app JSON API (uses `axios`).
- `package.json` — lists dependencies: `axios`, `dotenv`, and `nodemailer`.

## Requirements

- Node.js (v14+ recommended)
- npm
- A Testmail.app API key and namespace (for `retrieve.js`)
- A Gmail account and app password (for `send.js`; recommended to use an App Password when 2FA is enabled)

## Installation

1.  Clone or copy this repository to your machine.
2.  Install dependencies:

```powershell
npm install
```

3.  Create a `.env` file in the project root with the variables below:

```
TESTMAIL_APIKEY=your_testmail_api_key
TESTMAIL_NAMESPACE=your_testmail_namespace
TESTMAIL_ADDRESS=an@example.testmail.app

GMAIL_USER=your@gmail.com
GMAIL_PASS=your_gmail_app_password
```

Notes:

- `TESTMAIL_ADDRESS` should be the test mailbox address that will receive emails (used by `send.js`).
- For `GMAIL_PASS` use an App Password if your Google account has 2FA enabled.

## Usage

Run the retriever to fetch recent emails stored in your Testmail.app namespace:

```powershell
node .\retrieve.js
```

Sample output includes From, To, Subject, Date and the first part of the text body.

Send a batch of test emails (the script sends 100 test messages to `TESTMAIL_ADDRESS`):

```powershell
node .\send.js
```

The send script uses Gmail via `nodemailer`. It reads `GMAIL_USER` and `GMAIL_PASS` from `.env`.

## Environment variables (summary)

- `TESTMAIL_APIKEY` — Testmail.app API key
- `TESTMAIL_NAMESPACE` — Testmail.app namespace
- `TESTMAIL_ADDRESS` — test mailbox address where messages should be delivered
- `GMAIL_USER` — Gmail address used to send test messages
- `GMAIL_PASS` — Gmail password or app password

## Troubleshooting

- If `retrieve.js` prints `Please set TESTMAIL_APIKEY and TESTMAIL_NAMESPACE` ensure `.env` is present and variables are spelled correctly.
- If `send.js` fails to authenticate with Gmail, enable 2FA and create an App Password for `GMAIL_PASS`, or verify credentials and security settings.
- Network errors: confirm outbound HTTPS (for Testmail API) and SMTP (for Gmail) are allowed from your environment.

## Security notes

- Do not commit `.env` or credentials to source control.
- Use short-lived API keys or separate test accounts when possible.

## Next steps / Suggestions

- Add a small `npm` `scripts` section to `package.json` for convenience, e.g. `"send": "node send.js"` and `"retrieve": "node retrieve.js"`.
- Add minimal tests or a CLI wrapper to control how many messages to send / retrieve.

---

If you want, I can add the suggested `npm` scripts to `package.json` now and run a quick validation.
