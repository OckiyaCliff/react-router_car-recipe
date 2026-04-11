import "./header.css";

export default function Header({ children }: { children: React.ReactNode }) {
    return <h1 className="header">{children}</h1>;
}