const db = require("../config/db");

const getDashboard = async (req, res) => {
    try {

        const [[users]] = await db.query(
            "SELECT COUNT(*) AS totalUsers FROM users"
        );

        const [[stores]] = await db.query(
            "SELECT COUNT(*) AS totalStores FROM stores"
        );

        const [[ratings]] = await db.query(
            "SELECT COUNT(*) AS totalRatings FROM ratings"
        );

        res.status(200).json({
            totalUsers: users.totalUsers,
            totalStores: stores.totalStores,
            totalRatings: ratings.totalRatings
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }
};
const getAllUsers = async (req, res) => {
    try {

        const [users] = await db.query(
            `SELECT id, name, email, address, role
             FROM users`
        );

        res.status(200).json(users);

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }
};
const addStore = async (req, res) => {
    try {

        const {
            name,
            email,
            address,
            owner_id
        } = req.body;

        await db.query(
            `INSERT INTO stores
            (name, email, address, owner_id)
            VALUES (?, ?, ?, ?)`,
            [name, email, address, owner_id]
        );

        res.status(201).json({
            message: "Store added successfully"
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }
};

module.exports = {
    getDashboard,
    getAllUsers,
    addStore
};