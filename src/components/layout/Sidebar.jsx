import { useState } from "react";
import Select from "../pages/common/Select";
const Sidebar = () => {
  const [collapsed,setCollapsed]=useState(false)
  return (
    <>
      <div  className={`app_sidebar fixed-top bg-white  min-vh-100  px-2 py-3 gap-3 z-3 overflow-x-hidden ps-0 ${collapsed?"":'collapsed'}`}>
        <div className="app_sidebar-header d-flex justify-content-between align-items-center mb-4">
          <div className="app_sidebar-header-logo d-flex justify-content-center align-items-center ">
            <svg width="28" height="28">
                <use href="/icons.svg#icon-park-outline-dashboard-one"></use>
              </svg>
              <span className="fw-bold fs-5 app_sidebar-link--hidden">Sample system</span>
          </div>
          <div className=" app_sidebar-toggle d-none d-md-block">
            <Select size={"20px"} checked={collapsed}  onChange={(e) => setCollapsed(e.target.checked)} />
          </div>
        </div>
        <div className="app_sidebar-link  d-flex flex-column  mb-3 ">
          <ul className=" list-unstyled">
            <li className="app_sidebar-link-item rounded-end-5 py-1 mb-2 d-flex align-items-center gap-2 active">
              <svg width="28" height="28">
                <use href="/icons.svg#icon-park-outline-dashboard-one"></use>
              </svg>
              <a className=" text-dark  text-decoration-none app_sidebar-link--hidden">Link 1</a>
            </li>
            <li className="app_sidebar-link-item rounded-end-5 py-1 mb-2 d-flex align-items-center gap-2 ">
              <svg width="28" height="28">
                <use href="/icons.svg#icon-park-outline-dashboard-one"></use>
              </svg>
              <a className=" text-dark  text-decoration-none app_sidebar-link--hidden">Link 1</a>
            </li>
          </ul>
         
        </div>
      </div>
    </>
  );
};
export default Sidebar;
