"use client";
import { useState } from "react";

export default function Quiz() {
  const questions = [
    {
      question: "Which national team secured qualification for the 2026 FIFA World Cup in October 2025 by winning 5–0, while keeping a perfect qualifying record (6 wins, 18 goals scored, zero conceded)?",
      options: ["England", "France", "Spain", "Germany"],
      answer: "England",
    },
    {
      question: "Who was named Bundesliga Player of the Month for September 2025 after scoring seven goals in three matches?",
      options: ["Luiz Diaz", "Harry Kane", "Micheal Olise", "Karim Adeyemi"],
      answer: "Harry Kane",
    },
    {
      question: "Which Premier League club is reportedly planning a new contract for Antoine Semenyo, insisting on a release clause, as interest from Liverpool grows?",
      options: ["Bournemouth", "Brighton & Hove Albion", "Aston Villa", "Leicester City"],
      answer: "Bournemouth",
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

        // restart after 10 seconds
        setTimeout(() => {
          setFinished(false);
          setCurrent(0);
          setScore(0);
        }, 10000);
      }
    }, 1200);
  };

  const handleCopy = () => {
    const text = `I scored ${score} out of ${questions.length} on The Sports Wire Quiz! ⚽🔥 Can you beat me?`;
    navigator.clipboard.writeText(text);
    alert("Score copied! You can now paste it anywhere 📋");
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
        <div className="text-center animate-fade-in">
          <h2 className="text-3xl font-bold mb-4">🎉 Quiz Finished!</h2>
          <p className="text-lg mb-4">
            You scored <span className="font-bold">{score}</span> out of{" "}
            {questions.length}
          </p>

          {/* Share Section */}
          <div className="flex flex-col items-center mt-4 space-y-3">
            <p className="text-sm text-gray-200">Share your score:</p>

            <div className="flex space-x-4">
              {/* WhatsApp Share */}
              <a
                href={`https://wa.me/?text=I%20scored%20${score}%20out%20of%20${questions.length}%20on%20The%20Sports%20Wire%20Quiz!%20Can%20you%20beat%20me?%20⚽🔥`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-green-500 p-3 rounded-full hover:scale-110 transition"
              >
                <i className="fab fa-whatsapp text-white text-xl"></i>
              </a>

              {/* Facebook Share */}
              <a
                href={`https://www.facebook.com/sharer/sharer.php?u=https://thesportswire.com&quote=I%20scored%20${score}%20out%20of%20${questions.length}%20on%20The%20Sports%20Wire%20Quiz!%20🏆🔥`}
                target="_blank"
                rel="noopener noreferrer"
                className="bg-blue-600 p-3 rounded-full hover:scale-110 transition"
              >
                <i className="fab fa-facebook text-white text-xl"></i>
              </a>

              {/* Instagram */}
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noopener noreferrer"
                className="bg-pink-500 p-3 rounded-full hover:scale-110 transition"
              >
                <i className="fab fa-instagram text-white text-xl"></i>
              </a>

              {/* Copy Score */}
              <button
                onClick={handleCopy}
                className="bg-yellow-400 p-3 rounded-full hover:scale-110 transition"
                title="Copy score"
              >
                <i className="fas fa-copy text-gray-900 text-xl"></i>
              </button>
            </div>

            <p className="text-xs mt-2 opacity-75">
              The quiz will restart automatically in 10 seconds ⏳
            </p>
          </div>
        </div>
      )}
    </div>
  );
}
