// send-many-mails.js
require("dotenv").config();
const nodemailer = require("nodemailer");

const transporter = nodemailer.createTransport({
  service: "gmail",
  auth: {
    user: process.env.GMAIL_USER,
    pass: process.env.GMAIL_PASS,
  },
});

// Generate 100 test emails
const emailList = Array.from({ length: 100 }, (_, i) => ({
  to: process.env.TESTMAIL_ADDRESS,
  subject: `🚀 Test Email #${i + 1}`,
  text: `This is automated email number ${i + 1}`,
}));

async function sendAllEmails() {
  for (const email of emailList) {
    try {
      const info = await transporter.sendMail({
        from: `"Bulk Tester" <${process.env.GMAIL_USER}>`,
        ...email,
      });
      console.log(`✅ Sent: ${email.subject}`);
      await new Promise((r) => setTimeout(r, 100)); // wait 1 sec between sends
    } catch (err) {
      console.error(`❌ Error sending ${email.subject}:`, err.message);
      break;
    }
  }

  console.log("🎉 Done sending all emails!");
}

sendAllEmails();
