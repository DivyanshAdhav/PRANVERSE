// const express = require('express');

// const app = express()

// // const path = require("path");

// // // Serve static images
// // app.use("/Images", express.static(path.join(__dirname, "Images")));

// // app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// require("dotenv").config();

// const path = require("path");
// app.use("/uploads", express.static(path.join(__dirname, "uploads")));

// app.use(express.json())

// app.use('/', express.static('Images'));

// const mongoose = require("mongoose")

// mongoose.connect("mongodb://localhost:27017/batch9")
//  .then(() => console.log("Database connected"))
//  .catch((err) => console.log(err))

//  app.use('/',express.static('Images'))

// app.get('/', (req, res) => {
//     res.send('localhost 8000')
// })

// const cors = require('cors')
// app.use(cors())

// const route = require('./route')
// app.use('/',route)

// const contactroute = require('./contactroute')
// app.use('/',contactroute)

// // const authRoutes = require('./authroute');
// // app.use('/',authRoutes);

// const courseroute = require("./courseroute");
// app.use("/", courseroute);

// const testimonialRoutes = require("./testimonialroute");
// app.use("/", testimonialRoutes);

// const faqRoutes = require("./faqroute");
// app.use("/", faqRoutes);

// const productRoutes = require("./productroute");
// app.use("/", productRoutes);

// const serviceRoutes = require("./serviceRoute");
// app.use("/", serviceRoutes);

// // const session = require("express-session");
// // const passport = require("./passport");

// const paymentRoutes = require("./paymentRoutes");
// app.use("/", paymentRoutes);

// const orderRoutes = require("./orderroutes");
// app.use("/api", orderRoutes);

// // app.use(session({
// //   secret: process.env.SESSION_SECRET || "secret",
// //   resave: false,
// //   saveUninitialized: true
// // }));

// // app.use(passport.initialize());
// // app.use(passport.session());

// app.listen(8000, () => {
//     console.log("running on localhost 8000");
// })


// ----------------- IMPORTS -----------------
const express = require("express");
const path = require("path");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();

// ----------------- MIDDLEWARE -----------------
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(cors());

// ----------------- STATIC FILES -----------------
app.use("/uploads", express.static(path.join(__dirname, "uploads")));
app.use("/Images", express.static(path.join(__dirname, "Images")));

// ----------------- DATABASE -----------------
const DB_URL = process.env.MONGO_URI || "mongodb://localhost:27017/batch9";
mongoose
  .connect(DB_URL, { useNewUrlParser: true, useUnifiedTopology: true })
  .then(() => console.log("✅ Database connected"))
  .catch((err) => console.error("❌ DB Error:", err));

// ----------------- API ROUTES -----------------
const route = require("./route");
const contactRoute = require("./contactroute");
const courseRoute = require("./courseroute");
// const testimonialRoute = require("./testimonialroute");
// const faqRoute = require("./faqroute");
const productRoute = require("./productroute");
const serviceRoute = require("./serviceRoute");
const paymentRoute = require("./paymentRoutes");
const orderRoute = require("./orderroutes");

// Mount all API routes under /api
app.use("/api", route);
app.use("/api", contactRoute);
app.use("/api", courseRoute);
// app.use("/api", testimonialRoute);
// app.use("/api", faqRoute);
app.use("/api", productRoute);
app.use("/api", serviceRoute);
app.use("/api", paymentRoute);
app.use("/api", orderRoute);

// ----------------- FRONTEND BUILDS -----------------
const pranversePath = path.join(__dirname, "public", "Pranverse");
// const dashboardPath = path.join(__dirname, "public", "Dashboard");

// Serve static assets
app.use("/", express.static(pranversePath));
// app.use("/dashboard", express.static(dashboardPath));

// Fallback for React Router
// app.get("/dashboard/*", (req, res) => {
//   res.sendFile(path.join(dashboardPath, "index.html"));
// });

app.get("*", (req, res) => {
  res.sendFile(path.join(pranversePath, "index.html"));
});

// ----------------- START SERVER -----------------
const PORT = process.env.PORT || 8000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at http://localhost:${PORT}`);
});
