"use client";

import { FormEvent } from 'react';

type Props = {
  onSubmit: (value: string) => void;
  feedback?: string;
};

export default function CommandBar({ onSubmit, feedback }: Props) {
  const handleSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.currentTarget);
    const cmd = (formData.get('cmd') as string)?.trim();
    if (cmd) onSubmit(cmd);
    e.currentTarget.reset();
  };

  return (
    <div className="command-wrap">
      <form className="command-bar" onSubmit={handleSubmit}>
        <span className="command-icon">></span>
        <input
          name="cmd"
          placeholder="Comando (ex: 'Limpar sexta-feira' ou 'Ativar modo Guerra')"
          autoComplete="off"
        />
        <button type="submit" className="primary">Enviar</button>
      </form>
      {feedback && <div className="command-feedback">{feedback}</div>}
    </div>
  );
}
