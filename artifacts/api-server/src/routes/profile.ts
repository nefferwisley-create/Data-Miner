import { Router } from "express";
import { getAuth } from "@clerk/express";
import { pool } from "../db";

const router = Router();

function requireAuth(req: any, res: any, next: any) {
  const { userId } = getAuth(req);
  if (!userId) {
    res.status(401).json({ error: "Não autorizado." });
    return;
  }
  req.userId = userId;
  next();
}

router.get("/profile", requireAuth, async (req: any, res) => {
  try {
    const { rows } = await pool.query(
      "SELECT nicho, estilo, formato FROM user_profiles WHERE clerk_user_id = $1",
      [req.userId]
    );
    res.json({ profile: rows.length > 0 ? rows[0] : null });
  } catch (err) {
    req.log.error({ err }, "Erro ao buscar perfil");
    res.status(500).json({ error: "Erro ao buscar perfil." });
  }
});

router.post("/profile", requireAuth, async (req: any, res) => {
  const { nicho, estilo, formato } = req.body as {
    nicho?: string;
    estilo?: string;
    formato?: string;
  };

  if (!nicho?.trim() || !estilo?.trim() || !formato?.trim()) {
    res.status(400).json({ error: "Campos obrigatórios: nicho, estilo, formato." });
    return;
  }

  try {
    await pool.query(
      `INSERT INTO user_profiles (clerk_user_id, nicho, estilo, formato)
       VALUES ($1, $2, $3, $4)
       ON CONFLICT (clerk_user_id) DO UPDATE
         SET nicho = $2, estilo = $3, formato = $4, updated_at = NOW()`,
      [req.userId, nicho.trim(), estilo.trim(), formato.trim()]
    );
    res.json({ success: true });
  } catch (err) {
    req.log.error({ err }, "Erro ao salvar perfil");
    res.status(500).json({ error: "Erro ao salvar perfil." });
  }
});

export { requireAuth };
export default router;
