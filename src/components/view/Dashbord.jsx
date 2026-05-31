import React from "react";
import SideBar from "../dashboard/SideBar";
import TopBar from "../dashboard/TopBar";
import Cntent from "../dashboard/Cntent";

const Dashbord = () => {
  return (
    <div className="max-w-488 w-full mx-auto ">
      <div className="h-screen flex overflow-hidden ">
        <SideBar />
        <div className="grow flex flex-col">
          <TopBar />
          <div className=" md:p-7.5 h-175 grow overflow-y-auto ">
            <Cntent />
          </div>
        </div>
      </div>
    </div>
  );
};

export default Dashbord;
