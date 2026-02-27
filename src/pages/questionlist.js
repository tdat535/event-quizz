import listquestions from "../questions";
import "./questionList.css";

export default function QuestionList() {
  return (
    <div className="question-list-page">
      <h1>📚 Danh sách câu hỏi</h1>

      <div className="question-list-container">
        {listquestions.map((q, index) => (
          <div key={q.id} className="question-item">
            <div className="question-header">
              <span className="question-number">
                Câu {index + 1}
              </span>
              <span className="correct-answer">
                Đáp án đúng: {String.fromCharCode(65 + q.correct)}
              </span>
            </div>

            <div className="question-text">
              {q.question}
            </div>

            <ul className="answer-list">
              {q.answers.map((ans, i) => (
                <li
                  key={i}
                  className={
                    i === q.correct ? "correct-answer-item" : ""
                  }
                >
                  {String.fromCharCode(65 + i)}. {ans}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </div>
  );
}