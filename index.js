const express = require("express");
const cors = require("cors");
const dotenv = require("dotenv");
const connectDB = require("./config/connectDB");
const facultyRoutes = require("./routes/facultyRoutes");


dotenv.config();
const app = express();
const port = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: '*',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  credentials: true
}));
app.use(express.json());

// ✅ Connect Database
connectDB();

// Routes
app.use("/faculty", facultyRoutes);

app.get("/", (req, res) => {
  res.send("Edu Hub API Running...");
});

app.listen(port, () => console.log(`🚀 Server running on port ${port}`));
