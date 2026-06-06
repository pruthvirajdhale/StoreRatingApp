const db = require("../config/db");

const addRating = async (req, res) => {
  try {

    console.log("Request Body:", req.body);

    const { user_id, store_id, rating } = req.body;

    // Check if rating already exists
    const [existingRating] = await db.query(
      `SELECT * FROM ratings
       WHERE user_id = ? AND store_id = ?`,
      [user_id, store_id]
    );

    // Update existing rating
    if (existingRating.length > 0) {

      await db.query(
        `UPDATE ratings
         SET rating = ?
         WHERE user_id = ? AND store_id = ?`,
        [rating, user_id, store_id]
      );

      return res.status(200).json({
        message: "Rating Updated Successfully"
      });
    }

    // Insert new rating
    await db.query(
      `INSERT INTO ratings(user_id, store_id, rating)
       VALUES (?, ?, ?)`,
      [user_id, store_id, rating]
    );

    res.status(201).json({
      message: "Rating Added Successfully"
    });

  } catch (error) {

    console.log("Rating Error:", error);

    res.status(500).json({
      message: error.sqlMessage || error.message
    });
  }
};
const updateRating = async (req, res) => {
  try {
    const { id } = req.params;
    const { rating } = req.body;

    const [result] = await db.query(
      "UPDATE ratings SET rating = ? WHERE id = ?",
      [rating, id]
    );

    if (result.affectedRows === 0) {
      return res.status(404).json({
        message: "Rating not found"
      });
    }

    res.json({
      message: "Rating Updated Successfully"
    });

  } catch (error) {
    console.log(error);

    res.status(500).json({
      message: "Server Error"
    });
  }
};

module.exports = {
  addRating,
  updateRating
};