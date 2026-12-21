import express from "express";
import authRouter from "./routes/auth.js";
import locationRouter from "./routes/locations.js";
import mapRouter from "./routes/maps.js";
import regionRouter from "./routes/regions.js";

const app = express();
app.use(express.json());
app.use("/auth", authRouter);
app.use("/regions", regionRouter);
app.use("/locations", locationRouter);
app.use("/maps", mapRouter);

app.get("/health", (req, res) => {
  res.json({
    status: "OK",
  });
});

app.listen(process.env.PORT, () => {
  console.log("Server is running");
});
