import { GoogleGenAI } from "@google/genai";
import { env } from "../../env.ts";

const gemini = new GoogleGenAI({
  apiKey: env.GEMINI_API_KEY,
});

const model = "gemini-2.5-flash";

export async function transcribeAudio(audioAsBase64: string, mimeType: string) {
  const response = await gemini.models.generateContent({
    model,
    contents: [
      {
        text: "Transcreva o áudio para português do Brasil. Seja preciso e natural na transcrição. Mantenha a pontuação adequada e dividao texto em parágrafos quando for apropriado",
      },
      {
        inlineData: {
            mimeType,
            data: audioAsBase64,
          },
      }
    ],
  });

  if (!response.text) {
    throw new Error("Failed to transcribe audio");
  }

  return response.text;
}

export async function generateEmbeddings(text: string) {
  const response = await gemini.models.embedContent({
    model: 'text-embedding-004',
    contents: [{ text }],
    config: {
      taskType: 'RETRIEVAL-DOCUMENT',
    },
  });
  
  if (!response.embeddings?.[0].values) {
    throw new Error("Failed to generate embeddings");
  }

  return response.embeddings[0].values;
}

export async function generateAnswer(question: string, transcriptions: Array<string>) {
    const context = transcriptions.join("\n\n");

    const prompt = `
        Com base no texto fornecido abaixo como contexto, responda a pergunta de forma clara e precisa em português do Brasil:

        CONTEXTO: 
        ${context}

        PERGUNTA:
        ${question}

        INSTRUÇÃO:
        - Use apenas informações do contexto para responder a pergunta
        - Se a resposta não estiver no contexto, diga que não sabe
        - Seja objetivo e direto na resposta
        - Mantenha um tom educado e profissional
        - Cite trechos do contexto na resposta sempre que possível
        - Se for citar o contexto, utilize o termo "conteúdo da aula" para se referir ao contexto

    `;

    const response = await gemini.models.generateContent({
        model,
        contents: [
            { text: prompt },
        ],
    });

    if (!response.text) {
        throw new Error("Failed to generate answer");
    }

    return response.text;
    
}
