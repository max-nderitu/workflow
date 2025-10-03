import React from 'react';
import"./Flow.css"
import { IoMdAdd } from "react-icons/io";
import { BsExclamationTriangle } from "react-icons/bs";
import { GiRecycle } from "react-icons/gi";
import { LuWorkflow } from "react-icons/lu";
import { FaArrowTrendUp } from "react-icons/fa6";
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { FiClock } from "react-icons/fi";
import { AiOutlineTeam } from "react-icons/ai";
const Flow = () => {
  return (
    <div className='flowchart'>
        <div className="partone">
            <section className="one">
                <div className="iconns1">
                    <IoMdAdd size={27} className='claim1'/>
                </div><div className="paraicon"><h4 className="icon">New workflow</h4>
                <p className="picon">Create a new <div>automation</div></p></div>
            </section>
            <section className="two">
                <div className="iconns2">
                    <BsExclamationTriangle size={27} className='claim2' />
                </div><div className="paraicon"><h4 className="icon">View breaches</h4>
                <p className="picon">Check failed <div>workflows</div></p></div>
            </section>
            <section className="three">
                <div className="iconns3">
                    <GiRecycle  size={27} className='claim3'/>
                </div><div className="paraicon"><h4 className="icon">Re-run last failed</h4>
                <p className="picon">Retry failed <div>executions</div></p></div>
            </section>
        </div>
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
      </div>
    </div>
  );
}

export default Flow;
