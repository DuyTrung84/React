// src/routes/index.tsx
import { useRoutes } from "react-router-dom";

import { publicRoutes } from "./publicRoutes";
import PrivateRoute from "./privateRoutes";
import { lazy, Suspense } from "react";
import Report from "../pages/Dashboard/Report";
import AccountStaff from "../pages/Dashboard/AccountStaff";
import { Spin } from "antd";

const LayoutDashboard = lazy(() => import("../layouts/Dashboard/index"));
const HomeDashboard = lazy(() => import("../pages/Dashboard/Home"));

const AppRouter = () => {
    const routes = [
        ...publicRoutes,
        {
            path: "/",
            element: (
                // <PrivateRoute>
                <Suspense fallback={<Spin spinning={true} delay={3}>Loading...</Spin>}>
                    <LayoutDashboard />
                </Suspense>
                // </PrivateRoute>
            ),
            children: [
                {
                    index: true, // /dashboard
                    path: "dashboard",
                    element: (
                        <Suspense fallback={<div>Loading...</div>}>
                            <HomeDashboard />
                        </Suspense>
                    ),
                },
                { path: "report-management", element: <Report /> },
                { path: "account-staff", element: <AccountStaff /> },
                { path: "*", element: <div>404 - Not Found</div> },
            ]
        }
    ];

    return useRoutes(routes);
};

export default AppRouter;
