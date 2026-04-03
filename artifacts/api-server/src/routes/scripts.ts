import { Router } from "express";
import { openai } from "@workspace/integrations-openai-ai-server";

const router = Router();

router.post("/scripts/generate", async (req, res) => {
  const { tema } = req.body as { tema?: string };

  if (!tema || typeof tema !== "string" || !tema.trim()) {
    res.status(400).json({ error: "O campo 'tema' é obrigatório." });
    return;
  }

  const systemPrompt = `Você é um roteirista de elite especializado em vídeos virais de alto impacto para empreendedores. Seus roteiros geram retenção máxima, ensinam algo valioso e convertem seguidores em clientes.

Siga RIGOROSAMENTE estas diretrizes de retenção e conversão:

1. GANCHO DE OURO (0-3s): O início deve ser IMPOSSIVEL de ignorar. Use uma das três estratégias: curiosidade genuína que o cérebro não consegue deixar passar, contra-intuição (afirme algo que vai contra o senso comum) ou um plot twist imediato. Nunca comece com apresentação ou introdução comum. Capture a atenção em menos de 3 segundos.

2. CONTEUDO EDUCATIVO (meio do roteiro): Ensine UMA técnica prática e aplicável de marketing, audiovisual ou vendas relacionada ao tema. A pessoa deve sentir que aprendeu algo valioso só de assistir ao vídeo.

3. OFERTA DISCRETA E SEDUTORA: NAO faça um anúncio óbvio. Insira o produto ou serviço como a solução natural e inevitável para o problema ensinado. A transição deve ser sutil e o produto deve aparecer como consequência lógica do conteúdo.

4. TOM E ESTILO: Use humor inteligente e linguagem que conecta com empreendedores — direto, sem rodeios, com personalidade. Evite termos genéricos e frases motivacionais vazias.

5. FECHAMENTO COM CTA: Termine com uma Chamada para Ação clara e irresistível que leve o seguidor a dar o próximo passo e se tornar cliente. O CTA deve ser específico, urgente e fácil de executar.

Formato de resposta obrigatório:

GANCHO (0-3s): [frase de abertura aqui]

CONTEUDO EDUCATIVO: [técnica prática ensinada aqui]

OFERTA NATURAL: [como o produto/serviço aparece como solução]

ROTEIRO COMPLETO:
[roteiro integrado com indicações de tempo, unindo os três elementos acima de forma fluida]

CTA FINAL: [chamada para ação aqui]

Escreva em português do Brasil. Seja ousado, específico e crie algo que as pessoas vão querer assistir até o final.`;

  const userPrompt = `Crie um roteiro completo sobre o tema: "${tema.trim()}"`;

  try {
    const completion = await openai.chat.completions.create({
      model: "gpt-5.2",
      max_completion_tokens: 2048,
      messages: [
        { role: "system", content: systemPrompt },
        { role: "user", content: userPrompt },
      ],
    });

    req.log.info({ finishReason: completion.choices[0]?.finish_reason }, "OpenAI completion done");

    const choice = completion.choices[0];
    const roteiro =
      choice?.message?.content ||
      (choice?.message as Record<string, unknown>)?.refusal as string ||
      "";

    if (!roteiro) {
      req.log.warn({ choice }, "Empty roteiro from OpenAI");
    }

    res.json({ roteiro });
  } catch (err) {
    req.log.error({ err }, "Erro ao gerar roteiro");
    res.status(500).json({ error: "Erro ao gerar roteiro. Tente novamente." });
  }
});

export default router;
