const express = require("express");

const app = express();

const PORT = process.env.PORT || 3000;

app.get("/", (req, res) => {
    res.send("Welcome to my Jenkins CI/CD Internship Project!");
});

app.get("/health", (req, res) => {
    res.json({
        status: "Healthy",
        message: "Application is running successfully"
    });
});

app.listen(PORT, "0.0.0.0", () => {
    console.log(`Application running on port ${PORT}`);
});