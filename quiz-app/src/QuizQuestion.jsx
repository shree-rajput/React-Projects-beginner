import React, { useState } from "react";

function QuizQuestion() {
  const [choose, setChoose] = useState([]);

  // All quiz questions
  const questions = [
    {
      q: "What is the capital of Madhya Pradesh?",
      options: ["Indore", "Bhopal", "Ujjain", "Gwalior"],
    },
    {
      q: "Who is the father of Computer?",
      options: ["Charles Babbage", "Newton", "Einstein", "Alan Turing"],
    },
    {
      q: "Which language runs in the browser?",
      options: ["Java", "C++", "Python", "JavaScript"],
    },
  ];

  // Hanlde radio selection and go to next question
  function handleOption(e) {
    setChoose([...choose, e.target.value]);
  }

  return (
    <div>
      <h1>QUIZ APP</h1>

      {/* Show Questions Step-by-Step */}
      {choose.length < questions.length ? (
        <div>
          <h3>Question {choose.length + 1}</h3>
          <p>{questions[choose.length].q}</p>

          {questions[choose.length].options.map((opt, index) => (
            <div key={index}>
              <input
                type="radio"
                name={`q${choose.length}`}
                value={opt}
                onChange={handleOption}
              />
              {opt}
            </div>
          ))}
        </div>
      ) : (
        // After finishing all questions
        <div>
          <h2>Quiz Completed 🎉</h2>
          <h3>Your Answers:</h3>
          <ul>
            {choose.map((ans, i) => (
              <li key={i}>
                Q{i + 1}: <b>{ans}</b>
              </li>
            ))}
          </ul>

          <button>Continue</button>
        </div>
      )}
    </div>
  );
}

export default QuizQuestion;
