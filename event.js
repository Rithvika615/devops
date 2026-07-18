const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let registrations = [];

app.post("/register", (req, res) => {
  const registration = {
    userId: req.body.userId,
    eventId: req.body.eventId,
    status: "Registered"
  };

  registrations.push(registration);

  res.json(registration);
});

app.listen(5003, () => {
  console.log("Registration Service running on 5003");
});