require("dotenv").config();

const express = require("express");
const cors = require("cors");

const app = express();
app.use(express.json());
const authRoutes=require("./routes/authRoutes");
const storeRoutes=require("./routes/storeRoutes");
const verifyToken = require("./middleware/authMiddleware");
const ratingRoutes=require("./routes/ratingRoutes");
const adminRoutes = require("./routes/adminRoutes");
const ownerRoutes = require("./routes/ownerRoutes");
app.use(cors({
    origin: "http://localhost:3000",
    methods: ["GET", "POST", "PUT", "DELETE"],
    allowedHeaders: ["Content-Type", "Authorization"]
}));

app.use(express.json());

app.use("/api/owner", ownerRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/ratings",ratingRoutes);
app.use("/api/stores",storeRoutes);
app.use("/api/auth",authRoutes);
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Store Rating API Running");
});

app.listen(process.env.PORT, () => {
  console.log(`Server running on port ${process.env.PORT}`);
});