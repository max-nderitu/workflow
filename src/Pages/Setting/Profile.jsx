import React, { useState } from "react";
import "./Profile.css";

const Profile1 = () => {
  const [profile, setProfile] = useState({
    firstName: "Alex",
    lastName: "Evans",
    email: "alex@company.com",
    phone: "+1 (555) 123-4567",
    bio: "Product manager passionate about automation and workflow optimization."
  });

  const handleChange = (e) => {
    const { name, value } = e.target;
    setProfile((prev) => ({ ...prev, [name]: value }));
  };

  return (
    <div className="profile-container">
      <h2>Profile Information</h2>
      <p className="subtitle">Update your personal information and profile settings</p>

      <div className="profile-header">
        <div className="photo-upload">
          <div className="photo-placeholder"></div>
          <button className="upload-btn">Upload Photo</button>
          <p className="upload-info">JPG, PNG or GIF. Max size 2MB.</p>
        </div>
      </div>

      <form className="profile-form">
        <div className="form-row">
          <div className="form-group">
            <label>First Name</label>
            <input 
              type="text" 
              name="firstName" 
              value={profile.firstName} 
              onChange={handleChange} 
            />
          </div>
          <div className="form-group">
            <label>Last Name</label>
            <input 
              type="text" 
              name="lastName" 
              value={profile.lastName} 
              onChange={handleChange} 
            />
          </div>
        </div>

        <div className="form-group">
          <label>Email Address</label>
          <input 
            type="email" 
            name="email" 
            value={profile.email} 
            onChange={handleChange} 
          />
        </div>

        <div className="form-group">
          <label>Phone Number</label>
          <input 
            type="text" 
            name="phone" 
            value={profile.phone} 
            onChange={handleChange} 
          />
        </div>

        <div className="form-group">
          <label>Bio</label>
          <textarea 
            name="bio" 
            rows="3"
            value={profile.bio} 
            onChange={handleChange}
          ></textarea>
        </div>
      </form>
    </div>
  );
};

export default Profile1;