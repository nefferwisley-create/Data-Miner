import { Router } from "express";
import { openai } from "@workspace/integrations-openai-ai-server";

const router = Router();

router.post("/scripts/generate", async (req, res) => {
  const { tema } = req.body as { tema?: string };

  if (!tema || typeof tema !== "string" || !tema.trim()) {
    res.status(400).json({ error: "O campo 'tema' é obrigatório." });
    return;
  }

  const prompt = `Você é um roteirista especialista em vídeos virais para redes sociais.

Crie um roteiro curto e impactante sobre o tema: "${tema.trim()}"

O roteiro deve ter:
- Um GANCHO de 2 segundos logo no início (frase poderosa que prende a atenção imediatamente)
- Desenvolvimento do conteúdo (30-45 segundos)
- Chamada para ação no final

Formato obrigatório:
🎣 GANCHO (2s): [frase do gancho aqui]

📝 ROTEIRO COMPLETO:
[roteiro completo aqui com indicações de tempo]

🚀 CHAMADA PARA AÇÃO: [CTA aqui]

Escreva em português do Brasil. Seja direto, envolvente e criativo.`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 1024,
      messages: [{ role: "user", content: prompt }],
    });

    const roteiro = completion.choices[0]?.message?.content ?? "";
    res.json({ roteiro });
  } catch (err) {
    req.log.error({ err }, "Erro ao gerar roteiro");
    res.status(500).json({ error: "Erro ao gerar roteiro. Tente novamente." });
  }
});

export default router;
