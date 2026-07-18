const express = require("express");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

let users = [];
let id = 1;

app.post("/users", (req, res) => {
  const user = {
    id: id++,
    name: req.body.name,
    email: req.body.email
  };

  users.push(user);
  res.json(user);
});

app.listen(5001, () => console.log("User Service running on 5001"));


