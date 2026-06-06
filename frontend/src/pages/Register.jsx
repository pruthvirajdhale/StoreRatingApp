import { useState } from "react";
import axios from "../services/api";

function Register() {

    const [formData, setFormData] = useState({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
        address: "",
        role: "USER"
    });

    const handleChange = (e) => {

        setFormData({
            ...formData,
            [e.target.name]: e.target.value
        });
    };

    const passwordRules = {
        length: formData.password.length >= 8,
        uppercase: /[A-Z]/.test(formData.password),
        lowercase: /[a-z]/.test(formData.password),
        number: /[0-9]/.test(formData.password),
        special: /[!@#$%^&*(),.?":{}|<>]/.test(formData.password)
    };

    const passwordsMatch =
        formData.password === formData.confirmPassword &&
        formData.confirmPassword !== "";

    const handleSubmit = async (e) => {

        e.preventDefault();

        if (!passwordsMatch) {

            return alert(
                "Passwords do not match"
            );
        }

        if (
            !Object.values(
                passwordRules
            ).every(Boolean)
        ) {

            return alert(
                "Password criteria not met"
            );
        }

        try {

            await axios.post(
                "/auth/register",
                {
                    name: formData.name,
                    email: formData.email,
                    password: formData.password,
                    address: formData.address,
                    role: formData.role
                }
            );

            alert(
                "Registration Successful"
            );
                window.location.href = "/";
            setFormData({
                name: "",
                email: "",
                password: "",
                confirmPassword: "",
                address: "",
                role: "USER"
            });

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Registration Failed"
            );
        }
    };

    return (

        <div className="container mt-5">

            <div className="row justify-content-center">

                <div className="col-md-5">

                    <div className="card p-4">

                        <h2 className="text-center mb-4">
                            Register
                        </h2>

                        <form onSubmit={handleSubmit}>

                            <input
                                className="form-control mb-3"
                                type="text"
                                name="name"
                                placeholder="Full Name"
                                value={formData.name}
                                onChange={handleChange}
                                required
                            />

                            <input
                                className="form-control mb-3"
                                type="email"
                                name="email"
                                placeholder="Email"
                                value={formData.email}
                                onChange={handleChange}
                                required
                            />

                            <input
                                className="form-control mb-3"
                                type="password"
                                name="password"
                                placeholder="Password"
                                value={formData.password}
                                onChange={handleChange}
                                required
                            />

                            <input
                                className="form-control mb-3"
                                type="password"
                                name="confirmPassword"
                                placeholder="Re-enter Password"
                                value={formData.confirmPassword}
                                onChange={handleChange}
                                required
                            />

                            <div className="mb-3">

                                <small style={{
                                    color:
                                        passwordRules.length
                                            ? "green"
                                            : "red"
                                }}>
                                    • Minimum 8 characters
                                </small>

                                <br />

                                <small style={{
                                    color:
                                        passwordRules.uppercase
                                            ? "green"
                                            : "red"
                                }}>
                                    • One uppercase letter
                                </small>

                                <br />

                                <small style={{
                                    color:
                                        passwordRules.lowercase
                                            ? "green"
                                            : "red"
                                }}>
                                    • One lowercase letter
                                </small>

                                <br />

                                <small style={{
                                    color:
                                        passwordRules.number
                                            ? "green"
                                            : "red"
                                }}>
                                    • One number
                                </small>

                                <br />

                                <small style={{
                                    color:
                                        passwordRules.special
                                            ? "green"
                                            : "red"
                                }}>
                                    • One special character
                                </small>

                                <br />

                                <small style={{
                                    color:
                                        passwordsMatch
                                            ? "green"
                                            : "red"
                                }}>
                                    • Passwords match
                                </small>

                            </div>

                            <input
                                className="form-control mb-3"
                                type="text"
                                name="address"
                                placeholder="Address"
                                value={formData.address}
                                onChange={handleChange}
                                required
                            />

                            <button
                                className="btn btn-success w-100"
                                type="submit"
                            >
                                Register
                            </button>

                        </form>

                    </div>

                </div>

            </div>

        </div>
    );
}

export default Register;