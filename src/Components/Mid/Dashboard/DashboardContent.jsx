import { Outlet } from "react-router-dom";
import DashboardBanner from "./DashboardBanner";
import { Helmet } from "react-helmet-async";

const DashboardContent = () => {
    return (
        <div>
            <Helmet>
                <title>Dashboard</title>
            </Helmet>
            <DashboardBanner></DashboardBanner>
            <Outlet></Outlet>
        </div>
    );
};

export default DashboardContent;