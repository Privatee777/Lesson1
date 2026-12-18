import React, { useState, useEffect } from 'react';
import "./Cinema.css";

export default function Cinema(props) {

    const [feedbacks, setFeedbacks] = useState(() => {
        const savedFeedbacks = localStorage.getItem("feedbacks");

        return savedFeedbacks ? JSON.parse(savedFeedbacks) : [];
    });

    const [newFeedback, setNewFeedback] = useState("");

    useEffect(() => {
        localStorage.setItem("feedbacks", JSON.stringify(feedbacks));
    }, [feedbacks]);

    function addFeedback() {
        if (newFeedback.trim() === "") return;

        setFeedbacks([...feedbacks, newFeedback]);

        setNewFeedback("");
    }

    function deleteFeedback(index) {
        const updatedFeedbacks = feedbacks.filter(
            (feedback, i) => i !== index
        );

        setFeedbacks(updatedFeedbacks);
    }

    if (props.movies.length === 0) {
        return <h1>No Movies Found</h1>;
    }

    return (
        <div className="cinema-container">

            <header className="cinema-header">
                <h1>🎬 {props.cinema.name}</h1>
                <p>{props.cinema.address}</p>
                <h3>⭐ Rating: {props.cinema.rating}</h3>
            </header>

            <h1 className="section-title">Our Movies</h1>

            <div className="movies-container">

                {
                    props.movies.map((movie) => (
                        <div className="movie-box" key={movie.id}>

                            <img
                                src={movie.img}
                                alt={movie.name}
                            />

                            <div className="movie-info">

                                <h2>{movie.name}</h2>

                                <p>
                                    <b>Genre:</b> {movie.genre}
                                </p>

                                <p>
                                    <b>Director:</b> {movie.rejissor}
                                </p>

                                <p className="imdb">
                                    ⭐ IMDb: {movie.imdb}
                                </p>

                                <p>
                                    <b>Finance:</b> {movie.finance}$
                                </p>

                                <p>{movie.description}</p>

                            </div>

                        </div>
                    ))

                }

            </div>

            <h1 className="section-title">Cinema Feedbacks</h1>

            <div className="feedback-input">

                <input
                    type="text"
                    placeholder="Write your feedback..."
                    value={newFeedback}
                    onChange={(e) => setNewFeedback(e.target.value)}
                />

                <button onClick={addFeedback}>
                    Send
                </button>

            </div>

            <div className="feedback-container">

                {
                    feedbacks.length === 0 ? (
                        <h3>No feedbacks yet</h3>
                    ) : (

                        feedbacks.map((feedback, index) => (
                            <div className="feedback" key={index}>

                                <p>⭐ {feedback}</p>

                                <button
                                    className="delete-btn"
                                    onClick={() => deleteFeedback(index)}
                                >
                                    Delete
                                </button>

                            </div>
                        ))

                    )
                }

            </div>

        </div>
    );
}