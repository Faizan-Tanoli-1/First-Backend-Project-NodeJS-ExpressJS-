const express = require("express");
const productRoutes = require("./routes/productRoutes");

const app = express();

// Middleware
app.use(express.json());

// Routes
app.use("/products", productRoutes);

// Start Server
app.listen(3000, () => {
  console.log("Server is running on port 3000");
});
