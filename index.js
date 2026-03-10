import express from "express";
import axios from "axios";
import "dotenv/config";

const app = express();
const PORT = 3000;

app.get("/weather", async (req, res) => {
    const city = req.prompt.city;
    const API_KEY = process.env.API_KEY;
    const url = `https://api.openweathermap.org/data/2.5/weather?q=${city}&appid=${API_KEY}&units=metric`;

    try {
        const response = await axios.get(url);
        res.json({
          city: response.data.name,
          temp: response.data.main.temp,
          description: response.data.weather[0].description,
        });
    } catch (error) {
        console.log("error" + error);
    }
});

app.listen(PORT, () => {
  console.log(`Example app listening on port ${PORT}`);
});