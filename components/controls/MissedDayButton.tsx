'use client';

type Props = {
  onClick: () => void;
};

export default function MissedDayButton({ onClick }: Props) {
  return (
    <button className="ghost" onClick={onClick}>
      Marcar como perdido
    </button>
  );
}

