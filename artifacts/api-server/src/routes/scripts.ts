import { Router } from "express";
import { getAuth } from "@clerk/express";
import { openai } from "@workspace/integrations-openai-ai-server";
import { pool } from "../db";

const router = Router();

async function fetchProfile(userId: string) {
  try {
    const { rows } = await pool.query(
      "SELECT nicho, estilo, formato FROM user_profiles WHERE clerk_user_id = $1",
      [userId]
    );
    return rows[0] ?? null;
  } catch {
    return null;
  }
}

function profileContext(profile: { nicho: string; estilo: string; formato: string } | null) {
  if (!profile) return "";
  return `\n\nPERFIL DO CRIADOR (use para personalizar TODA a linguagem, exemplos e tom):
- Nicho: ${profile.nicho}
- Estilo de conteúdo preferido: ${profile.estilo}
- Formato: ${profile.formato === "aparecer" ? "O criador aparece na câmera" : "Vídeo narrado (voz over, criador não aparece)"}`;
}

/* ─── POST /api/scripts/hooks ─────────────────────────────────────────────── */

router.post("/scripts/hooks", async (req, res) => {
  const { tema } = req.body as { tema?: string };
  if (!tema || typeof tema !== "string" || !tema.trim()) {
    res.status(400).json({ error: "O campo 'tema' é obrigatório." });
    return;
  }

  const { userId } = getAuth(req);
  const profile = userId ? await fetchProfile(userId) : null;

  const systemPrompt = `Você é um especialista em retenção de vídeos de redes sociais. Gere exatamente 3 opções de GANCHO de abertura (0–2s) para um vídeo sobre o tema fornecido.${profileContext(profile)}

Cada gancho deve ser de um tipo diferente:
1. CONTROVERSIA — afirme algo que vai contra o senso comum ou que causa discordância imediata
2. CURIOSIDADE — levante uma pergunta ou dado surpreendente que o cérebro nao consegue ignorar
3. PLOT TWIST — comece pelo final ou revele uma virada inesperada logo de cara

Regras obrigatórias:
- Cada gancho deve ter no máximo 2 linhas faladas (cabe em 2 segundos de vídeo)
- Tom direto, sem introdução, sem "oi" ou nome
- Linguagem de empreendedor, humor inteligente permitido
- Adapte os exemplos e referências ao nicho e estilo do criador se disponível
- Escreva APENAS o JSON, sem nenhum texto adicional, sem markdown, sem blocos de código

Responda EXATAMENTE neste formato JSON:
{"hooks":[{"tipo":"CONTROVERSIA","gancho":"[frase aqui]","por_que_funciona":"[1 linha explicando a psicologia por trás]"},{"tipo":"CURIOSIDADE","gancho":"[frase aqui]","por_que_funciona":"[1 linha explicando a psicologia por trás]"},{"tipo":"PLOT TWIST","gancho":"[frase aqui]","por_que_funciona":"[1 linha explicando a psicologia por trás]"}]}`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 800,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Tema: "${tema.trim()}"` },
      ],
    });

    const raw = completion.choices[0]?.message?.content ?? "";
    req.log.info({ finishReason: completion.choices[0]?.finish_reason }, "Hooks done");

    if (!raw) {
      res.status(500).json({ error: "IA não retornou ganchos. Tente novamente." });
      return;
    }

    let parsed: unknown;
    try {
      const jsonMatch = raw.match(/\{[\s\S]*\}/);
      parsed = JSON.parse(jsonMatch ? jsonMatch[0] : raw);
    } catch {
      req.log.error({ raw }, "Failed to parse hooks JSON");
      res.status(500).json({ error: "Erro ao interpretar resposta da IA." });
      return;
    }

    res.json(parsed);
  } catch (err) {
    req.log.error({ err }, "Erro ao gerar ganchos");
    res.status(500).json({ error: "Erro ao gerar ganchos. Tente novamente." });
  }
});

/* ─── POST /api/scripts/generate ──────────────────────────────────────────── */

router.post("/scripts/generate", async (req, res) => {
  const { tema, ganchoEscolhido } = req.body as {
    tema?: string;
    ganchoEscolhido?: string;
  };

  if (!tema || typeof tema !== "string" || !tema.trim()) {
    res.status(400).json({ error: "O campo 'tema' é obrigatório." });
    return;
  }

  const { userId } = getAuth(req);
  const profile = userId ? await fetchProfile(userId) : null;

  const ganchoInstrucao = ganchoEscolhido
    ? `O gancho de abertura JÁ FOI ESCOLHIDO: "${ganchoEscolhido.trim()}". USE-O EXATAMENTE, sem alterar.`
    : `Crie um gancho de abertura de 2 segundos impossível de ignorar usando controvérsia, curiosidade ou plot twist.`;

  const systemPrompt = `Você é um roteirista de elite especializado em vídeos virais de alto impacto para empreendedores. Você gera roteiros estruturados com script narrado E direção visual neon cyberpunk.${profileContext(profile)}

${ganchoInstrucao}

Diretrizes de conteúdo obrigatórias:
1. GANCHO (0-2s): Impossível de ignorar — já definido acima.
2. CONTEUDO EDUCATIVO: Ensine UMA técnica prática de marketing, audiovisual ou vendas. Adapte ao nicho do criador se disponível.
3. OFERTA DISCRETA: Produto/serviço como solução natural, sem anúncio óbvio.
4. TOM: Humor inteligente, linguagem de empreendedor, direto e com personalidade. Use o estilo de conteúdo preferido do criador se disponível.
5. CTA FINAL: Chamada para ação específica, urgente e fácil de executar.
6. FORMATO VISUAL: Adapte as instruções de câmera ao formato do criador (aparece na câmera vs narração).

Diretrizes de Visual Storytelling (para cada cena):
- CORTES: tipo (jump cut, match cut, hard cut, L-cut, J-cut)
- ELEMENTOS NEON: luzes, sobreposições, partículas, glitch, textos na tela
- CAMERA: movimento (estático, zoom in/out, pan, tracking, close-up, wide shot, handheld)

Responda EXATAMENTE neste formato JSON, sem nenhum texto adicional, sem markdown:
{
  "roteiro": "[roteiro completo em texto corrido, com indicações de tempo entre parênteses]",
  "cenas": [
    {
      "tempo": "0–2s",
      "fala": "[o que é falado/narrado neste bloco]",
      "corte": "[tipo de corte]",
      "neon": "[elementos visuais neon]",
      "camera": "[movimento e enquadramento]"
    }
  ]
}

O array cenas deve ter entre 5 e 8 entradas cobrindo todo o roteiro. Escreva em português do Brasil.`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 2500,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: `Tema: "${tema.trim()}"` },
      ],
    });

    req.log.info({ finishReason: completion.choices[0]?.finish_reason }, "Script done");

    const raw =
      completion.choices[0]?.message?.content ||
      (completion.choices[0]?.message as Record<string, unknown>)?.refusal as string ||
      "";

    if (!raw) {
      res.status(500).json({ error: "IA não retornou roteiro. Tente novamente." });
      return;
    }

    let parsed: { roteiro?: string; cenas?: unknown[] };
    try {
      const jsonMatch = raw.match(/\{[\s\S]*\}/);
      parsed = JSON.parse(jsonMatch ? jsonMatch[0] : raw);
    } catch {
      parsed = { roteiro: raw, cenas: [] };
    }

    res.json({ roteiro: parsed.roteiro ?? raw, cenas: parsed.cenas ?? [] });
  } catch (err) {
    req.log.error({ err }, "Erro ao gerar roteiro");
    res.status(500).json({ error: "Erro ao gerar roteiro. Tente novamente." });
  }
});

export default router;
