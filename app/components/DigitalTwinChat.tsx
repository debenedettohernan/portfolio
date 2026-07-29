"use client";

import { FormEvent, useState } from "react";

type Message = {
  role: "user" | "assistant";
  content: string;
};

const starterQuestions = [
  "Cual es su experiencia en EY?",
  "Que stack maneja?",
  "Que perfil profesional tiene?",
];

export function DigitalTwinChat() {
  const [messages, setMessages] = useState<Message[]>([
    {
      role: "assistant",
      content: "Soy el gemelo digital profesional de Hernan. Puedo responder sobre su carrera, experiencia, stack, formacion y forma de trabajo.",
    },
  ]);
  const [input, setInput] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  async function sendMessage(content: string) {
    const question = content.trim();

    if (!question || isLoading) {
      return;
    }

    const nextMessages: Message[] = [...messages, { role: "user", content: question }];
    setMessages(nextMessages);
    setInput("");
    setIsLoading(true);

    try {
      const response = await fetch("/api/digital-twin", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ messages: nextMessages.slice(-6) }),
      });
      const data = (await response.json()) as { answer?: string };

      setMessages([...nextMessages, { role: "assistant", content: data.answer || "No pude generar una respuesta. Proba reformulando la pregunta." }]);
    } catch {
      setMessages([
        ...nextMessages,
        {
          role: "assistant",
          content: "No pude conectar con el chat en este momento. Proba nuevamente en unos segundos.",
        },
      ]);
    } finally {
      setIsLoading(false);
    }
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    void sendMessage(input);
  }

  return (
    <section className="digital-twin-section shell" id="gemelo-digital">
      <div className="digital-twin-copy">
        <p className="kicker">IA chat</p>
        <h2>Preguntale a mi gemelo digital sobre mi carrera.</h2>
        <p>
          Un asistente liviano, limitado al perfil profesional de Hernan, pensado para responder rapido sin gastar tokens de mas ni inventar informacion.
        </p>
      </div>

      <div className="chat-panel" aria-label="Chat con gemelo digital">
        <div className="chat-status">
          <span>Digital Twin</span>
          <span>{isLoading ? "Pensando" : "Online"}</span>
        </div>

        <div className="chat-messages" aria-live="polite">
          {messages.map((message, index) => (
            <div className={`chat-message ${message.role}`} key={`${message.role}-${index}`}>
              {message.content}
            </div>
          ))}
          {isLoading ? <div className="chat-message assistant">Estoy revisando el perfil...</div> : null}
        </div>

        <div className="starter-row" aria-label="Preguntas sugeridas">
          {starterQuestions.map((question) => (
            <button type="button" key={question} onClick={() => void sendMessage(question)} disabled={isLoading}>
              {question}
            </button>
          ))}
        </div>

        <form className="chat-form" onSubmit={handleSubmit}>
          <label className="sr-only" htmlFor="digital-twin-question">
            Pregunta para el gemelo digital
          </label>
          <input
            id="digital-twin-question"
            value={input}
            onChange={(event) => setInput(event.target.value)}
            placeholder="Ej: Como trabaja con seguridad aplicativa?"
            maxLength={220}
          />
          <button type="submit" disabled={isLoading || !input.trim()}>
            Enviar
          </button>
        </form>
      </div>
    </section>
  );
}
