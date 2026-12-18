import Cinema from "./components/Cinema/Cinema";

const movies = [
    {
        id: 1,
        name: "Inception",
        genre: "Sci-Fi",
        rejissor: "Christopher Nolan",
        imdb: 8.8,
        finance: 160000000,
        description: "A thief enters people's dreams.",
        img: "https://images.unsplash.com/photo-1489599849927-2ee91cede3ba"
    },
    {
        id: 2,
        name: "Interstellar",
        genre: "Adventure",
        rejissor: "Christopher Nolan",
        imdb: 8.7,
        finance: 165000000,
        description: "A journey through space.",
        img: "https://images.unsplash.com/photo-1536440136628-849c177e76a1"
    },
    {
        id: 3,
        name: "Avatar",
        genre: "Fantasy",
        rejissor: "James Cameron",
        imdb: 7.9,
        finance: 237000000,
        description: "A story about another planet.",
        img: "https://images.unsplash.com/photo-1485846234645-a62644f84728"
    }
];

const cinema = {
    name: "Cinema City",
    address: "Baku, Azerbaijan",
    rating: 9.8
};

export default function App() {

    return (
        <div>
            <Cinema
                cinema={cinema}
                movies={movies}
            />
        </div>
    );
}