const express = require("express");

const app = express();

app.use(express.json());

// Q1(a): Health endpoint
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "running"
    });
});

// Q1(b): Stock endpoint
app.post("/stock", (req, res) => {
    const { quantity, sold } = req.body || {};

    if (
        !Number.isInteger(quantity) ||
        !Number.isInteger(sold) ||
        quantity < 0 ||
        sold < 0 ||
        sold > quantity
    ) {
        return res.status(400).json({
            error: "Invalid stock input"
        });
    }

    res.status(200).json({
        remaining: quantity - sold
    });
});

if (require.main === module) {
    app.listen(3000, "0.0.0.0", () => {
        console.log("Inventory API running on port 3000");
    });
}

module.exports = app;