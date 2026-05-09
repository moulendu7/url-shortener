const urlRepository = require("../repositories/urlRepository");
const generateShortCode = require("../utils/generateShortCode");

const createShortUrl = async (originalUrl) => {
  const shortCode = generateShortCode();

  const savedUrl = await urlRepository.createShortUrl({
    originalUrl,
    shortCode,
  });

  return savedUrl;
};

const getOriginalUrl = async (shortCode) => {
  const url = await urlRepository.findByShortCode(shortCode);

  if (!url) {
    throw new Error("Short URL not found");
  }

  return url.originalUrl;
};

module.exports = {
  createShortUrl,
  getOriginalUrl,
};