const URL = require("../models/urlModel");

const createShortUrl = async (data) => {
  return await URL.create(data);
};

const findByShortCode = async (shortCode) => {
  return await URL.findOne({ shortCode });
};

module.exports = {
  createShortUrl,
  findByShortCode,
};