import React from 'react';
import { NavLink } from 'react-router-dom';
import "./NavAnalytics.css";

const NavAnalytics = () => {
  return (
    <div className='navworkflow1'>
      <NavLink to="/perfomance" className={({ isActive }) => isActive ? "navwork1 active" : "navwork1"}>Perfomance</NavLink>
      <NavLink to="/workload" className={({ isActive }) => isActive ? "navwork1 active" : "navwork1"}>WorkFlows</NavLink>
      <NavLink to="/erroranalysis" className={({ isActive }) => isActive ? "navwork1 active" : "navwork1"}>Error Analysis</NavLink>
      <NavLink to="/usagepattern" className={({ isActive }) => isActive ? "navwork1 active" : "navwork1"}>Usage Pattern</NavLink>
    </div>
  );
};

export default NavAnalytics;

