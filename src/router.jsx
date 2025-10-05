// import {createBrouserRouter} from "react-router-dom"
import { createBrowserRouter } from "react-router-dom"
import Home from "./pages/Home"
import About from "./pages/About"
import Contact from "./pages/contact"
import Norfound from "./pages/Norfound"
import Layout from "./components/layout/layout"
import Active from "./pages/Active"
import Wait from "./pages/wait"



const myRouter = createBrowserRouter([
    {
        path: "/",
        element: <Layout />,
        children: [
            {
                path: "",
                element: <Home />
            },
            {
                path: "/about",
                element: <About />
            },
            {
                path: "/Contact",
                element: <Contact />
            },
            {
                path: "*",
                element: <Norfound />
            },
            {
                path: "/active",
                element: <Active/>
            },
            {
                path: "/wait",
                element: <Wait/>
            },

        ]
    },

])

export default myRouter