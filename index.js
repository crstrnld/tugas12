const express = require("express");
const axios = require("axios");

const app = express();
app.use(express.json());

const API_KEY = "8fd6426ab6ca6179b29a618fe6bae7b7";

app.post("/weather", async (req, res) => {
  try {
    const { city } = req.body;

    // ===== DATA VALIDATION =====
    if (!city) {
      return res.status(400).json({
        success: false,
        message: "City is required"
      });
    }

    if (typeof city !== "string") {
      return res.status(400).json({
        success: false,
        message: "City must be a string"
      });
    }

    // ===== REQUEST TO OPENWEATHER API =====
    const response = await axios.get(
      "https://api.openweathermap.org/data/2.5/weather",
      {
        params: {
          q: city,
          appid: API_KEY,
          units: "metric"
        }
      }
    );

    // ===== SUCCESS RESPONSE =====
    return res.status(200).json({
      success: true,
      data: {
        city: response.data.name,
        temperature: response.data.main.temp,
        humidity: response.data.main.humidity,
        weather: response.data.weather[0].description
      }
    });

  } catch (error) {
    // ===== ERROR HANDLING =====
    if (error.response) {
      return res.status(error.response.status).json({
        success: false,
        message: error.response.data.message
      });
    }

    return res.status(500).json({
      success: false,
      message: "Internal server error"
    });
  }
});

app.listen(3000, () => {
  console.log("Server running on port 3000");
});
