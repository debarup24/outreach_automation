import { sendEmail } from "./services/brevo.js";
import { findLookalikeCompanies } from "./services/oceanIo.js";
import { enrichPeople, findDecisionMakers } from "./services/prospeo.js";

export const runOutreach = async (domain) => {
  try {
    // #1. Ocean IO Call ==>
    const oceanResult = await findLookalikeCompanies(domain);

    const companyDomains = oceanResult.companies
      .slice(0, 6) // limit while testing to avoid rate limits
      .map((item) => item.company.domain);

    console.log("#1. Ocean Io returns company domains :", companyDomains); // came in consle ? yes, (remove later)

    // check
    if (!companyDomains.length) {
      throw new Error("No similar companies found");
    }

    // #2. Prospeo Call ==>
    const prospeoResult = await findDecisionMakers(companyDomains);

    if (!prospeoResult.results?.length) {
      throw new Error("No decision makers found");
    }

    // const firstTenLeads = prospeoResult.results.slice(0, 10);

    const firstFiveLeads = prospeoResult.results.slice(0, 5);

    if (!firstFiveLeads.length) {
      throw new Error("No leads found");
    }

    const linkedInUrls = firstFiveLeads.map((lead) => lead.person.linkedin_url);

    console.log("#2. First 5 LinkedIn URLs:", linkedInUrls); // remove

    if (!linkedInUrls.length) {
      throw new Error("No LinkedIn URL found");
    }

    // #3. Prospeo Bulk Enrich Call ==>

    // const personIds = firstFiveLeads.map((lead) => lead.person.person_id);

    const personIds = [firstFiveLeads[0].person.person_id]; // enriching only 1 lead because of prospeo Limit!

    if (!personIds.length) {
      throw new Error("No Person IDs found");
    }

    const enrichResult = await enrichPeople(personIds);

    console.log("#3. Enrich Result:", enrichResult);

    const finalLeads = enrichResult.matched
      .map((lead) => ({
        fullName: lead.person.full_name,
        firstName: lead.person.first_name,
        title: lead.person.current_job_title,
        company: lead.company.name,
        linkedin: lead.person.linkedin_url,
        email: lead.person.email?.email,
      }))
      .filter((lead) => lead.email);

    if (!finalLeads.length) {
      throw new Error("No verified emails found");
    }

    return {
      companyDomains,
      linkedInUrls,
      //enrichResult,
      finalLeads,
    };
  } catch (error) {
    console.error("Error in:", error);
    throw error;
  }
};

export const sendOutreachEmail = async (finalLeads) => {
  //#- production

  try {
    if (!finalLeads?.length) {
      throw new Error("No verified emails found");
    }

    console.log("======");
    console.log("Leads:", finalLeads);
    console.log("======");

    // Email - Prod
    //   const results = await Promise.allSettled(
    //     finalLeads.map((lead) =>
    //       sendEmail({
    //         toEmail: lead.email,
    //         toName: lead.firstName,
    //         subject: `Hey ${lead.firstName}, how are you doing @ ${lead.company}`,
    //         htmlContent: `
    //   <p>Hi ${lead.firstName},</p>

    //   <p>I noticed your work at ${lead.company} and wanted to reach out through my own outreach automation software</p>

    //   <p>Would love to connect.</p>

    //   <p>Best Regards,<br/>Debarup</p>

    //   <p> <strong>**NOTE</strong> : I am a software developer, I am testing an outreach automation software, developed by me. So before pushing the code I'am testing in real. You are probably working in FinTech domain - and this is the reason you are receiving this email. Kindly Ignore this mail!<br/>Have a great day</p>
    // `,
    //       }),
    //     ),
    //   );

    //   //check which one fail
    //   results.forEach((result, index) => {
    //     if (result.status === "rejected") {
    //       console.log(`Email ${index + 1} failed:`, result.reason?.message);
    //     }
    //   });

    //   const successfulEmails = results.filter(
    //     (result) => result.status === "fulfilled",
    //   ).length;

    //   const failedEmails = results.filter(
    //     (result) => result.status === "rejected",
    //   ).length;

    //   console.log(
    //     `✔️ Outreach Successful | Sent: ${successfulEmails} | Failed: ${failedEmails}`,
    //   );

    // == Email Ends - prod ==

    // +++++ Testing brevo send :  +++++++

    await sendEmail({
      toEmail: "debarupsarkar.it2021@nsec.ac.in",
      toName: "Debarup",
      subject: `Hey Debaru, how are you doing`,
      htmlContent: `<p>Hi Deba, </p> <p>I noticed your work at Vocallabs and wanted to reach out through my own outreach automation software</p> <p>Would love to connect.</p> <p>Best Regards,<br/>Debarup</p> <p> **NOTE : I am a software developer, I am testing an outreach automation software, developed by me. So before pushing the code I'am testing it in real. You are probably working in FinTech domain - and this is the reason you are receiving this email. Kindly Ignore this mail! Have a great day</p>`,
    });

    // return {
    //   successfulEmails,
    //   failedEmails,
    //   results,
    // };
  } catch (error) {
    console.error("sendOutreachEmail Error::", error);
    throw error;
  }
};
