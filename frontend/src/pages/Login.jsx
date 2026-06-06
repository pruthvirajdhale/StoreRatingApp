import { useState } from "react";
import axios from "../services/api";

function Login() {

    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");

    const handleLogin = async (e) => {
    e.preventDefault();

    try {

        const response = await axios.post(
            "/auth/login",
            {
                email,
                password
            }
        );

        alert("Login Successful");

        console.log(response.data);

        localStorage.setItem(
            "token",
            response.data.token
        );

        localStorage.setItem(
            "role",
            response.data.role
        );
        localStorage.setItem(
    "userId",
    response.data.userId
);
        if (response.data.role === "ADMIN") {

            window.location.href = "/admin";

        } else if (
            response.data.role === "STORE_OWNER"
        ) {

            window.location.href = "/owner";

        } else {

            window.location.href = "/stores";
        }

    } catch (error) {

        alert(
            error.response?.data?.message ||
            "Login Failed"
        );
    }
};
    return (
        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-4">

                    <div className="card p-4">

                        <h2 className="text-center mb-4">
                            Login
                        </h2>

                        <form onSubmit={handleLogin}>

                            <input
                                className="form-control mb-3"
                                type="email"
                                placeholder="Email"
                                value={email}
                                onChange={(e) =>
                                    setEmail(e.target.value)
                                }
                                required
                            />

                            <input
                                className="form-control mb-3"
                                type="password"
                                placeholder="Password"
                                value={password}
                                onChange={(e) =>
                                    setPassword(e.target.value)
                                }
                                required
                            />

                            <button
                                className="btn btn-primary w-100"
                            >
                                Login
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Login;