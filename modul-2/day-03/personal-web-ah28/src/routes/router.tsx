import { createBrowserRouter } from "react-router-dom";
import App from "../App";
import MainPage from "../pages/MainPage";
import ProfilePage from "../pages/ProfilePage";
import CounterDemoPage from "../pages/CounterDemoPage";

export const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
        children: [
            {
                index: true,
                element: <MainPage />
            },
            {
                path: "profile",
                element: <ProfilePage />
            },
            {
                path: "demo-counter",
                element: <CounterDemoPage />
            }
        ]
    }
])