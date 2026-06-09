const express = require("express");
const router = express.Router();
const db = require("../db/database");

router.get("/", (req, res) => {
  db.all("SELECT * FROM tasks", [], (err, rows) => {
    if (err) {
      return res.status(500).json(err);
    }
    res.json(rows);
  });
});

router.post("/", (req, res) => {
  const { title, description, priority, dueDate, status } = req.body;

  db.run(
    `INSERT INTO tasks(title, description, priority, dueDate, status)
     VALUES (?, ?, ?, ?, ?)`,
    [title, description, priority, dueDate, status],
    function (err) {
      if (err) {
        return res.status(500).json(err);
      }
      res.json({
        message: "Task created",
        id: this.lastID,
      });
    }
  );
});

router.put("/:id", (req, res) => {
  const { status } = req.body;

  db.run(
    "UPDATE tasks SET status=? WHERE id=?",
    [status, req.params.id],
    function (err) {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Task updated",
      });
    }
  );
});
router.put("/edit/:id", (req, res) => {

  const {
    title,
    description,
    priority,
    dueDate
  } = req.body;

  db.run(
    `UPDATE tasks
     SET title=?,
         description=?,
         priority=?,
         dueDate=?
     WHERE id=?`,
    [
      title,
      description,
      priority,
      dueDate,
      req.params.id
    ],
    function(err){

      if(err){
        return res.status(500).json(err);
      }

      res.json({
        message:"Task updated successfully"
      });

    }
  );

});
router.delete("/:id", (req, res) => {
  db.run(
    "DELETE FROM tasks WHERE id=?",
    [req.params.id],
    function (err) {
      if (err) {
        return res.status(500).json(err);
      }

      res.json({
        message: "Task deleted",
      });
    }
  );
});

module.exports = router;
