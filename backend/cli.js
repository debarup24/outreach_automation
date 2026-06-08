import readline from "readline";
import { runOutreach, sendOutreachEmail } from "./src/outreachEngine.js";
import dotenv from "dotenv";
dotenv.config();

const args = process.argv;

const domainIndex = args.indexOf("--domain");

if (domainIndex === -1) {
  console.log("WRONG COMMAND! Usage: node cli.js --domain <domain name>");
  process.exit(1);
}

const domain = args[domainIndex + 1];

if (!domain) {
  console.log("DOMAIN REQUIRED! Usage: node cli.js --domain <domain name>");
  process.exit(1);
}

const askQuestion = (question) => {
  const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout,
  });

  return new Promise((resolve) => {
    rl.question(question, (answer) => {
      rl.close();
      resolve(answer);
    });
  });
};

try {
  console.log(`🔃 Starting outreach for: ${domain}`);
  const result = await runOutreach(domain);

  console.log("......");
  console.log("......");
  console.log(`📤 ${result.finalLeads.length} emails are ready to send.`);

  const answer = await askQuestion("\nProceed with sending emails? (y/n): ");

  if (answer.toLowerCase() !== "y") {
    console.log("❌ Outreach cancelled");
    process.exit(0);
  }

  const emailResult = await sendOutreachEmail(result.finalLeads);

  // console.log(`✔️ Emails Sent: ${emailResult.successfulEmails}`);
  // console.log(`❌ Emails Failed: ${emailResult.failedEmails}`);

  console.log("🚀 Outreach Completed");
  //console.log(result);
} catch (error) {
  console.error("❌ Outreach Failed:");
  console.error(error.message);
  process.exit(1);
}
