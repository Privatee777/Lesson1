import Navi from "./components/Navi";
import ProgramItem from "./components/ProgramItem";
import "./App.css";

let programs = [
  {
    id: 1,
    title: "Training",
    description: "Improve your technique with professional coaches.",
    icon: "🎾"
  },
  {
    id: 2,
    title: "Community",
    description: "Meet other tennis lovers and play together.",
    icon: "👥"
  },
  {
    id: 3,
    title: "Tournaments",
    description: "Join club tournaments and challenge yourself.",
    icon: "🏆"
  }
];

export default function App() {
  return (
    <section className="app">

      <Navi />

      <div className="hero">
        <div className="hero-content">
          <h1>Welcome to<br />Tennis Club</h1>

          <p>
            Play, train and improve your tennis skills
            <br />
            with our friendly community.
          </p>

          <button>Join the Club</button>
        </div>
      </div>

      <div className="programs">
        {
          programs.map((program) => (
            <ProgramItem
              key={program.id}
              program={program}
            />
          ))
        }
      </div>

      <footer>
        © 2025 Tennis Club. All rights reserved.
      </footer>

    </section>
  );
}