import axios from "axios";

const PROSPEO_BASE_URL = "https://api.prospeo.io";

export const findDecisionMakers = async (companyDomains) => {
  try {
    const response = await axios.post(
      `${PROSPEO_BASE_URL}/search-person`,
      {
        page: 1,
        filters: {
          company: {
            websites: {
              include: companyDomains,
            },
          },

          person_seniority: {
            include: ["C-Suite", "Vice President"],
          },
        },
      },
      {
        headers: {
          "X-KEY": process.env.PROSPEO_API_KEY,
          "Content-Type": "application/json",
        },
      },
    );

    console.log("=== Checking Prospeo Rate Limits ===");
    console.log("in Min:", response.headers["x-minute-request-left"]);

    console.log("in Daily:", response.headers["x-daily-request-left"]);

    return response.data;
  } catch (error) {
    console.error("Prospeo Error:", error.response?.data || error.message);

    throw new Error("Failed to fetch decision makers");
  }
};

export const enrichPeople = async (personIds) => {
  try {
    const response = await axios.post(
      `${PROSPEO_BASE_URL}/bulk-enrich-person`,
      {
        only_verified_email: true,
        data: personIds.map((id, index) => ({
          identifier: String(index + 1),
          person_id: id,
        })),
      },
      {
        headers: {
          "X-KEY": process.env.PROSPEO_API_KEY,
          "Content-Type": "application/json",
        },
      },
    );

    return response.data;
  } catch (error) {
    console.error(
      "Prospeo Enrich Error:",
      error.response?.data || error.message,
    );
    (error.response?.status, error.response?.data);

    throw new Error("Failed to enrich people");
  }
};
