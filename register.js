const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let registrations = [];
let id = 1;

app.post("/register", (req, res) => {
  const reg = {
    id: id++,
    userId: req.body.userId,
    eventId: req.body.eventId,
    status: "CONFIRMED"
  };

  registrations.push(reg);
  res.json(reg);
});

app.listen(5003, () => console.log("Registration Service running on 5003"));
