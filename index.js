const express = require("express");
const { MongoClient } = require("mongodb");

const app = express();

const MONGO_URL =
  process.env.MONGO_URL || "mongodb://127.0.0.1:27017";

const client = new MongoClient(MONGO_URL);

async function start() {
  try {
    await client.connect();
    console.log("MongoDB connecté");

    app.get("/", (req, res) => {
      res.send("API + MongoDB Docker");
    });

    app.get("/equipes", (req, res) => {
      res.json([
        { id: 1, nom: "Wydad" },
        { id: 2, nom: "Raja" }
      ]);
    });

    app.listen(3000, () => {
      console.log("Serveur lancé sur port 3000");
    });

  } catch (err) {
    console.error(err);
  }
}

start();