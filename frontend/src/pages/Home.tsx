import { Link } from "react-router-dom"

function Home() {
    return (
        <div className="min-h-screen bg-zinc-950 text-white flex items-center justify-center flex-col">
            <p>Home Page</p>
            <Link to={'login'}>
                <button className="bg-zinc-900 py-0.5 px-3 rounded-lg border border-zinc-800 hover:bg-zinc-800">Login Button</button>
            </Link>
        </div>
    )
}

export default Home
