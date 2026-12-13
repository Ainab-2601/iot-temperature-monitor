
const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());
app.use(express.json());

app.use(express.static("public"));

let sensorData = {
  temperature: null,
  humidity: null,
  lastUpdated: null
};

// Receive readings from ESP32
app.post("/update", (req, res) => {
  const { temperature, humidity } = req.body;

  if (
    typeof temperature !== "number" ||
    typeof humidity !== "number" ||
    !Number.isFinite(temperature) ||
    !Number.isFinite(humidity)
  ) {
    return res.status(400).json({ error: "Invalid sensor data" });
  }

  sensorData = {
    temperature,
    humidity,
    lastUpdated: new Date().toISOString()
  };

  console.log("Sensor data:", sensorData);

  res.json({ success: true });
});

// Send readings to website
app.get("/data", (req, res) => {
  res.json(sensorData);
});

// Health check
app.get("/", (req, res) => {
  res.send("IoT Temperature Monitoring Server is running!");
});

const PORT = process.env.PORT || 3000;

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});
