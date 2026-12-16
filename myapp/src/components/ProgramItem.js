import React from 'react'
import "./ProgramItem.css";

export default function ProgramItem({ program }) {
    return (
        <div className="program-card">

            <h1>{program.icon}</h1>

            <h2>{program.title}</h2>

            <p>{program.description}</p>

        </div>
    )
}