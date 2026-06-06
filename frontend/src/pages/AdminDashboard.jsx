import { useEffect, useState } from "react";
import axios from "../services/api";

function AdminDashboard() {

    const [dashboard, setDashboard] = useState({
        totalUsers: 0,
        totalStores: 0,
        totalRatings: 0
    });

    const [users, setUsers] = useState([]);

    useEffect(() => {

        fetchDashboard();
        fetchUsers();

    }, []);

    const fetchDashboard = async () => {

        try {

            const response = await axios.get(
                "/admin/dashboard"
            );

            setDashboard(response.data);

        } catch (error) {

            console.log(error);
        }
    };

    const fetchUsers = async () => {

        try {

            const response = await axios.get(
                "/admin/users"
            );

            setUsers(response.data);

        } catch (error) {

            console.log(error);
        }
    };
    const handleLogout = () => {

    localStorage.clear();

    window.location.href = "/";
};

    return (

        <div className="container mt-5">
            <div className="d-flex justify-content-between mb-3">

    <h2>Dashboard</h2>

    <button
        className="btn btn-danger"
        onClick={handleLogout}
    >
        Logout
    </button>

</div>

            <h2 className="mb-4">
                Admin Dashboard
            </h2>

            <div className="row mb-4">

                <div className="col-md-4">

                    <div className="card p-3">

                        <h5>Total Users</h5>

                        <h3>
                            {dashboard.totalUsers}
                        </h3>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card p-3">

                        <h5>Total Stores</h5>

                        <h3>
                            {dashboard.totalStores}
                        </h3>

                    </div>

                </div>

                <div className="col-md-4">

                    <div className="card p-3">

                        <h5>Total Ratings</h5>

                        <h3>
                            {dashboard.totalRatings}
                        </h3>

                    </div>

                </div>

            </div>

            <h4>Users List</h4>

            <table className="table table-bordered">

                <thead>

                    <tr>

                        <th>Name</th>
                        <th>Email</th>
                        <th>Role</th>

                    </tr>

                </thead>

                <tbody>

                    {
                        users.map((user) => (

                            <tr key={user.id}>

                                <td>{user.name}</td>

                                <td>{user.email}</td>

                                <td>{user.role}</td>

                            </tr>
                        ))
                    }

                </tbody>

            </table>

        </div>
    );
}

export default AdminDashboard;