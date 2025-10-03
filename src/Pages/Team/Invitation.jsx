import {React,useState}from 'react';
import'./Invitation.css'
import { FiMail } from "react-icons/fi"; 
import { RiDeleteBin6Line } from "react-icons/ri";  // ✅ import FiMail & FiClock       // ✅ import CiCalendar
import { IoEllipsisHorizontalSharp } from "react-icons/io5";
const Invitation = () => {
    const [openMenu, setOpenMenu] = useState(null);
    const members = [
    {
      id: 1,
      name: "Alex Evans",
      role: "Engineer",
      email: "john@company.com",
      lastActive: "2 days ago",
      status: "Pending",
      tagColor: "yellow",
    },
    {
      id: 2,
      name: "Michael Whitmore",
      role: "Manager",
      email: "lisa@company.com",
      lastActive: "1 week ago",
      status: "Pending",
      tagColor: "yellow",
    },]
  return (    <div className="invitepage">
      <div className="members-lists">
        {members.map((member) => (
          <div className="member-cards" key={member.id}>
            <div className="profile-sections">
              <p className="juss">
                <div className='email.icons'><FiMail size={23}/> </div>
              </p>
              <div className="profile-infos">
                <p className="names">
                  {member.email}{'          '}             
                </p>
                <div className="kushs">
                  <p className="emails">
                    Role:{member.role}{"    "}
                  </p>
                  <div className="capss">
                    <p className="joineds">Invited by:
                       {member.name} {"   "}
                    <span className="sk">{member.lastActive}</span>  
                    </p>
                  </div>
                </div>
                  <div className="actionss">
                              <div className="workflowss">
                                <span className={`role-tags ${member.tagColor}`}>
                   {member.status}
                  </span>
                              </div><div className="m-icons">
                              <IoEllipsisHorizontalSharp
                                className="menu-icons"
                                onClick={() =>
                                  setOpenMenu(openMenu === member.id ? null : member.id)
                                }
                              />
                              {openMenu === member.id && (
                                <div className="dropdown-menus">
                                  <p><FiMail />Resend Invitation</p>
                                  <p style={{color:'red'}}><RiDeleteBin6Line /> Cancel Invitation</p>
                                </div>
                              )}
                            </div></div>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
    
export default Invitation;
