import React, { useEffect, useState } from "react";
import axios from "axios";
import { useNavigate } from "react-router-dom";

function ViewQuestion() {
  const [questions, setQuestions] = useState([]);
  const navigate = useNavigate();

  // Fetch all questions on component load
  useEffect(() => {
    fetchQuestions();
  }, []);

  const fetchQuestions = () => {
    axios
      .get("http://localhost:3000/viewemp")
      .then((res) => setQuestions(res.data))
      .catch((err) => console.error("Error fetching questions:", err));
  };

  // Handle update button click
  const handleUpdate = (id) => {
    navigate(`/update/${id}`);
  };

  // Handle delete with confirmation
  const handleDelete = (id) => {
    const confirmDelete = window.confirm("Do you really want to delete this question?");
    if (!confirmDelete) return;

    axios
      .delete(`http://localhost:3000/question/${id}`)
      .then(() => {
        // Filter out the deleted question from state
        setQuestions((prev) => prev.filter((q) => q.id !== id));
        alert("Question deleted successfully!");
      })
      .catch((err) => {
        console.error("Error deleting question:", err);
        alert("Failed to delete question.");
      });
  };

  return (
    <div className="container mt-4">
      <h2 className="mb-3">All Questions</h2>
      <table className="table table-bordered">
        <thead>
          <tr>
            <th>Sr No</th>
            <th>Question</th>
            <th>Option A</th>
            <th>Option B</th>
            <th>Option C</th>
            <th>Option D</th>
            <th>Answer</th>
            <th>Update</th>
            <th>Delete</th>
          </tr>
        </thead>
        <tbody>
          {questions.map((q, index) => (
            <tr key={q.id}>
              <td>{index + 1}</td>
              <td>{q.Question}</td>
              <td>{q.opt_a}</td>
              <td>{q.opt_b}</td>
              <td>{q.opt_c}</td>
              <td>{q.opt_d}</td>
              <td>{q.ans}</td>
              <td>
                <button
                  className="btn btn-primary btn-sm"
                  onClick={() => handleUpdate(q.id)}
                >
                  Update
                </button>
              </td>
              <td>
                <button
                  className="btn btn-danger btn-sm"
                  onClick={() => handleDelete(q.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default ViewQuestion;
