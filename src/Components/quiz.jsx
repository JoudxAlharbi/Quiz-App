import { useState } from "react";
import Results from "./results.jsx";
export default function Quiz() {
  const questionBank = [
    {
      question: "What does HTML stand for?",
      options: [
        "HyperText Markup Language",
        "HighText Machine Language",
        "Hyperlinks and Text Markup Language",
        "Home Tool Markup Language",
      ],
      answer: "HyperText Markup Language",
    },
    {
      question: "Which CSS property is used to change text color?",
      options: ["color", "text-color", "font-color", "text-style"],
      answer: "color",
    },
    {
      question: "What is JavaScript mainly used for on the web?",
      options: [
        "Styling web pages",
        "Creating dynamic web pages",
        "Structuring web content",
        "Hosting web servers",
      ],
      answer: "Creating dynamic web pages",
    },
  ];
  const initialAnswers = [null, null, null];

  const [userAnswers, setUserAnswers] = useState(initialAnswers);
  const [currentQuestion, setCurrentQuestion] = useState(0);

  const [isQuizCompleted, setIsQuizCompleted] = useState(false);


  const selectAnswer = userAnswers[currentQuestion];

  const handleSelectOption = (option) => {
    const newUserAnswers = [...userAnswers];
    newUserAnswers[currentQuestion] = option;
    setUserAnswers(newUserAnswers);
  };

  function goToNext() {
    if (currentQuestion === questionBank.length - 1) {
      setIsQuizCompleted(true);
    } else {
      setCurrentQuestion(currentQuestion + 1);
    }
  }




  function goToPrev() {
    if (currentQuestion > 0) {
      setCurrentQuestion(currentQuestion - 1);
    }
  }
  function restartQuiz(){
    setUserAnswers(initialAnswers);
    setCurrentQuestion(0);
    setIsQuizCompleted(false);
  }
  if (isQuizCompleted) {
    return <Results questionBank={questionBank} userAnswers={userAnswers}
    restartQuiz={restartQuiz}
     />;
  }

  return (
    <div>
      <h2>Quiz {currentQuestion + 1}</h2>
      <p className="question">{questionBank[currentQuestion].question}</p>
      {questionBank[currentQuestion].options.map((option) => (
        <button
          className={"option" + (selectAnswer === option ? " selected" : "")}
          onClick={() => handleSelectOption(option)}
        >
          {option}
        </button>
      ))}

      <div className="nav-buttons">
        <button onClick={goToPrev} disabled={currentQuestion === 0}>
          Previous
        </button>
        <button onClick={goToNext} disabled={!selectAnswer}>
          {currentQuestion === questionBank.length - 1 ? "Finish Quiz" : "Next"}
        </button>
      </div>
    </div>
  );
}
