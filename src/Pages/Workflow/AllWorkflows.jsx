
import React, { useContext } from 'react';
import { IoMdCheckmarkCircleOutline } from "react-icons/io";
import { CiPause1 } from "react-icons/ci";
import { HiDotsHorizontal } from "react-icons/hi";
import './AllWorkflows.css';
import { Context } from '../../Context/Context';
import { Worker } from '../../Working';

const AllWorkflows = () => {
  const { give, setGive, isSet, setisSet,work } = useContext(Context);
  const liz = ['...', "Edit Workflow", "View logs", "Duplicate", "Delete"];

  return (
    <div className='allworkflowspage'>
            <section className="jone">
      {Worker.map((work)=>{
        return(
          <div className='fontstyle' key={work.id}>
            <div className="titlestyle">
              <h3 className="topicstyle">{work.title}</h3>
              <div className="iconbag">
                <div className="iconstyle"> <IoMdCheckmarkCircleOutline className='check' size={12} /></div><div className="icon">{work.icontext}</div>
              </div>
                <div className="rightside"><div className="pausing">
                   <div className="paused"><CiPause1 size={14} className='huso' /> </div>
              <div className="pausetext">{work.pautext}</div>
                </div>
             <div className="dots"onClick={()=>setisSet(!isSet)}>
              {give}
              <HiDotsHorizontal className='doticon' />
             </div>{isSet && (<div className='dropcontent'>
              {liz.map((lizs)=>(<div key={lizs}onClick={()=>{setGive(lizs);setisSet(false);}} className='dropcontentitem'>{lizs}</div>))}
                </div>)}
            </div>
            </div>
            <div className="para">{work.para}</div>
            <div className="section44">
             <div className="containerone">
               <div className="sectionhead">{work.sectionone}</div>
              <div className="sectionsub">{work.sectionsub}</div>
             </div>
             <div className="containertwo">
               <div className="sectionhead">{work.sectiontwo}</div>
              <div className="sectionsub">{work.sectionsubtwo}</div>
             </div>

             <div className="containerthree">
               <div className="sectionhead">{work.sectionthree}</div>
              <div className="sectionsub">{work.sectionsubthree}</div>
             </div>

             <div className="containerfour">
               <div className="sectionhead">{work.sectionfour}</div>
              <div className="sectionsub">{work.sectionsubfour}</div>
             </div>
            </div>

          
          </div>
        )
      })}
      </section>
    </div>
  );
};

export default AllWorkflows;
