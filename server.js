const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

app.use(cors());
app.use(express.json());

// Routes
app.use("/api/program", require("./routes/programRoutes"));
app.use("/api/applicant", require("./routes/applicantRoutes"));
app.use("/api/admission", require("./routes/admissionRoutes"));
app.use("/api/master", require("./routes/masterRoutes"));
app.use("/api/dashboard", require("./routes/dashboardRoutes"));

const mongoUri = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/admissionDB";

mongoose.connect(mongoUri)
  .then(() => console.log("MongoDB Connected"))
  .catch(err => console.log(err));

const port = Number(process.env.PORT) || 5000;
app.listen(port, () => console.log(`Server running on port ${port}`));