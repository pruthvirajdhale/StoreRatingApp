const db = require("../config/db");

const getAllStores = async (req, res) => {
    try {

        const [stores] = await db.query(`
            SELECT
                s.*,
                IFNULL(ROUND(AVG(r.rating), 1), 0) AS overall_rating
            FROM stores s
            LEFT JOIN ratings r
                ON s.id = r.store_id
            GROUP BY s.id
        `);

        res.json(stores);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }
};
const searchStores = async (req, res) => {
    try {

        const { name, address } = req.query;

        let query = "SELECT * FROM stores WHERE 1=1";
        let values = [];

        if (name) {
            query += " AND name LIKE ?";
            values.push(`%${name}%`);
        }

        if (address) {
            query += " AND address LIKE ?";
            values.push(`%${address}%`);
        }

        const [stores] = await db.query(query, values);

        res.status(200).json(stores);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }
};
module.exports = {
  getAllStores,
  searchStores
};