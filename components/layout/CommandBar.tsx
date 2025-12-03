"use client";

import { FormEvent, useState } from "react";

const examples = ["Limpar sexta-feira", "Ativar modo Guerra", "Ir para monitor", "Marcar semana 2"];

type Props = {
  onSubmit: (value: string) => void;
  feedback?: string;
};

export default function CommandBar({ onSubmit, feedback }: Props) {
  const [placeholder] = useState(() => examples[Math.floor(Math.random() * examples.length)]);

  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const cmd = (formData.get("cmd") as string)?.trim();
    if (cmd) onSubmit(cmd);
    e.currentTarget.reset();
  };

  return (
    <div className="command-wrap">
      <form className="command-bar" onSubmit={handleSubmit}>
        <span className="command-icon">></span>
        <input name="cmd" placeholder={`Comando (ex: '${placeholder}')`} autoComplete="off" />
        <button type="submit" className="primary">Enviar</button>
      </form>
      {feedback && <div className="command-feedback">{feedback}</div>}
    </div>
  );
}
