import React from "react";

const Question = ({ question, options, selected, onAnswer }) => {
  return (
    <div className="question-box">
      <h2>{question}</h2>
      <ul>
        {options.map((option) => (
          <li
            key={option}
            onClick={() => onAnswer(option)}
            className={selected === option ? "selected" : ""}
          >
            {option}
          </li>
        ))}
      </ul>
    </div>
  );
};

export default Question;
