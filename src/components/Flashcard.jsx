import { useState } from "react";

export default function Flashcard({ card }) {
  const [flipped, setFlipped] = useState(false);
  const flip = () => setFlipped((value) => !value);

  const handleKey = (event) => {
    if (event.key !== "Enter" && event.key !== " ") return;
    event.preventDefault();
    flip();
  };

  return (
    <div
      className={`card${flipped ? " flipped" : ""}`}
      role="button"
      tabIndex={0}
      aria-label="Virar carta"
      onClick={flip}
      onKeyDown={handleKey}
    >
      <div className="card-inner">
        <div className="face front">
          <span className="label">Pergunta</span>
          <p>{card.front}</p>
          <span className="hint">Toca para virar</span>
        </div>
        <div className="face back">
          <span className="label">Resposta</span>
          <p>{card.back}</p>
        </div>
      </div>
    </div>
  );
}
