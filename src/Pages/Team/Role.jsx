import React from "react";
import "./Roles.css";

const Roles = () => {
  const roles = [
    {
      id: 1,
      name: "Owner",
      color: "purple",
      description: "Full access to all features and billing",
      members: 1,
      permissions: ["admin", "workflows", "analytics", "billing", "team"],
    },
    {
      id: 2,
      name: "Manager",
      color: "blue",
      description: "Can manage workflows and team members",
      members: 1,
      permissions: ["workflows", "analytics", "team"],
    },
    {
      id: 3,
      name: "Engineer",
      color: "green",
      description: "Can create workflows and view analytics",
      members: 2,
      permissions: ["workflows", "analytics"],
    },
        {
      id: 4,
      name: "Designer",
      color: "red",
      description: "Can create workflows and view analytics",
      members: 1,
      permissions: ["workflows"],
    },

  ];

  return (
    <div className="roles-container">
      {roles.map((role) => (
        <div className="role-card" key={role.id}>
          <div className="role-header">
            <span className={`role-badge ${role.color}`}>{role.name}</span>
            <span className="role-members">{role.members} members</span>
          </div>
          <p className="role-description">{role.description}</p>
          <p className="permissions-label">Permissions:</p>
          <div className="permissions">
            {role.permissions.map((perm, index) => (
              <span key={index} className="permission-pill">
                {perm}
              </span>
            ))}
          </div>
        </div>
      ))}
    </div>
  );
};

export default Roles;