const express = require("express");
const client = require("prom-client");

const app = express();

app.use(express.json());

// Collect default Prometheus metrics
client.collectDefaultMetrics();

// Health endpoint
app.get("/health", (req, res) => {
    res.status(200).json({
        status: "running"
    });
});

// Stock endpoint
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

// Prometheus metrics endpoint
app.get("/metrics", async (req, res) => {
    try {
        res.set("Content-Type", client.register.contentType);
        res.end(await client.register.metrics());
    } catch (error) {
        res.status(500).end(error.message);
    }
});

// Start server
if (require.main === module) {
    app.listen(3000, "0.0.0.0", () => {
        console.log("Inventory API running on port 3000");
    });
}

module.exports = app;