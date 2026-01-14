import React from "react";
import { Outlet } from "react-router-dom";

export default function MasterLayout() {
  return (
  <div className="d-flex">
    <div className="border-0"></div>
    
    <div className="w-100">
      
      
      <Outlet/>
    </div>
  </div>);
}