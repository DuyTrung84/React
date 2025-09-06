// src/routes/publicRoutes.tsx

import Login from "../pages/Auth/Login";
import Register from "../pages/Auth/Register";


export const publicRoutes = [
    //   { path: "/", element: <Home /> },
    { path: "/register", element: <Register /> },
    { path: "/login", element: <Login /> },
];