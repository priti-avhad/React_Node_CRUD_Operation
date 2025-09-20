import React, { useEffect, useState } from "react";
import axios from "axios";
import { useParams, useNavigate } from "react-router-dom";

function UpdateQuestion() {
  const { id } = useParams();
  const [question, setQuestion] = useState(null);
  const navigate = useNavigate();

  useEffect(() => {
    axios
      .get(`http://localhost:3000/question/${id}`)
      .then((res) => {
        const data = Array.isArray(res.data) ? res.data[0] : res.data;
        if (data) setQuestion(data);
        else alert("No question found with this ID.");
      })
      .catch((err) => {
        console.error("Error fetching question:", err);
        alert("Error loading question data");
      });
  }, [id]);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setQuestion((prev) => ({
      ...prev,
      [name]: value,
    }));
  };

  const handleUpdate = () => {
    axios
      .put(`http://localhost:3000/question/${id}`, question)
      .then(() => {
        alert("Question updated successfully!");
        navigate("/view-question");
      })
      .catch((err) => {
        console.error("Error updating question:", err);
        alert("Update failed");
      });
  };

  if (!question) {
    return (
      <div className="container mt-5">
        <div className="alert alert-info text-center">Loading question...</div>
      </div>
    );
  }

  return (
    <div className="container mt-5">
      <div className="col-md-8 mx-auto p-4 shadow rounded bg-light">
        <h2 className="text-center mb-4">Update Question</h2>

        <div className="form-group mb-3">
      <label className="form-label">Question</label>
        <input
            type="text"
            name="Question"
            value={question.Question || ""}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter question"
        />
</div>

        <div className="form-group mb-3">
          <label className="form-label">Option A</label>
          <input
            type="text"
            name="opt_a"
            value={question.opt_a || ""}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter option A"
          />
        </div>

        <div className="form-group mb-3">
          <label className="form-label">Option B</label>
          <input
            type="text"
            name="opt_b"
            value={question.opt_b || ""}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter option B"
          />
        </div>

        <div className="form-group mb-3">
          <label className="form-label">Option C</label>
          <input
            type="text"
            name="opt_c"
            value={question.opt_c || ""}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter option C"
          />
        </div>

        <div className="form-group mb-3">
          <label className="form-label">Option D</label>
          <input
            type="text"
            name="opt_d"
            value={question.opt_d || ""}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter option D"
          />
        </div>

        <div className="form-group mb-4">
          <label className="form-label">Correct Answer</label>
          <input
            type="text"
            name="ans"
            value={question.ans || ""}
            onChange={handleChange}
            className="form-control"
            placeholder="Enter correct answer"
          />
        </div>

        <div className="text-center">
          <button className="btn btn-success px-4" onClick={handleUpdate}>
            Update Question
          </button>
        </div>
      </div>
    </div>
  );
}

export default UpdateQuestion;
