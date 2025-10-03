import React from 'react';
import { Link } from 'react-router-dom';
import"./Header.css"
import { LuHouse } from "react-icons/lu";
import { GoWorkflow } from "react-icons/go";
import { IoBarChartSharp } from "react-icons/io5";
import { PiCylinderLight } from "react-icons/pi";
import { AiOutlineTeam } from "react-icons/ai";
import { IoSettingsOutline } from "react-icons/io5";
import { useContext } from 'react';
import { Context } from '../../Context/Context';
import { CiSearch } from "react-icons/ci";
import { BsArrowRight } from "react-icons/bs";
const Header = () => {
 const{find,setFind}=useContext(Context)
  return (
    <div className='header'>
     <div className="headnav">
       <div className="find"><CiSearch  className="sea"size={17} />
             <input type='text'className='findbtn'value={find} placeholder='Search workflows,logs....'autoComplete='off'onChange={(event)=>{setFind(event.target.value)}}/>
              <BsArrowRight size={20} /> 
               </div>
               

       <Link to="/" className="navHeader"><LuHouse  className='iconHome'/>Overview</Link>
       <Link to="/workflow" className="navHeader"><GoWorkflow className='iconHome' />Workflow</Link>
       <Link  to="/analytics"className="navHeader"><IoBarChartSharp className='iconHome'/>Analytics</Link>
       <Link to="/templates" className="navHeader"><PiCylinderLight className='iconHome'/>Templates</Link>
       <Link to="/team" className="navHeader"><AiOutlineTeam className='iconHome'/>Team</Link>
       <Link to="/setting" className="navHeader"><IoSettingsOutline className='iconHome' />Settings</Link>
     </div>
       
    </div>
  );
}

export default Header;
