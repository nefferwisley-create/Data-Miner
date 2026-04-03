import { Router } from "express";
import { openai } from "@workspace/integrations-openai-ai-server";

const router = Router();

/* ─── POST /api/scripts/hooks ─────────────────────────────────────────────── */

router.post("/scripts/hooks", async (req, res) => {
  const { tema } = req.body as { tema?: string };

  if (!tema || typeof tema !== "string" || !tema.trim()) {
    res.status(400).json({ error: "O campo 'tema' é obrigatório." });
    return;
  }

  const systemPrompt = `Você é um especialista em retenção de vídeos de redes sociais. Gere exatamente 3 opções de GANCHO de abertura (0–2s) para um vídeo sobre o tema fornecido.

Cada gancho deve ser de um tipo diferente:
1. CONTROVERSIA — afirme algo que vai contra o senso comum ou que causa discordância imediata
2. CURIOSIDADE — levante uma pergunta ou dado surpreendente que o cérebro nao consegue ignorar
3. PLOT TWIST — comece pelo final ou revele uma virada inesperada logo de cara

Regras obrigatórias:
- Cada gancho deve ter no máximo 2 linhas faladas (cabe em 2 segundos de vídeo)
- Tom direto, sem introdução, sem "oi" ou nome
- Linguagem de empreendedor, humor inteligente permitido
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
      req.log.warn({ choice: completion.choices[0] }, "Empty hooks response");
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

  const ganchoInstrucao = ganchoEscolhido
    ? `O gancho de abertura JÁ FOI ESCOLHIDO pelo usuário: "${ganchoEscolhido.trim()}". USE-O EXATAMENTE como o início do roteiro, sem alterar.`
    : `Crie um gancho de abertura de 2 segundos impossível de ignorar usando controvérsia, curiosidade ou plot twist.`;

  const systemPrompt = `Você é um roteirista de elite especializado em vídeos virais de alto impacto para empreendedores. Você gera roteiros estruturados com script narrado E direção visual neon cyberpunk.

${ganchoInstrucao}

Diretrizes de conteúdo obrigatórias:
1. GANCHO (0-2s): Impossível de ignorar — já definido acima.
2. CONTEUDO EDUCATIVO: Ensine UMA técnica prática de marketing, audiovisual ou vendas.
3. OFERTA DISCRETA: Produto/serviço como solução natural, sem anúncio óbvio.
4. TOM: Humor inteligente, linguagem de empreendedor, direto e com personalidade.
5. CTA FINAL: Chamada para ação específica, urgente e fácil de executar.

Diretrizes de Visual Storytelling (para cada cena/bloco de tempo):
- CORTES: tipo de corte (jump cut, match cut, hard cut, L-cut, J-cut)
- ELEMENTOS NEON: luzes, sobreposições, partículas, glitch, textos na tela
- CAMERA: movimento (estático, zoom in/out, pan, tracking, close-up, wide shot, handheld)

Responda EXATAMENTE neste formato JSON, sem nenhum texto adicional, sem markdown:
{
  "roteiro": "[roteiro completo em texto corrido, com indicações de tempo entre parênteses, incluindo gancho + conteúdo + oferta + CTA]",
  "cenas": [
    {
      "tempo": "0–2s",
      "fala": "[exatamente o que é falado/narrado neste bloco]",
      "corte": "[tipo de corte para entrar nesta cena]",
      "neon": "[elementos visuais neon e sobreposições]",
      "camera": "[movimento e enquadramento de câmera]"
    }
  ]
}

O array cenas deve ter entre 5 e 8 entradas cobrindo todo o roteiro do início ao fim.
Escreva em português do Brasil. Seja ousado e específico.`;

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
      req.log.warn({ choice: completion.choices[0] }, "Empty script response");
      res.status(500).json({ error: "IA não retornou roteiro. Tente novamente." });
      return;
    }

    let parsed: { roteiro?: string; cenas?: unknown[] };
    try {
      const jsonMatch = raw.match(/\{[\s\S]*\}/);
      parsed = JSON.parse(jsonMatch ? jsonMatch[0] : raw);
    } catch {
      req.log.warn({ raw }, "Script response not JSON, returning as plain text");
      parsed = { roteiro: raw, cenas: [] };
    }

    res.json({ roteiro: parsed.roteiro ?? raw, cenas: parsed.cenas ?? [] });
  } catch (err) {
    req.log.error({ err }, "Erro ao gerar roteiro");
    res.status(500).json({ error: "Erro ao gerar roteiro. Tente novamente." });
  }
});

export default router;
