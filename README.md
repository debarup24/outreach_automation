# Outreach Engine

> **One input, then hands off:** A human types a single company.domain . The system does everything
> after that, on its own. Zero humans in the loop.

---

## How it works ?

You give it a company domain (like `mtntra.com`).

## CLI

```bash
// node cli.js --domain < company domain >
node cli.js --domain myntra.com
```

It does following steps automatically:

- 1. **Finds similar companies** — uses Ocean IO API to find lookalike companies.
- 2. **Finds decision makers - C-suite and VP-level** — uses Prospeo API to find names, job title, LinkedIn Urls.
- 3. **Finds verified work email** - uses Prospeo API to find person's email.

```bash
// safety checks before sending bulk emails -
📤 25 emails are ready to send.
Proceed with sending emails? (y/n): |
```

- 4. **Sends personalized outreach emails** — uses Brevo API to send personalized emails to those contacts.

---

## How to run ?

in console :

```bash
node cli.js --domain abccompany.com
// or, node cli.js --domain any company domain
```

## After that you will get :

```
🔃 Starting outreach for: abccompany.com
#1. Ocean Io returns company domains : [ 'xyz.com', 'bos.com', 'pqr.com' , 'mnop.in', ... etc... ]

📤 18 emails are ready to send.

Proceed with sending emails? (y/n):

// it will ask you : Proceed with sending emails? (y/n):  press y

✔️ Outreach Successful | Sent: 18 | Failed: 0
🚀 Outreach Completed
```

---

## NOTE :

- Prospeo's Enrich endpoint allows only 1 enrichment at a second. So if your'e sending 10 LinkedIn URLs or 10 person's id, it will throw API rate Limit Error! So you always will get 1 email only.
