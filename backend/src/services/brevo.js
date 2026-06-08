import axios from "axios";

const BREVO_BASE_URL = "https://api.brevo.com/v3";

export const sendEmail = async ({ toEmail, toName, subject, htmlContent }) => {
  try {
    const response = await axios.post(
      `${BREVO_BASE_URL}/smtp/email`,
      {
        sender: {
          name: process.env.BREVO_SENDER_NAME,
          email: process.env.BREVO_SENDER_EMAIL,
        },

        to: [
          {
            email: toEmail,
            name: toName,
          },
        ],

        subject,
        htmlContent,
      },
      {
        headers: {
          "api-key": process.env.BREVO_API_KEY,
          "Content-Type": "application/json",
          Accept: "application/json",
        },
      },
    );

    return response.data;
  } catch (error) {
    console.error(
      "Brevo Send Email Error:",
      error.response?.data || error.message,
    );

    throw new Error("Failed to send email");
  }
};
