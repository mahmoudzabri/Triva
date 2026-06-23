import Scoreboard from "./Scoreboard.jsx";

export default function GameBoard({ categories, usedQuestionIds, scoreboardProps, onQuestionSelect }) {
  return (
    <section className="game-layout">
      <div className="board-panel">
        <div className="board-grid" style={{ "--columns": categories.length }}>
          {categories.map((category) => (
            <div className="category-column" key={category.id}>
              <div className="category-header">
                <img src={category.image} alt="" />
                <span>{category.category}</span>
              </div>

              <div className="point-stack">
                {category.questions.map((question, index) => {
                  const questionId = question.id || `${category.id}-${index}`;
                  const used = usedQuestionIds.includes(questionId);
                  return (
                    <button
                      className={`point-card ${used ? "used" : ""}`}
                      key={questionId}
                      type="button"
                      data-question-id={questionId}
                      disabled={used}
                      onClick={() => onQuestionSelect(questionId)}
                    >
                      {used ? "Answered" : question.points}
                    </button>
                  );
                })}
              </div>
            </div>
          ))}
        </div>
      </div>

      <Scoreboard {...scoreboardProps} />
    </section>
  );
}
