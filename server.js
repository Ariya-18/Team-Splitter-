const express = require("express");
const cors = require("cors");
require("./db");

const app = express();

app.use(cors());
app.use(express.json());

// test route
app.get("/", (req, res) => {
  res.send("API Running");
});

// import routes
const employeeRoutes = require("./routes/employeeRoutes");
app.use("/employees", employeeRoutes);

app.listen(5000, () => {
  console.log("Server running on port 5000");
});