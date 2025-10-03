import React,{useState} from 'react';
import { Link } from 'react-router-dom';
import"./Workflow.css"
import { IoMdAdd } from "react-icons/io";
import { CiFilter } from "react-icons/ci";
import { FaCircle } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";

import { useContext } from 'react';
import { Context } from '../../Context/Context';
import'./Workflow.css'
import NoTemplates from "./NoTemplate";
import WorkflowTable from "./Recent";
import AllWorkflows from "./AllWorkflows";

const Workflow = () => {
  const{find,setFind}=useContext(Context);
  const [activeTab, setActiveTab] = useState("All Workflow");

  const renderActiveTab = () => {
    
    switch (activeTab) {
      case "All Workflow":
        return <AllWorkflows/>;
      case "Recent Runs":
        return <WorkflowTable/>;
      case "Templates":
        return <NoTemplates/>;
      default:
        return <AllWorkflows/>;
    }
  };

  return (
    <div className='workflowPage'><div className="disper">
      <div className="h1">  <div className="headerse">
      <h1 className="c">Workflows</h1>
      <h2 className="subtopic">Manage and monitor your automation workflows</h2>
      </div>
               <div className="main">
                 <div className="btnclose">
                  <button disabled="disabled" className='workbtn'><CiFilter size={20} className='filterCap' />Filter</button>
                 <Link to="/workflow" className="close">  <IoMdAdd /> New Workflow </Link>
                 </div>    </div>
  
               </div>
                <div className="hes">
                  <div className="jump">
                      <div className="fine">
                         <CiSearch  className="sea"size={17} />
                              <input type='text'className='finebtn'value={find} placeholder='Select workflows....'autoComplete='off'onChange={(event)=>{setFind(event.target.value)}}/> 
                                 </div>
                                 <div className="circle">
                                  <div className="ic1"><FaCircle size={8} className='cgreen'/>4 Active</div> 
                                  <div className="ic2"><FaCircle size={8} className='cyellow' />1 Paused</div> 
                                   <div className="ic3"><FaCircle size={8} className='cred'/>1 Error</div>
                                 </div>
               
                                </div></div>
                                 <div className="tab-menu">
        {["All Workflow", "Recent Runs", "Templates"].map((tab) => (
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
     
   
    </div>
  );
}

export default Workflow;
