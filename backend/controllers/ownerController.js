const db = require("../config/db");

const getOwnerDashboard = async (req, res) => {
    try {

        // For now, pass owner_id in URL
        const { ownerId } = req.params;

        // Average Rating
        const [[avgRating]] = await db.query(
            `SELECT AVG(r.rating) AS averageRating
             FROM ratings r
             JOIN stores s ON r.store_id = s.id
             WHERE s.owner_id = ?`,
            [ownerId]
        );

        // Users who rated the owner's stores
        const [users] = await db.query(
            `SELECT u.id,
                    u.name,
                    u.email,
                    r.rating,
                    s.name AS storeName
             FROM ratings r
             JOIN users u ON r.user_id = u.id
             JOIN stores s ON r.store_id = s.id
             WHERE s.owner_id = ?`,
            [ownerId]
        );

        res.status(200).json({
            averageRating: avgRating.averageRating || 0,
            users
        });

    } catch (error) {

        console.log(error);

        res.status(500).json({
            message: "Server Error"
        });

    }
};

module.exports = {
    getOwnerDashboard
};