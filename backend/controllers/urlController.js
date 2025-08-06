const Url = require('../models/Url');
const shortid = require('shortid');
const BASE_URL = process.env.BASE_URL;

exports.createShortUrl = async (req, res) => {
  const { originalUrl } = req.body;
  const shortUrl = `${BASE_URL}/${shortid.generate()}`;

  const newUrl = new Url({ originalUrl, shortUrl });
  await newUrl.save();

  res.json(newUrl);
};

exports.redirectToOriginalUrl = async (req, res) => {
  const shortUrl = `${BASE_URL}/${req.params.code}`;
  const url = await Url.findOne({ shortUrl });

  if (url) return res.redirect(url.originalUrl);
  res.status(404).send('URL not found');
};
