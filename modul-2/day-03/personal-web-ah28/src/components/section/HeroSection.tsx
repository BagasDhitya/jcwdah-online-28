import { Link } from "react-router-dom"

export default function HeroSection() {
    return (
        <section className="hero">
            <div className="container">
                <h1>Hi, I&apos;m a Full Stack Developer</h1>
                <p>
                    Building clean, maintainable web application with React, TypeScript, and modern frontend architecture.
                </p>
                <div style={{ display: "flex", gap: "12px", flexWrap: "wrap" }}>
                    <Link to={'/profile'} className="btn">View Profile & Skills</Link>
                </div>
            </div>
        </section>
    )
}
