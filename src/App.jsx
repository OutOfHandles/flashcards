import { useState } from "react";
import CARDS from "./cards";
import shuffle from "./shuffle";
import Flashcard from "./components/Flashcard";
import Progress from "./components/Progress";
import Summary from "./components/Summary";

export default function App() {
  const [deck, setDeck] = useState(CARDS);
  const [marks, setMarks] = useState([]);

  const index = marks.length;
  const finished = index >= deck.length;
  const card = deck[index];

  const start = (cards) => {
    setDeck(cards);
    setMarks([]);
  };

  const mark = (status) => setMarks((current) => [...current, status]);

  const shuffleDeck = () => {
    if (finished) return start(shuffle(CARDS));
    setDeck((current) => [...current.slice(0, index), ...shuffle(current.slice(index))]);
  };

  const byStatus = (status) => deck.filter((_, i) => marks[i] === status);

  return (
    <main className="app">
      <header className="top">
        <h1>Flashcards</h1>
        <button className="ghost" type="button" onClick={shuffleDeck}>
          Baralhar
        </button>
      </header>

      {finished ? (
        <Summary
          known={byStatus("known")}
          review={byStatus("review")}
          onRetry={() => start(shuffle(byStatus("review")))}
          onRestart={() => start(CARDS)}
        />
      ) : (
        <section>
          <Progress current={index} total={deck.length} />
          <Flashcard key={`${index}-${card.front}`} card={card} />
          <div className="actions">
            <button className="btn review" type="button" onClick={() => mark("review")}>
              Para rever
            </button>
            <button className="btn known" type="button" onClick={() => mark("known")}>
              Já sei
            </button>
          </div>
        </section>
      )}
    </main>
  );
}
