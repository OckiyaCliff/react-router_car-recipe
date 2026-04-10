import { Link, Outlet } from "react-router";

export default function Settings() {
    return (
        <div>
            <h1>Settings Page</h1>
            <p>This is the settings page.</p>
            <nav className="flex gap-4 mb-4">
                <Link to="app">App</Link>
                <Link to="discover">Discover</Link>
            </nav>
            <Outlet />
        </div>
    );
}
