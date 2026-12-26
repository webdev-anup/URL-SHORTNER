require("dotenv").config();
const express = require("express");
const cors = require("cors");
const cookieParser = require("cookie-parser");
const { connectionToMongoDB } = require("./connect");
const { checkForAuthentication, restrictTo } = require("./middlewares/auth");
const URL = require("./models/url");

const urlRoute = require("./routes/url");
const userRoute = require("./routes/user");
const apiRoute = require("./routes/api");

const app = express();
const PORT = process.env.PORT || 8001;

connectionToMongoDB(process.env.MONGO_URL || "mongodb://localhost:27017/short-url").then(() => {
  console.log("Connected to MongoDB");
});

app.use(cors({ origin: "http://localhost:5173", credentials: true }));
app.use(cookieParser());
app.use(express.json());
app.use(express.urlencoded({ extended: false }));
app.use(checkForAuthentication);

app.use("/url", restrictTo(["NORMAL", "ADMIN"]), urlRoute);
app.use("/user", userRoute);
app.use("/api", apiRoute);

app.get("/:shortId", async (req, res) => {
  const shortId = req.params.shortId;
  const entry = await URL.findOneAndUpdate(
    { shortId },
    { $push: { visitHistory: { timestamp: Date.now() } } },
  );
  if (!entry) return res.status(404).json({ error: "Short URL not found" });
  res.redirect(entry.redirectURL);
});

app.listen(PORT, () => {
  console.log(`Server is listening on port ${PORT}`);
});