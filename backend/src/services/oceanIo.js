import axios from "axios";

const OCEAN_BASE_URL = "https://api.ocean.io/v3";

export const findLookalikeCompanies = async (domain) => {
  try {
    const response = await axios.post(
      `${OCEAN_BASE_URL}/search/companies`,
      {
        companiesFilters: {
          lookalikeDomains: [domain],
        },
        size: 6,
      },
      {
        headers: {
          "X-Api-Token": process.env.OCEAN_API_TOKEN,
          "Content-Type": "application/json",
        },
      },
    );

    return response.data;
  } catch (error) {
    console.error("Ocean.io Error:", error.response?.data || error.message);

    throw new Error("Failed to fetch lookalike companies");
  }
};
