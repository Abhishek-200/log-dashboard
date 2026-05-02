const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());

const logs = [
  { id: 1, ip: "192.168.1.1", status: "SUCCESS", time: "10:00 AM" },
  { id: 2, ip: "10.0.0.5", status: "FAILED LOGIN", time: "10:02 AM" },
  { id: 3, ip: "172.16.0.2", status: "ACCESS GRANTED", time: "10:05 AM" },
];

app.get("/logs", (req, res) => {
  res.json(logs);
});

app.listen(5000, () => {
  console.log("Server running on http://localhost:5000");
});