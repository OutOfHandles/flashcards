function CardList({ title, cards }) {
  return (
    <div className="list">
      <h3>{title}</h3>
      <ul>
        {cards.length ? (
          cards.map((card) => <li key={card.front}>{card.front}</li>)
        ) : (
          <li className="empty">Nenhuma</li>
        )}
      </ul>
    </div>
  );
}

export default function Summary({ known, review, onRetry, onRestart }) {
  return (
    <section>
      <h2>Resumo</h2>
      <div className="stats">
        <div className="stat known-stat">
          <strong>{known.length}</strong>
          <span>Já sei</span>
        </div>
        <div className="stat review-stat">
          <strong>{review.length}</strong>
          <span>Para rever</span>
        </div>
      </div>
      <CardList title="Para rever" cards={review} />
      <CardList title="Já sei" cards={known} />
      <div className={`actions${review.length ? "" : " single"}`}>
        {review.length > 0 && (
          <button className="btn review" type="button" onClick={onRetry}>
            Rever as que faltam
          </button>
        )}
        <button className="btn known" type="button" onClick={onRestart}>
          Recomeçar
        </button>
      </div>
    </section>
  );
}
