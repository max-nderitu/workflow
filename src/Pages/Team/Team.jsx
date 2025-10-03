import React, { useState,useContext } from 'react';
import "./Team.css";
import { IoSettingsOutline } from "react-icons/io5"; // Optional: use this if you want a dropdown arrow
import { Link } from "react-router-dom";
import { IoIosPersonAdd } from "react-icons/io";
import { Context } from '../../Context/Context';
import { CiSearch } from "react-icons/ci";
import Roles from './Role';
import Members from "./Member";

import Invitation from "./Invitation";





const Team= () => {
   const{find,setFind}=useContext(Context);
    const [activeTab, setActiveTab] = useState("Team Member");
  const renderActiveTab = () => {
    
    switch (activeTab) {
      case "Team Member":
        return <Members/>;
      case "Roles & Preference":
        return <Roles/>;
      case "Invitation":
        return <Invitation/>;
      default:
        return <Members/>;
    }
  };

  return (
    <div className='teamPage'><div className="dut">
        <div className="mergehead2">
      <div className="headerse2">
      <h1 className="c2">Team</h1>
      <h2 className="subtopic2">Manage your team members and their permissions</h2>
      </div>
      <div className="main2">
        <div className="dropdown2">
        <Link className="citam"><IoSettingsOutline/>Settings</Link>
        </div><div className="btnclouse2">
                <Link to="" className="clouse2">
   <IoIosPersonAdd /> Invite Member
</Link>
        </div>
  
      </div></div>
      <div className="fine2">
       <CiSearch  className="sea"size={17} />
        <input type='text'className='finebtn'value={find} placeholder='Search team members....'autoComplete='off'onChange={(event)=>{setFind(event.target.value)}}/> 
       </div></div>
       <div className="tab-menu">
        {["Team Member", "Invitation", "Roles & Preference"].map((tab) => (
          <button
            key={tab}
            className={`tab-button ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>

      <div className="tab-content">{renderActiveTab()}</div>
      
    </div>
  );
};

export default Team;


