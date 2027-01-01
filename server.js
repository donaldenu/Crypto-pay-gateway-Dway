const express = require("express");
const { findPackageJSON } = require("module");
const path = require("path");

const app = express();
const PORT = process.env.PORT || 3000;

app.use(express.json());

// Serve the DWAY frontend
app.use(express.static(__dirname));

// Backend health check
app.get("/api/health", (req, res) => {
  res.json({
      status: "online",
          project: "DWAY Crypto Payment Gateway"
            });
            });

            app.listen(PORT, "0.0.0.0", () => {
              console.log(`DWAY server running on port ${PORT}`);
              });
              // Create payment request
              app.post("/api/payments", (req, res) => {
                  const { amount, cryptocurrency, network } = req.body;

                      if (!amount || Number(amount) <= 0) {
                              return res.status(400).json({
                                          error: "Enter a valid payment amount"
                                                  });
                                                      }

                                                          if (!["USDT", "BTC"].includes(cryptocurrency)) {
                                                                  return res.status(400).json({
                                                                              error: "Unsupported cryptocurrency"
                                                                                      });
                                                                                          }

                                                                                              const payment = {
                                                                                                      reference: "DWAY-" + Date.now(),
                                                                                                              amount: Number(amount),
                                                                                                                      cryptocurrency,
                                                                                                                              network,
                                                                                                                                      status: "pending",
                                                                                                                                              createdAt: new Date().toISOString()
                                                                                                                                                  };

                                                                                                                                                      res.status(201).json(payment);
                                                                                                                                                      });
                                                                                                                                                
