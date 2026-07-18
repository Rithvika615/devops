const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

const USER_SERVICE = "http://localhost:5001";
const REG_SERVICE = "http://localhost:5003";

app.post("/register", async (req, res) => {
  try {
    const { name, email, eventId } = req.body;

    // 1. Create user
    const userRes = await axios.post(`${USER_SERVICE}/users`, {
      name,
      email
    });

    const user = userRes.data;

    // 2. Register event
    const regRes = await axios.post(`${REG_SERVICE}/register`, {
      userId: user.id,
      eventId
    });

    res.json({
      user,
      registration: regRes.data
    });

  } catch (err) {
    res.status(500).json({ error: err.message });
  }
});

app.listen(5000, () => {
  console.log("API Gateway running on 5000");
});

