import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import CheckIn from "./pages/CheckIn";
import Game from "./pages/Game";
import QuestionList from "./pages/questionlist";

export default function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<CheckIn />} />
        <Route path="/game" element={<Game />} />
        <Route path="/questions" element={<QuestionList />} />
      </Routes>
    </Router>
  );
}