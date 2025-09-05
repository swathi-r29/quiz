import React, { useState } from "react";
import Question from "./Question";
import Result from "./Result";
import questions from "../data/questions";

const Quiz = () => {
  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [selected, setSelected] = useState(null);
  const [showResult, setShowResult] = useState(false);

  const handleAnswer = (option) => {
    setSelected(option);
    const correct = questions[current].answer === option;
    if (correct) setScore(score + 1);

    setTimeout(() => {
      setSelected(null);
      if (current + 1 < questions.length) {
        setCurrent(current + 1);
      } else {
        setShowResult(true);
      }
    }, 800);
  };

  const restartQuiz = () => {
    setCurrent(0);
    setScore(0);
    setSelected(null);
    setShowResult(false);
  };

  return (
    <div className="quiz">
      {showResult ? (
        <Result score={score} total={questions.length} onRestart={restartQuiz} />
      ) : (
        <Question
          question={questions[current].question}
          options={questions[current].options}
          selected={selected}
          onAnswer={handleAnswer}
        />
      )}
    </div>
  );
};

export default Quiz;
