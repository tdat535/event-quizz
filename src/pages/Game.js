import { useEffect, useState } from "react";
import { db } from "../firebase.js";
import {
  collection,
  onSnapshot,
  doc,
  updateDoc
} from "firebase/firestore";
import listquestions from "../questions.js";
import "./game.css";

/* ===== SHUFFLE ===== */
function shuffleArray(array) {
  return [...array].sort(() => Math.random() - 0.5);
}

function shuffleAnswers(question) {
  const correctAnswer = question.answers[question.correct];
  const shuffled = shuffleArray(question.answers);

  return {
    ...question,
    answers: shuffled,
    correct: shuffled.indexOf(correctAnswer)
  };
}

export default function Game() {
  const [players, setPlayers] = useState([]);
  const [questions, setQuestions] = useState([]);
  const [currentPlayer, setCurrentPlayer] = useState(null);
  const [currentQuestion, setCurrentQuestion] = useState(null);
  const [message, setMessage] = useState("");
  const [showList, setShowList] = useState(false);
  const [selected, setSelected] = useState(null);

  /* ===== REALTIME PLAYERS ===== */
  useEffect(() => {
    const unsub = onSnapshot(collection(db, "players"), (snapshot) => {
      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data()
      }));
      setPlayers(data);
    });

    return () => unsub();
  }, []);

  /* ===== PREPARE QUESTIONS 1 LẦN ===== */
  useEffect(() => {
    const prepared = shuffleArray(
      listquestions.map(q => shuffleAnswers(q))
    );
    setQuestions(prepared);
  }, []);

  /* ===== RANDOM PLAYER + QUESTION ===== */
  const randomPick = () => {
    const available = players.filter((p) => !p.played);

    if (!available.length) {
      setMessage("Đã hết người chơi!");
      return;
    }

    if (!questions.length) {
      setMessage("Hết câu hỏi rồi!");
      return;
    }

    const player =
      available[Math.floor(Math.random() * available.length)];

    const question = questions[0];

    setQuestions(prev => prev.slice(1)); // bỏ câu đã dùng

    setCurrentPlayer(player);
    setCurrentQuestion(question);
    setSelected(null);
    setMessage("");
  };

  /* ===== ANSWER ===== */
  const answer = async (isCorrect, index) => {
    setSelected(index);

    const playerRef = doc(db, "players", currentPlayer.id);

    await updateDoc(playerRef, {
      played: true,
      score: isCorrect
        ? (currentPlayer.score || 0) + 1
        : currentPlayer.score || 0
    });

    setTimeout(() => {
      setMessage(isCorrect ? "🎉 CHÍNH XÁC!" : "❌ SAI RỒI!");
      setCurrentPlayer(null);
      setCurrentQuestion(null);
      setSelected(null);
    }, 1200);
  };

  return (
    <div className="game-container">
      <h1 className="game-title">🧧 XUÂN MAY MẮN 2026</h1>

      <div className="control-buttons">
        <button onClick={randomPick} className="btn btn-random">
          🎲 Random Người
        </button>

        <button onClick={() => setShowList(true)} className="btn btn-list">
          👥 Người tham gia
        </button>
      </div>

      {currentPlayer && currentQuestion && (
        <div className="question-card">
          <h2 className="player-name">
            {currentPlayer.name} - {currentPlayer.department}
          </h2>

          <div className="question-box">
            {currentQuestion.question}
          </div>

          <div className="answer-grid">
            {currentQuestion.answers.map((ans, i) => {
              let className = "answer-box";

              if (selected !== null) {
                if (i === currentQuestion.correct)
                  className += " correct";
                else if (i === selected)
                  className += " wrong";
              }

              return (
                <button
                  key={i}
                  onClick={() =>
                    answer(i === currentQuestion.correct, i)
                  }
                  className={className}
                  disabled={selected !== null}
                >
                  {ans}
                </button>
              );
            })}
          </div>
        </div>
      )}

      {message && <h2 className="result-message">{message}</h2>}

      {/* POPUP */}
      {showList && (
        <div className="popup-overlay">
          <div className="popup-box">
            <div className="popup-header">
              <h2>👥 Người tham gia</h2>

              <div className="total-badge">
                {players.length} người
              </div>

              <div className="total-badge">
                {players.filter(p => p.played).length}/{players.length} đã chơi
              </div>
            </div>

            <div className="player-list">
              {players.map((p) => (
                <div key={p.id} className="player-item">
                  <span>{p.name}</span>
                  <span>{p.department}</span>
                </div>
              ))}
            </div>

            <button
              onClick={() => setShowList(false)}
              className="btn-close"
            >
              Đóng
            </button>
          </div>
        </div>
      )}
    </div>
  );
}