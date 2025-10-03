import React, { useContext } from 'react';
import { CiSearch } from "react-icons/ci";
import { CiBellOn } from "react-icons/ci";
import'./Navbar.css'
import { Context } from '../Context/Context';
import { BsArrowRight } from "react-icons/bs";
const Navbar = () => {
    const {search,setSearch}=useContext(Context)
  return (
    <div className='navbar'>
        <div className="firstnav">
        <h1 className="head">Emmanuel</h1>
        <h3 className="quick">Dashboard</h3>
        </div>
   <div className="secondnav">
         <div className="search"><CiSearch  className="sea"size={15} />
       <input type='text'className='searchbtn' value={search} placeholder='Search workflows,logs....'autoComplete='off'onChange={(event)=>{setSearch(event.target.value)}}/>
        <BsArrowRight size={20} /> 
         </div>
         <div className="bells">
          <CiBellOn  className='bell' size={25}/>
         </div>
         <div className="user">
            <button className="btnuser">

            </button>
         </div>
   </div>

 
    </div>
  );
}

export default Navbar;
