import React, { useEffect, useState } from "react";
import axios from 'axios';
import { Link } from 'react-router-dom';

function See_questions() {
    const [titles, setTitles] = useState([]);

    useEffect(() => {
        axios.get('http://localhost:3001/homedoc/questions')
            .then(r => setTitles(r.data))
            .catch(err => console.log(err));
    }, []);

    return (
        <>
            <div className="d-flex justify-content-center align-items-center bg-secondary" style={{ minHeight: "100vh" }}>
                <div className="bg-white p-3 rounded w-25" style={{ minHeight: "100vh" }}>
                    <h2>Alege-ti chestionarul pe care vreti sa il vizualizati de la acest client</h2>
                    <form>
                        <div className="mb-3" style={{
                            display: "flex",
                            justifyContent: "center",
                            alignItems: "center",
                            height: "auto",
                        }}>
                            <ol>
                                {
                                    Array.isArray(titles) ? (
                                        titles.map((t, index) => (
                                            <li key={index}>
                                                <Link to={`/homedoc/user-details/${t}`}>
                                                    <button>See</button>
                                                </Link>
                                                <br />
                                                Title: {t}
                                            </li>
                                        ))
                                    ) : (
                                        <li>No titles available</li>
                                    )
                                }
                            </ol>
                        </div>
                    </form>
                </div>
                <Link to="/homedoc" className="btn btn-success">
                    Back
                </Link>
            </div>
        </>
    );
}

export default See_questions;
