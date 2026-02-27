// import { db } from "./firebase";
// import { doc, setDoc } from "firebase/firestore";
// import listquestions from "./questions";

// async function uploadQuestions() {
//   for (const q of listquestions) {
//     await setDoc(doc(db, "questions", String(q.id)), {
//       question: q.question,
//       answers: q.answers,
//       correct: q.correct
//     });
//   }

//   console.log("Upload hoàn tất!");
// }

// uploadQuestions();