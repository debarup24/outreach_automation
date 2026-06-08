import { runOutreach } from "../outreachEngine.js";

export const startOutreach = async (req, res) => {
  try {
    const result = await runOutreach(req.body.domain);

    res.status(200).json(result);
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};
