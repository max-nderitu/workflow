import React, { useContext } from 'react';
import "./Overview.css";
import { Context } from '../../Context/Context';
import { FaChevronDown } from 'react-icons/fa'; // Optional: use this if you want a dropdown arrow
import { Link } from "react-router-dom";
import { IoMdAdd } from "react-icons/io";
import Flow from './Flow';
import PerformanceAnalytics from './Line';
import WorkflowTable from './Pass';

const Overview = () => {
  const { isActive, setisActive, selected, setSelected } = useContext(Context);
  const options =  ['7 days', '30 days', '90 days'];
   
  return (
    <div className='overviewPage'><div className="mergehead">
      <div className="headerse">
      <h1 className="c">Dashboard Overview</h1>
      <h2 className="subtopic">Monitor your workflows and system performance</h2>
      </div>
      <div className="main">
        <div className="dropdown">
          <div className="dropdown-btn" onClick={() => setisActive(!isActive)}>
            {selected}
            <FaChevronDown className="dropdown-icon" />
          </div>
          {isActive && (
            <div className='contents'>
              {options.map((option) => (
                <div key={option}onClick={() => {setSelected(option);setisActive(false);}}className='dropdown-item'>
                  {option}
                </div>
              ))}
            </div>
          )}
        </div><div className="btnclouse">
                <Link to="/workflow" className="clouse">
   <IoMdAdd /> New Workflow
</Link>
        </div>
  
      </div></div>
      <Flow/>
      <PerformanceAnalytics/>
      <WorkflowTable/>
    </div>
  );
};

export default Overview;

