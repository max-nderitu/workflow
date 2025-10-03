import React, { useContext,useState } from 'react';
import "./Analytics.css";
import { Context } from '../../Context/Context';
import { FaChevronDown } from 'react-icons/fa'; // Optional: use this if you want a dropdown arrow
import { Link } from "react-router-dom";
import { CiImport } from "react-icons/ci";

import { LuWorkflow } from "react-icons/lu";
import { FaArrowTrendUp } from "react-icons/fa6";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { FiClock } from "react-icons/fi";
import { AiOutlineTeam } from "react-icons/ai";
import Performance from './Performance';
import AnalticFlow1 from './AnalyticFlow';
import ErrorDashboard from './Website';
import Usage1 from './Usage';





const Analytics= () => {
  const { isActive, setisActive, selected, setSelected } = useContext(Context);
  const options = ['Last 7 days', 'Last 30 days', 'Last 90 days','Last year']; 
  const [activeTab, setActiveTab] = useState("Performance");
  const renderActiveTab = () => {
    
    switch (activeTab) {
      case "Performance":
        return <Performance/>;
      case "Workflows":
        return <AnalticFlow1/>;
      case "Error Analysis":
        return <ErrorDashboard/>;
        case "Usage Pattern":
        return <Usage1/>;
      default:
        return <Performance/>
    }
  };
   
  return (
    <div className='analyticsPage'><div className="cut">
      <div className="mergehead1">
      <div className="headerse1">
      <h1 className="c1">Analytics</h1>
      <h2 className="subtopic1">Monitor performance and gain insights into your workflows</h2>
      </div>
      <div className="main1">
        <div className="dropdown1">
          <div className="dropdown-btn1" onClick={() => setisActive(!isActive)}>
            {selected}
            <FaChevronDown className="dropdown-icon1" />
          </div>
          {isActive && (
            <div className='contents1'>
              {options.map((option) => (
                <div key={option}onClick={() => {setSelected(option);setisActive(false);}}className='dropdown-item1'>
                  {option}
                </div>
              ))}
            </div>
          )}
        </div><div className="btnclouse1">
                <Link to="" className="clouse1">
   <CiImport /> Export
</Link>
        </div>
  
      </div></div>
         <div className="parttwo">
              <section className="idone">
                  <div className="section1">
                      <div className="num"><LuWorkflow size={24} className='iconhome'/><div className="sup"><div className="cam"><FaArrowTrendUp size={12} className='flowicon' /></div> <p className="com">+12%</p></div></div>
                  <div className="numone"><p className="hone">237</p><p className="htwo">Total Workflows</p></div>
                  </div>
              </section>
              <section className="idtwo">
                  <div className="section2">
                      <div className="num"> <IoMdCheckmarkCircleOutline size={24} className='iconhome' /><div className="sup"><div className="cam"><FaArrowTrendUp size={12} className='flowicon' /></div> <p className="com">+0.3%</p></div></div>
                  <div className="numone"><p className="hone">98.7%</p><p className="htwo">Success Rate</p></div>
                  </div>
              </section>
              <section className="idthree">
                  <div className="section3">
                      <div className="num"><FiClock  size={24} className='iconhome' /><div className="sup"><div className="cam"><FaArrowTrendUp size={12}className='flowicon' /></div> <p className="com">-2.1s</p></div></div>
                  <div className="numone"><p className="hone">38s</p><p className="htwo">Avg Response</p></div>
                  </div>
              </section>
               <section className="idfour">
                  <div className="section4">
                      <div className="num"><AiOutlineTeam size={24} className='iconhome' /><div className="sup"><div className="cam"><FaArrowTrendUp size={12}className='flowicon' /></div> <p className="com">+8.2%</p></div></div>
                  <div className="numone"><p className="hone">1,423</p><p className="htwo">Active Users</p></div>
                  </div>
              </section>
            </div></div>
      <div className="tab-menu">
        {["Performance", "Workflows", "Error Analysis","Usage Pattern"].map((tab) => (
          <button
            key={tab}
            className={`tab-button ${activeTab === tab ? "active" : ""}`}
            onClick={() => setActiveTab(tab)}
          >
            {tab}
          </button>
        ))}
      </div>
      
    </div>
  );
};

export default Analytics;