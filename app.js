const express = require("express");

const app = express();

app.set("view engine", "ejs");

app.use(express.urlencoded({ extended: true }));
app.use(express.json());

const apiRoutes = require("./routes/api/expenses");
const viewRoutes = require("./routes/views/pages");

app.use("/api/expenses", apiRoutes);
app.use("/", viewRoutes);

app.listen(3000, () => {
    console.log("Server started");
});