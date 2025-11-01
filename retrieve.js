// retrieve-mail.js
// Usage: node retrieve-mail.js
// Requires: npm i axios dotenv

require('dotenv').config();
const axios = require('axios');

const APIKEY = process.env.TESTMAIL_APIKEY;
const NAMESPACE = process.env.TESTMAIL_NAMESPACE;

if (!APIKEY || !NAMESPACE) {
  console.error("❌ Please set TESTMAIL_APIKEY and TESTMAIL_NAMESPACE in .env");
  process.exit(1);
}

const BASE_URL = "https://api.testmail.app/api/json";

async function retrieveEmails() {
  try {
    const params = {
      apikey: APIKEY,
      namespace: NAMESPACE,
      limit: 100,
    };

    const res = await axios.get(BASE_URL, { params });
    const data = res.data;

    if (!data.emails || !data.emails.length) {
      console.log("⚠️ No emails found yet. Try again in a few seconds.");
      return;
    }

    console.log(`📩 Found ${data.emails.length} emails:\n`);

    data.emails.forEach((email, i) => {
      console.log(`---------------- Email #${i + 1} ----------------`);
      console.log(`From: ${email.from}`);
      console.log(`To: ${email.to}`);
      console.log(`Subject: ${email.subject}`);
      console.log(`Date: ${email.date}`);
      console.log(`Text: ${email.text ? email.text.substring(0, 200) : "(no text)"}`);
      console.log("---------------------------------------------\n");
    });
  } catch (err) {
    console.error("❌ Error retrieving emails:", err.message);
  }
}

retrieveEmails();
