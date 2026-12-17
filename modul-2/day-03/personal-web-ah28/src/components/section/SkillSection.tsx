import Card from "../ui/Card"

interface SkillItem {
    name: string
    detail: string
}

const SKILLS: SkillItem[] = [
    {
        name: "React & TypeScript",
        detail: "Component-based UI architecture, props, hooks, and strict typing."
    },
    {
        name: "React Router DOM",
        detail: "Client-side routing with createBrowserRouter and smooth navigation."
    },
    {
        name: "CSS & Layout Systems",
        detail: "Clean external stylesheets using CSS variables, Flexbox, and Grid."
    }
]

export default function SkillSection() {
    return (
        <section className="section">
            <h2 className="section-title">Skills</h2>
            <div className="grid">
                {SKILLS.map((skill: SkillItem) => (
                    <Card
                        key={skill.name}
                        title={skill.name}
                        description={skill.detail}
                    />
                ))}
            </div>
        </section>
    )
}
