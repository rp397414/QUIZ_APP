export interface Question {
  id: number;
  question: string;
  options: string[];
  correctAnswer: string;
}
export const sampleQuestions: Question[] = [
  {
    id: 1,
    question: "What is the capital of France?",
    options: ["Berlin", "Madrid", "Paris", "Rome"],
    correctAnswer: "Paris",
  },
  {
    id: 2,
    question: "Which hook is used to access Redux state in a component?",
    options: ["useDispatch", "useSelector", "useState", "useContext"],
    correctAnswer: "useSelector",
  },
  {
    id: 3,
    question: "What does CSS stand for?",
    options: [
      "Cascading Style Sheets",
      "Creative Style System",
      "Computer Screen Styling",
      "Colorful Style Sheets"
    ],
    correctAnswer: "Cascading Style Sheets",
  }
];