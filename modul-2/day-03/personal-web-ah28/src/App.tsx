import { Outlet } from "react-router-dom"
import Navbar from "./components/ui/Navbar"

export default function App() {
  return (
    <main>
      <Navbar />
      <div>
        <Outlet />
      </div>
    </main>
  )
}