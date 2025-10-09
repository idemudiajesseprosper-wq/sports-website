"use client";
import { useState } from "react";

export default function Quiz() {
  const questions = [
    {
      question: "⚽ Who won the 2022 FIFA World Cup?",
      options: ["Brazil", "France", "Argentina", "Germany"],
      answer: "Argentina",
    },
    {
      question: "🏀 Which team won the 2024 NBA Finals?",
      options: ["Celtics", "Lakers", "Warriors", "Heat"],
      answer: "Celtics",
    },
    {
      question: "🎾 Who has the most Grand Slam titles?",
      options: ["Federer", "Nadal", "Djokovic", "Murray"],
      answer: "Djokovic",
    },
  ];

  const [current, setCurrent] = useState(0);
  const [score, setScore] = useState(0);
  const [feedback, setFeedback] = useState("");
  const [finished, setFinished] = useState(false);

  const handleAnswer = (option) => {
    if (option === questions[current].answer) {
      setScore(score + 1);
      setFeedback("✅ Correct!");
    } else {
      setFeedback("❌ Wrong!");
    }

    setTimeout(() => {
      setFeedback("");
      if (current < questions.length - 1) {
        setCurrent(current + 1);
      } else {
        setFinished(true);
      }
    }, 1200);
  };

  const progress = ((current + 1) / questions.length) * 100;

  return (
    <div className="max-w-md mx-auto mt-10 p-6 rounded-2xl shadow-xl bg-gradient-to-r from-indigo-500 via-purple-500 to-pink-500 text-white">
      {!finished ? (
        <>
          {/* Progress Bar */}
          <div className="w-full bg-white/30 rounded-full h-3 mb-4">
            <div
              className="h-3 rounded-full bg-yellow-300 transition-all duration-500"
              style={{ width: `${progress}%` }}
            ></div>
          </div>

          {/* Question */}
          <h2 className="text-2xl font-bold mb-4">
            {questions[current].question}
          </h2>

          {/* Options */}
          <div className="grid gap-3">
            {questions[current].options.map((option, i) => (
              <button
                key={i}
                onClick={() => handleAnswer(option)}
                className="p-3 rounded-xl bg-white text-gray-800 font-semibold hover:bg-yellow-300 transition duration-300"
              >
                {option}
              </button>
            ))}
          </div>

          {/* Feedback */}
          {feedback && (
            <p className="quiz-feedback mt-4 font-medium text-lg animate-bounce">
              {feedback}
            </p>
          )}

          {/* Question Counter */}
          <p className="mt-4 text-sm opacity-90">
            Question {current + 1} of {questions.length}
          </p>
        </>
      ) : (
        <div className="text-center">
          <h2 className="text-3xl font-bold mb-4">🎉 Quiz Finished!</h2>
          <p className="text-lg">
            You scored <span className="font-bold">{score}</span> out of{" "}
            {questions.length}
          </p>
        </div>
      )}
    </div>
  );
}
