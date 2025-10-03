import React, { useState } from "react";
import { GoPerson } from "react-icons/go";
import { FaCircle } from "react-icons/fa6";
import { BsThreeDotsVertical } from "react-icons/bs";
import { FaCrown } from "react-icons/fa";
import { GoPersonAdd } from "react-icons/go";
import { FiClock } from "react-icons/fi";
import { FiMail } from "react-icons/fi";
import { CiCalendar } from "react-icons/ci";
import { FaRegEdit } from "react-icons/fa";
import { IoEllipsisHorizontalSharp } from "react-icons/io5";
import "./Member.css";

const Members = () => {
  const [openMenu, setOpenMenu] = useState(null);

  const members = [
    {
      id: 1,
      name: "Alex Evans",
      role: "Owner",
      email: "alex@company.com",
      joined: "Jan 2023",
      lastActive: "Now",
      status: "online",
      workflows: 23,
      tagColor: "purple",
    },
    {
      id: 2,
      name: "Clara Blackwood",
      role: "Engineer",
      email: "clara@company.com",
      joined: "Mar 2023",
      lastActive: "5 minutes ago",
      status: "online",
      workflows: 12,
      tagColor: "green",
    },
    {
      id: 3,
      name: "Michael Whitmore",
      role: "Manager",
      email: "michael@company.com",
      joined: "Feb 2023",
      lastActive: "2 hours ago",
      status: "away",
      workflows: 31,
      tagColor: "blue",
    },

      {
      id: 4,
      name: "Dennis Brightwood",
      role: "Engineer",
      email: "dennis@company.com",
      joined: "Apr 2023",
      lastActive: "Yesterday",
      status: "get",
      workflows: 12,
      tagColor: "green",
    },
     {
      id: 5,
      name: "Sarah Chen",
      role: "Designer",
      email: "sarah@company.com",
      joined: "May 2023",
      lastActive: "1 hour",
      status: "online",
      workflows: 7,
      tagColor: "red",
    },
  ];

  return (
    <div className="members-container"><div className="fir">
      {/* Summary Cards */}
      <div className="summary-cards">
        <div className="cell"><span className="icona"><GoPerson size={26}/></span></div>
        <div className="summary-card">
          <p className="number">5</p>
          <p className="label">Total Members</p>
        </div></div>
        <div className="summary-cards">
            <div className="cell"><span className="iconb"><FaCircle size={12} /></span></div>
          <div className="summary-card">
          <p className="number">3</p>
          <p className="label">Online Now</p>
        </div></div>
        <div className="summary-cards">
            <div className="cell"><span className="iconc"><FaCrown/></span></div>
         <div className="summary-card">
          <p className="number">2</p>
          <p className="label">Admins</p>
        </div></div>
        <div className="summary-cards">
         <div className="cell"><span className="icond"><GoPersonAdd/></span></div>
          <div className="summary-card">
          <p className="number">2</p>
          <p className="label">Pending Invites</p>
        </div>
      </div></div>

      {/* Members List */}
      <div className="members-list">
        {members.map((member) => (
          <div className="member-card" key={member.id}>
            <div className="profile-section">
          <p className="jus"><div className={`status-dot ${member.status}`}></div></p>
              <div className="profile-info">
                <p className="name">
                  {member.name}{" "}
                  <span className={`role-tag ${member.tagColor}`}>
                    {member.role}
                  </span>
                </p><div className="kush">
                <p className="email">
                  <FiMail /> {member.email}
                </p><div className="cap">
                <p className="joined">
                  <CiCalendar/> Joined {member.joined} <FiClock /> {member.lastActive}
                </p></div></div>
              </div>
            </div>
            <div className="actions">
              <div className="workflows">
                <div className="workflows-new">{member.workflows} workflows</div>
                <div className="workflows-old">created</div>
              </div><div className="m-icon">
              <IoEllipsisHorizontalSharp
                className="menu-icon"
                onClick={() =>
                  setOpenMenu(openMenu === member.id ? null : member.id)
                }
              />
              {openMenu === member.id && (
                <div className="dropdown-menu">
                  <p><GoPerson /> View Profile</p>
                  <p><FiMail />Send Message</p>
                  <p><FaRegEdit/> Edit Role</p>
                </div>
              )}
            </div></div>
          </div>
        ))}</div>
      </div>
    
    
  );
};

export default Members;
