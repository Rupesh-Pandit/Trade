import React from "react";
import { Route, Routes, Outlet } from "react-router-dom";

import Apps from "./Apps";
import Funds from "./Funds";
import Holdings from "./Holdings";
import Orders from "./Orders";
import Positions from "./Positions";
import Summary from "./Summary";
import WatchList from "./WatchList";
import EditOrder from "./EditOrder";
import NotfoundPage from "./NotfoundPage";

import { GeneralContextProvider } from "./GeneralContext";

const DashboardLayout = () => {
  return (
    <div className="dashboard-container">
      <GeneralContextProvider>
        <WatchList />
      </GeneralContextProvider>

      <div className="content">
        <Outlet />
      </div>
    </div>
  );
};

const Dashboard = () => {
  return (
    <Routes>
      <Route element={<DashboardLayout />}>
        <Route path="/" element={<Summary />} />
        <Route path="/orders" element={<Orders />} />
        <Route path="/holdings" element={<Holdings />} />
        <Route path="/positions" element={<Positions />} />
        <Route path="/funds" element={<Funds />} />
        <Route path="/apps" element={<Apps />} />
        <Route path="/edit/:id" element={<EditOrder />} />
      </Route>

      <Route path="*" element={<NotfoundPage />} />
    </Routes>
  );
};

export default Dashboard;