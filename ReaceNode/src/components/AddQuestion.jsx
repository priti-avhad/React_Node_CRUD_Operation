import React, { useState } from "react";

function AddQuestion() {
  const [question, setQuestion] = useState("");
  const [options, setOptions] = useState(["", "", "", ""]);
  const [correctAnswer, setCorrectAnswer] = useState("");

  const handleOptionChange = (index, value) => {
    const updatedOptions = [...options];
    updatedOptions[index] = value;
    setOptions(updatedOptions);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    const newQuestion = {
      Question  : question,
      opt_a: options[0],
      opt_b: options[1],
      opt_c: options[2],
      opt_d: options[3],
      ans: correctAnswer,
    };

    try {
      const response = await fetch("http://localhost:3000/saveemp", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newQuestion),
      });

      if (!response.ok) {
        throw new Error("Network response was not ok");
      }

      const result = await response.text();
      alert(result || "Question added successfully");

      // Clear form after submission
      setQuestion("");
      setOptions(["", "", "", ""]);
      setCorrectAnswer("");
    } catch (err) {
      console.error("Error submitting question:", err);
      alert("Failed to add question.");
    }
  };

  return (
    <div className="container mt-5">
      <div className="col-md-6 mx-auto p-4 shadow rounded bg-light">
        <h3 className="mb-4 text-center">Add New Question</h3>
        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label">Enter Question</label>
            <input
              type="text"
              className="form-control"
              placeholder="Type your question here"
              value={question}
              onChange={(e) => setQuestion(e.target.value)}
            />
          </div>

          {options.map((opt, index) => (
            <div className="mb-3" key={index}>
              <label className="form-label">Option {index + 1}</label>
              <input
                type="text"
                className="form-control"
                placeholder={`Enter option ${index + 1}`}
                value={opt}
                onChange={(e) => handleOptionChange(index, e.target.value)}
              />
            </div>
          ))}

          <div className="mb-3">
            <label className="form-label">Select Correct Answer</label>
            <select
              className="form-select"
              value={correctAnswer}
              onChange={(e) => setCorrectAnswer(e.target.value)}
            >
              <option value="">-- Select Correct Option --</option>
              {options.map((optionText, index) => (
                <option key={index} value={optionText}>
                  {`Option ${String.fromCharCode(65 + index)} - ${optionText}`}
                </option>
              ))}
            </select>
          </div>

          <div className="text-center">
            <button type="submit" className="btn btn-primary">Add Question</button>
          </div>
        </form>
      </div>
    </div>
  );
}

export default AddQuestion;
