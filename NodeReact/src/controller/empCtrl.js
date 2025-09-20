const model = require("../models/empmodel.js");

exports.saveEmployee = async (req, res) => {
  const { Question, opt_a, opt_b, opt_c, opt_d, ans } = req.body;

  try {
    const result = await model.saveEmployee(Question, opt_a, opt_b, opt_c, opt_d, ans);
    console.log("Saved:", result);
    res.status(200).send("Saved Successfully");
  } catch (err) {
    console.error("Save error:", err);
    res.status(500).send("Error saving question");
  }
};

exports.getAllEmployee = async (req, res) => {
  try {
    const data = await model.getAllEmployee();
    res.status(200).json(data);
  } catch (err) {
    console.error("Fetch error:", err);
    res.status(500).send("Internal Server Error");
  }
};

exports.getQuestion = async (req, res) => {
  const id = req.params.id;
  try {
    const question = await model.getQuestionById(id);
    if (!question) {
      return res.status(404).json({ error: "Question not found" });
    }
    res.json(question);
  } catch (err) {
    console.error("Get error:", err);
    res.status(500).json({ error: "Database error" });
  }
};

exports.updateQuestion = async (req, res) => {
  const id = req.params.id;
  const updatedData = req.body;

  try {
    const result = await model.updateQuestionById(id, updatedData);
    res.json({ message: "Question updated successfully", result });
  } catch (err) {
    console.error("Update error:", err);
    res.status(500).json({ error: "Update failed" });
  }
};


exports.deleteQuestion = (req, res) => {
  const id = req.params.id;
  model.deleteQuestionById(id, (err, result) => {
    if (err) {
      console.error("Error deleting question:", err);
      return res.status(500).json({ error: "Database error" });
    }
    if (result.affectedRows === 0) {
      return res.status(404).json({ error: "Question not found" });
    }
    res.json({ message: "Question deleted successfully" });
  });
};