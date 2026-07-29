import { NextResponse } from "next/server";

type ChatMessage = {
  role: "user" | "assistant";
  content: string;
};

const profileContext = `
Hernan Debenedetto es Desarrollador SSR Backend y Analista de Sistemas en Bahia Blanca, Argentina.
Experiencia: EY, Desarrollador de Java y Web desde julio 2021. Trabaja con Java, Spring Boot, seguridad aplicativa, resolucion de vulnerabilidades de codigo/dependencias/cabeceras, refactorizacion de aplicaciones web, backend, frontend y migracion de datos batch. Tiene capacitacion en hacking etico.
Experiencia formativa: MindHub LA, bootcamp Full Stack Java de 800 horas con metodologia learn by doing y trabajo agil. Proyectos: Soccer League Website, mobile app relacionada, Open Government Website y batalla naval. Tecnologias: HTML, CSS, JavaScript y Java.
Formacion: Tecnicatura Superior en Analisis de Sistemas en Instituto Superior Juan XXIII. Certificaciones: Bootcamp Desarrollador Web Full Stack Java y Fundamentos de Java Spring Boot.
Rasgos profesionales: empatico, honesto, colaborativo, orientado a calidad, aprendizaje continuo y comunicacion efectiva.
Restricciones: responder solo sobre la carrera, habilidades, experiencia, formacion y forma de trabajo de Hernan. No inventar proyectos, clientes, testimonios, metricas ni disponibilidad laboral. Si falta informacion, decirlo claramente y sugerir contactar por email o LinkedIn.
`;

const quickFacts = [
  "Hernan es Desarrollador SSR Backend y Analista de Sistemas de Bahia Blanca, Argentina.",
  "Su foco principal es Java, Spring Boot, desarrollo web y seguridad aplicativa.",
  "En EY trabaja resolviendo vulnerabilidades y participando en refactorizacion de aplicaciones web.",
  "Tambien tiene practica full stack con JavaScript, HTML, CSS, backend, frontend y migracion de datos.",
  "Su formacion incluye Analisis de Sistemas, un bootcamp Full Stack Java de 800 horas y fundamentos de Java Spring Boot.",
];

function localAnswer(question: string) {
  const normalized = question.toLowerCase();

  if (normalized.includes("ey") || normalized.includes("experiencia")) {
    return "Hernan trabaja en EY como desarrollador Java y web. Su experiencia se centra en resolver vulnerabilidades de codigo, dependencias y cabeceras, y en participar en refactorizacion de aplicaciones web con backend, frontend y migracion de datos batch.";
  }

  if (normalized.includes("stack") || normalized.includes("tecnologia") || normalized.includes("java")) {
    return "Su stack principal combina Java, Spring Boot, JavaScript, desarrollo backend, desarrollo frontend, AWS, Git, SVN y Bootstrap. Su posicionamiento mas fuerte es backend seguro con criterio full stack.";
  }

  if (normalized.includes("formacion") || normalized.includes("estudio") || normalized.includes("educacion")) {
    return "Hernan estudia Analisis de Sistemas en el Instituto Superior Juan XXIII. Tambien completo un bootcamp Full Stack Java en MindHub LA y cuenta con formacion en fundamentos de Java Spring Boot.";
  }

  if (normalized.includes("portfolio") || normalized.includes("proyecto")) {
    return "El portfolio esta preparado como espacio futuro. La informacion confirmada incluye proyectos formativos de MindHub como Soccer League Website, una app mobile relacionada, Open Government Website y batalla naval. No hay otros proyectos publicados confirmados en este sitio.";
  }

  return `Puedo responder sobre la carrera de Hernan con esta base: ${quickFacts.join(" ")} Si necesitas algo mas especifico, conviene preguntarle por email o LinkedIn.`;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json()) as { messages?: ChatMessage[] };
    const messages = Array.isArray(body.messages) ? body.messages.slice(-6) : [];
    const lastUserMessage = [...messages].reverse().find((message) => message.role === "user")?.content ?? "";

    if (!lastUserMessage.trim()) {
      return NextResponse.json({ answer: "Haceme una pregunta sobre la carrera, experiencia o habilidades de Hernan." });
    }

    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return NextResponse.json({ answer: localAnswer(lastUserMessage), source: "local" });
    }

    const response = await fetch("https://api.openai.com/v1/chat/completions", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Authorization: `Bearer ${apiKey}`,
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL ?? "gpt-4o-mini",
        temperature: 0.25,
        max_tokens: 180,
        messages: [
          {
            role: "system",
            content: `Sos el gemelo digital profesional de Hernan. Responde en espanol, breve, claro y sin inventar. Contexto:\n${profileContext}`,
          },
          ...messages,
        ],
      }),
    });

    if (!response.ok) {
      return NextResponse.json({ answer: localAnswer(lastUserMessage), source: "local" });
    }

    const data = (await response.json()) as { choices?: Array<{ message?: { content?: string } }> };
    const answer = data.choices?.[0]?.message?.content?.trim();

    return NextResponse.json({ answer: answer || localAnswer(lastUserMessage), source: answer ? "ai" : "local" });
  } catch {
    return NextResponse.json(
      { answer: "No pude procesar la pregunta en este momento. Proba de nuevo con una pregunta mas corta sobre la carrera de Hernan." },
      { status: 200 },
    );
  }
}
