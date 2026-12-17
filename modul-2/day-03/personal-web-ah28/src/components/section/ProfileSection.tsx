import Card from "../ui/Card"

export default function ProfileSection() {
    return (
        <section className="section">
            <h2 className="section-title">Profile</h2>
            <Card
                title="About Me"
                description="A software developer focused on creating 
                reliable user interface and scalable web systems. 
                Passionate about teaching clean fundamentals, strong typing, 
                and practical problem-solving."
            />
        </section>
    )
}
