const express = require("express");
const shortid = require("shortid");
const Url = require("../models/Url");

const router = express.Router();

router.post("/shorten", async (req, res) => {

try {

const { originalUrl } = req.body;

const shortId = shortid.generate();

const newUrl = new Url({
originalUrl,
shortId
});

await newUrl.save();

res.json({
shortUrl: `http://localhost:5000/${shortId}`
});

} catch (error) {
res.status(500).json({ error: "Server error" });
}

});

router.get("/:shortId", async (req, res) => {

try {

const url = await Url.findOne({ shortId: req.params.shortId });

if (!url) {
return res.status(404).send("Link not found");
}

url.clicks++;
await url.save();

res.redirect(url.originalUrl);

} catch (error) {
res.status(500).send("Server error");
}

});

module.exports = router;