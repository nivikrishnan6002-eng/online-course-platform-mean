require("dotenv").config();
const path = require("path");
const express = require("express");
const app = require("./api/app");

const PORT = process.env.PORT || 5000;
const browserPath = path.join(__dirname, "frontend", "online-course-platform", "dist", "online-course-platform", "browser");

if (process.env.NODE_ENV !== "production") {
  app.use(express.static(browserPath));
  app.get("*", (req, res, next) => {
    if (req.path.startsWith("/api/")) return next();
    res.sendFile(path.join(browserPath, "index.html"), (err) => {
      if (err) res.status(404).send("Angular build not found. Run npm run build first.");
    });
  });
}

app.listen(PORT, () => console.log(`Online Course Platform running on http://localhost:${PORT}`));