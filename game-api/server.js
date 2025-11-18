import express from "express";
import cors from "cors";
import bodyParser from "body-parser";
import admin from "firebase-admin";

const app = express();
app.use(cors());
app.use(bodyParser.json());

// Firebase Admin Setup
admin.initializeApp({
  credential: admin.credential.cert(JSON.parse(process.env.FIREBASE_KEY)),
});

const db = admin.firestore();

// The endpoint your C# game calls
app.post("/submit-score", async (req, res) => {
  const { uid, score } = req.body;

  if (!uid || score === undefined) {
    return res.status(400).json({ error: "uid and score required" });
  }

  await db.collection("users").doc(uid).set({ score }, { merge: true });

  res.json({ success: true });
});

// test
app.get("/", (req, res) => res.send("API Running"));

app.listen(3000, () => console.log("Server started"));
