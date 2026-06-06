
import { useEffect, useState } from "react";
import axios from "../services/api";

function StoreList() {

    const [stores, setStores] = useState([]);
    const [search, setSearch] = useState("");

    useEffect(() => {

        fetchStores();

    }, []);

    const fetchStores = async () => {

        try {

            const response = await axios.get(
                "/stores"
            );

            setStores(response.data);

        } catch (error) {

            console.log(error);
        }
    };

    const submitRating = async (
        storeId,
        rating
    ) => {

        try {

            await axios.post(
                "/ratings",
                {
                    user_id: Number(
                        localStorage.getItem(
                            "userId"
                        )
                    ),
                    store_id: storeId,
                    rating
                }
            );

            alert(
                "Rating Submitted Successfully"
            );

        } catch (error) {

            alert(
                error.response?.data?.message ||
                "Rating Failed"
            );
        }
    };

    const handleLogout = () => {

        localStorage.clear();

        window.location.href = "/";
    };

    return (

        <div className="container mt-5">

            <div className="d-flex justify-content-between mb-3">

                <h2>Stores Dashboard</h2>

                <button
                    className="btn btn-danger"
                    onClick={handleLogout}
                >
                    Logout
                </button>

            </div>

            <input
                type="text"
                className="form-control mb-3"
                placeholder="Search by Store Name or Address"
                value={search}
                onChange={(e) =>
                    setSearch(e.target.value)
                }
            />

            <table className="table table-bordered">

                <thead>

                    <tr>

                        <th>Name</th>
                        <th>Address</th>
                        <th>Rate Store</th>

                    </tr>

                </thead>

                <tbody>

                    {
                        stores
                            .filter((store) =>
                                store.name
                                    .toLowerCase()
                                    .includes(
                                        search.toLowerCase()
                                    ) ||
                                store.address
                                    .toLowerCase()
                                    .includes(
                                        search.toLowerCase()
                                    )
                            )
                            .map((store) => (

                                <tr key={store.id}>

                                    <td>
                                        {store.name}
                                    </td>

                                    <td>
                                        {store.address}
                                    </td>

                                    <td>

                                        <select
                                            className="form-select"
                                            onChange={(e) =>
                                                submitRating(
                                                    store.id,
                                                    e.target.value
                                                )
                                            }
                                        >

                                            <option value="">
                                                Rate
                                            </option>

                                            <option value="1">
                                                1
                                            </option>

                                            <option value="2">
                                                2
                                            </option>

                                            <option value="3">
                                                3
                                            </option>

                                            <option value="4">
                                                4
                                            </option>

                                            <option value="5">
                                                5
                                            </option>

                                        </select>

                                    </td>

                                </tr>
                            ))
                    }

                </tbody>

            </table>

        </div>
    );
}

export default StoreList;

