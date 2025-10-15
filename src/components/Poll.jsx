"use client";
import { useEffect, useState } from "react";

export default function Poll() {
  const [selected, setSelected] = useState("");
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(false);

  const fetchResults = async () => {
    const res = await fetch("/api/poll");
    const data = await res.json();
    setResults(data.results || []);
  };

  useEffect(() => {
    fetchResults();
  }, []);

  const handleVote = async () => {
    if (!selected) return alert("Please select an option");

    setLoading(true);
    const res = await fetch("/api/poll", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        option: selected,
        userId: "user_" + Math.random().toString(36).substring(2, 9), // temporary random user
      }),
    });

    setLoading(false);
    if (res.ok) {
      fetchResults();
    } else {
      const err = await res.json();
      alert(err.error || "Error voting");
    }
  };

  return (
    <div className="bg-white rounded-2xl shadow-md p-6 w-full max-w-md mx-auto mt-10">
      <h2 className="text-2xl font-bold mb-4 text-center">🔥 Who will win this massive clash between these two great rivals!! </h2>

      <div className="flex flex-col gap-3">
        {["Manchester United", "Livrpool", ].map((opt) => (
          <label
            key={opt}
            className={`flex justify-between items-center border rounded-xl p-3 cursor-pointer ${
              selected === opt ? "border-blue-500 bg-blue-50" : "border-gray-200"
            }`}
          >
            <span>{opt}</span>
            <input
              type="radio"
              name="poll"
              value={opt}
              checked={selected === opt}
              onChange={() => setSelected(opt)}
            />
          </label>
        ))}
      </div>

      <button
        onClick={handleVote}
        disabled={loading}
        className="w-full mt-4 bg-blue-600 text-white font-medium py-2 rounded-xl hover:bg-blue-700"
      >
        {loading ? "Submitting..." : "Submit Vote"}
      </button>

      <h3 className="text-lg font-semibold mt-6 mb-2">Results</h3>
      {results.map((r) => (
        <div key={r.option} className="mb-2">
          <div className="flex justify-between">
            <span>{r.option}</span>
            <span>{r.percentage}%</span>
          </div>
          <div className="w-full bg-gray-200 h-2 rounded-xl mt-1">
            <div
              className="bg-blue-500 h-2 rounded-xl"
              style={{ width: `${r.percentage}%` }}
            ></div>
          </div>
        </div>
      ))}
    </div>
  );
}
