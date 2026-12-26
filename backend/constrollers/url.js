const shortid = require("shortid");
const URL = require("../models/url");

async function handleGenerateNewShortURL(req, res) {
  let { url } = req.body;
  if (!url) return res.status(400).json({ error: "URL is required" });

  url = url.trim();
  if (!/^https?:\/\//i.test(url)) url = "https://" + url;

  const shortID = shortid();
  await URL.create({
    shortId: shortID,
    redirectURL: url,
    visitHistory: [],
    createdBy: req.user._id,
  });
  return res.status(201).json({ id: shortID });
}

async function handleGetAnalytics(req, res) {
  const result = await URL.findOne({ shortId: req.params.shortId });
  if (!result) return res.status(404).json({ error: "Not found" });
  return res.json({
    totalClick: result.visitHistory.length,
    analytics: result.visitHistory,
  });
}

async function handleGetMyURLs(req, res) {
  const urls = await URL.find({ createdBy: req.user._id }).sort({
    createdAt: -1,
  });
  return res.json({ urls });
}

async function handleGetAllURLs(req, res) {
  const urls = await URL.find({})
    .populate("createdBy", "name email")
    .sort({ createdAt: -1 });
  return res.json({ urls });
}

module.exports = {
  handleGenerateNewShortURL,
  handleGetAnalytics,
  handleGetMyURLs,
  handleGetAllURLs,
};
