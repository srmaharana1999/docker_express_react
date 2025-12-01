import express from "express";
import cors from "cors";

const app = express();
const PORT = 4000;

app.use(express.json());
app.use(
  cors({
    origin: [
      "http://localhost:5173",
      "http://localhost:5174",
      "http://localhost:3000",
      //add production URL
    ],
    credentials: true,
  })
);

app.get("/api/message", (req, res) => {
  res.json({ message: "hello From Docker-Express-Server." });
});

app.listen(PORT, "0.0.0.0", () =>
  console.log(`Server listening on http://localhost:${4000}`)
);
