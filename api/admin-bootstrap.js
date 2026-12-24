
import { randomBytes } from "node:crypto";
import { adminAuth } from "../lib/firebase-admin.js";

const ADMIN_EMAIL = "manana.alfieri013@gmail.com";

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({
      error: "Méthode non autorisée"
    });
  }

  const secret = process.env.ADMIN_BOOTSTRAP_SECRET;

  if (!secret || req.headers["x-admin-bootstrap-secret"] !== secret) {
    return res.status(401).json({
      error: "Non autorisé"
    });
  }

  try {
    const existingUsers = await adminAuth.listUsers(1);

    if (existingUsers.users.length > 0) {
      return res.status(409).json({
        error: "L'initialisation a déjà été effectuée."
      });
    }

    const temporaryPassword = randomBytes(32).toString("base64url");

    const user = await adminAuth.createUser({
      email: ADMIN_EMAIL,
      password: temporaryPassword,
      emailVerified: false
    });

    await adminAuth.setCustomUserClaims(user.uid, {
      admin: true
    });

    const resetLink = await adminAuth.generatePasswordResetLink(
      ADMIN_EMAIL
    );

    return res.status(200).json({
      status: "ok",
      message: "Compte administrateur créé.",
      email: ADMIN_EMAIL,
      passwordSetupLink: resetLink
    });

  } catch (error) {
    console.error("Admin bootstrap failed:", error);

    return res.status(500).json({
      error: "La création du compte administrateur a échoué."
    });
  }
}
