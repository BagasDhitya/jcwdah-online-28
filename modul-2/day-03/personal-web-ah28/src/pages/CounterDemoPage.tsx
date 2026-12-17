import { useState } from "react"
import Card from "../components/ui/Card"

export default function CounterDemoPage() {

    const [reactCount, setReactCount] = useState<number>(0)

    // reactCount -> menampilkan hasil
    // setReactCount -> mengkontrol hasil (increment atau decrement)

    function handleIncrement() {
        setReactCount(reactCount + 1)
    }

    function handleDecrement() {
        if (reactCount <= 0) {
            alert("Cannot be negative number")
        } else {
            setReactCount(reactCount - 1)
        }
    }

    return (
        <div className="container section">
            <h2 className="section-title">Counter Demo React</h2>
            <div className="grid">
                <Card
                    title="React useState"
                    description="Update states via setReactCount, prompting React to reconcile and update the UI automatically"
                >
                    <div className="counter-value">Initial Value: {reactCount}</div>
                    <button type="button" className="btn" onClick={handleIncrement}>Increment</button>
                    <button type="button" className="btn" onClick={handleDecrement}>Decrement</button>
                </Card>
            </div>
        </div>
    )
}
