import {createBrowserRouter} from "react-router-dom";
import Login from "./features/auth/pages/login";
import Register from "./features/auth/pages/register";
import "./features/shared/global.scss"
import CreatePost from './features/post/pages/CreatePost'

import Feed from "./features/post/pages/feed"

 export const router = createBrowserRouter([
    {
        path: "/login",
        element: <Login />
    },
    {
        path: "/register",
        element: <Register />

    },
    {
        path: "/",
        element: <Feed />
    },
    {
        path: "/Create-Post",
        element:<CreatePost />
    }
])