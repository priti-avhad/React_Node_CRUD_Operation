const conn = require("../config/db.js");

exports.saveEmployee = async (question, opt_a, opt_b, opt_c, opt_d, ans) => {
  const [result] = await (await conn).query(
    "INSERT INTO Questions (Question, opt_a, opt_b, opt_c, opt_d, ans) VALUES (?, ?, ?, ?, ?, ?)",
    [question, opt_a, opt_b, opt_c, opt_d, ans]
  );
  return result;
};

exports.getAllEmployee = async () => {
  const [rows] = await (await conn).query("SELECT * FROM Questions");
  return rows;
};

exports.getQuestionById = async (id) => {
  const [rows] = await (await conn).query("SELECT * FROM Questions WHERE id = ?", [id]);
  return rows[0];
};
exports.updateQuestionById = async (id, updatedData) => {
  const conn = await require("../config/db");
  const { Question, opt_a, opt_b, opt_c, opt_d, ans } = updatedData;

  const sql = `
    UPDATE Questions 
    SET Question = ?, opt_a = ?, opt_b = ?, opt_c = ?, opt_d = ?, ans = ? 
    WHERE id = ?
  `;
  const [result] = await conn.query(sql, [Question, opt_a, opt_b, opt_c, opt_d, ans, id]);
  return result;
};

exports.deleteQuestionById = (id, callback) => {
  conn.query("DELETE FROM Questions WHERE id = ?", [id], callback);
};