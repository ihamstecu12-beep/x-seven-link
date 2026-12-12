
const express = require("express");

const app = express();
app.use(express.json());
app.use(express.static("public"));

app.post("/api/analyze", async (req, res) => {
  try {
    const url = new URL(req.body.url);

    if (!["http:", "https:"].includes(url.protocol)) {
      throw new Error("URL tidak valid");
    }

    const response = await fetch(url, {
      method: "GET",
      redirect: "manual",
      signal: AbortSignal.timeout(8000)
    });

    const location = response.headers.get("location");

    res.json({
      success: true,
      status: response.status,
      redirect: location
        ? new URL(location, url).href
        : null,
      message: location
        ? "Redirect ditemukan"
        : "Redirect langsung tidak ditemukan"
    });
  } catch (error) {
    res.status(400).json({
      success: false,
      message: error.message
    });
  }
});

app.listen(process.env.PORT || 3000, "0.0.0.0");
