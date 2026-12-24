
import { adminAuth } from "../lib/firebase-admin.js";

export default async function handler(req, res) {
  if (req.method !== "GET") {
    return res.status(405).json({ error: "Méthode non autorisée" });
  }

  const secret = process.env.ADMIN_CHECK_SECRET;

  if (!secret || req.headers["x-admin-check-secret"] !== secret) {
    return res.status(401).json({ error: "Non autorisé" });
  }

  try {
    await adminAuth.listUsers(1);

    return res.status(200).json({
      status: "ok",
      firebaseAdmin: "connected",
      message: "Firebase Authentication accessible"
    });
  } catch (error) {
    console.error("Firebase Admin check failed:", error);

    return res.status(500).json({
      status: "error",
      message: "La connexion à Firebase Admin a échoué"
    });
  }
}
