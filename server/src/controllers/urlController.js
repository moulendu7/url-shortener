const urlService = require("../services/urlServices");

const shortenUrl = async (req, res) => {
  try {
    const { originalUrl } = req.body;

    if (!originalUrl) {
      return res.status(400).json({
        success: false,
        message: "Original URL is required",
      });
    }

    const result = await urlService.createShortUrl(originalUrl);

    res.status(201).json({
      success: true,
      data: {
        shortCode: result.shortCode,
        shortUrl: `${process.env.BASE_URL}/${result.shortCode}`,
        originalUrl: result.originalUrl,
      },
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: error.message,
    });
  }
};

const redirectUrl = async (req, res) => {
  try {
    const { shortCode } = req.params;

    const originalUrl = await urlService.getOriginalUrl(shortCode);

    return res.redirect(originalUrl);
  } catch (error) {
    res.status(404).json({
      success: false,
      message: error.message,
    });
  }
};

module.exports = {
  shortenUrl,
  redirectUrl,
};