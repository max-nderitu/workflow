import React from 'react';
import { Link } from 'react-router-dom';
import"./Navworkflow.css"
const Navworkflow = () => {
  return (
    <div className='navworkflow'>
      <Link to="/allworkflows" className='navwork'>All Workflows</Link>
      <Link to='/recent' className='navwork'>Recent Runs</Link>
      <Link to='/notemplate' className='navwork'>Templates</Link>
    </div>
  );
}

export default Navworkflow;
