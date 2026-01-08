import { Helmet } from "react-helmet-async";
import StatsBanner from "./StatsBanner";

const StatsContent = () => {
    return (
        <div>
            <Helmet>
                <title>Stats</title>
            </Helmet>
            <StatsBanner></StatsBanner>
        </div>
    )
};

export default StatsContent;