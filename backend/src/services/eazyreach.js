import axios from "axios";

const EAZYREACH_BASE_URL = "https://api.superflow.run/b2b";

//Auth Token -

export const getAuthToken = async () => {
  try {
    const response = await axios.post(
      `${EAZYREACH_BASE_URL}/createAuthToken/`,
      {
        clientId: process.env.EAZYREACH_CLIENT_ID,
        clientSecret: process.env.EAZYREACH_CLIENT_SECRET,
      },
      {
        headers: {
          "Content-Type": "application/json",
        },
      },
    );

    // console.log("*Auth Response:", response.data);

    return response.data.authToken; //problem! it is authToken not auth_token

    if (!authToken) {
      throw new Error("No auth token returned by Eazyreach");
    }
  } catch (error) {
    console.error(
      "Eazyreach Auth Error:",
      error.response?.data || error.message,
    );

    throw new Error("Failed to generate Eazyreach auth token");
  }
};

//get email -
export const getEmailFromLinkedIn = async (linkedinUrl, authToken) => {
  try {
    const response = await axios.post(
      `${EAZYREACH_BASE_URL}/linkedin-emails`,
      {
        linkedinUrl,
      },
      {
        headers: {
          "Content-Type": "application/json",
          Authorization: `Bearer ${authToken}`,
        },
      },
    );

    return response.data;
  } catch (error) {
    console.error(
      "Eazyreach Email Lookup Error:",
      error.response?.data || error.message,
    );

    throw new Error("Failed to fetch email from LinkedIn URL");
  }
};

// not use

// const authToken = await getAuthToken();
// // console.log("Contr: Auth Token:", authToken);

// const emailResults = [];

// for (const url of linkedInUrls) {
//   const eazyreachResult = await getEmailFromLinkedIn(url, authToken);

//   emailResults.push(eazyreachResult);
// }

// console.log("#3 Email Results:", emailResults);
