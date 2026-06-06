import { useEffect, useState } from "react";
import axios from "../services/api";

function OwnerDashboard() {

    const [dashboard, setDashboard] = useState({
        averageRating: 0,
        users: []
    });

    useEffect(() => {

        fetchDashboard();

    }, []);

    const fetchDashboard = async () => {

    try {

        const ownerId = localStorage.getItem(
            "userId"
        );

        const response = await axios.get(
            `/owner/dashboard/${ownerId}`
        );

        setDashboard(response.data);

    } catch (error) {

        console.log(error);

        alert(
            "Failed to load dashboard"
        );
    }
};

    const handleLogout = () => {

        localStorage.clear();

        window.location.href = "/";
    };

    return (

        <div className="container mt-5">

            <div className="d-flex justify-content-between mb-4">

                <h2>Store Owner Dashboard</h2>

                <button
                    className="btn btn-danger"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>

            <div className="card p-3 mb-4">

                <h4>Average Rating</h4>

                <h2>
                    {dashboard.averageRating}
                </h2>

            </div>

            <h4>Users Who Rated</h4>

            <table className="table table-bordered">

                <thead>

                    <tr>

                        <th>User Name</th>
                        <th>Email</th>
                        <th>Store Name</th>
                        <th>Rating</th>

                    </tr>

                </thead>

                <tbody>

                    {
                        dashboard.users.map(
                            (user) => (

                            <tr key={user.id}>

                                <td>
                                    {user.name}
                                </td>

                                <td>
                                    {user.email}
                                </td>

                                <td>
                                    {user.storeName}
                                </td>

                                <td>
                                    {user.rating}
                                </td>

                            </tr>
                        ))
                    }

                </tbody>

            </table>

        </div>
    );
}

export default OwnerDashboard;