import React, { useState } from "react";
import { IoMdAdd } from "react-icons/io";
import { CiFilter } from "react-icons/ci";
import { FaCircle } from "react-icons/fa";
import { CiSearch } from "react-icons/ci";
import { Link } from 'react-router-dom';
import { useContext } from 'react';
import { Context } from '../../Context/Context';
import "./Templates.css";

const templates = [
  {
    id: 1,
    title: "E-commerce Order Processing",
    category: "E-commerce",
    tags: ["orders", "inventory", "notifications"],
    rating: 4.8,
    downloads: 1247,
    author: "Emma's Team",
    featured: true,
  },
  {
    id: 2,
    title: "Customer Onboarding",
    category: "CRM",
    tags: ["onboarding", "email", "crm"],
    rating: 4.6,
    downloads: 892,
    author: "Sarah Chen",
  },
  {
    id: 3,
    title: "Data Backup & Sync",
    category: "Data",
    tags: ["backup", "sync", "data"],
    rating: 4.9,
    downloads: 2156,
    author: "Michael Torres",
    featured: true,
  },
  {
    id: 4,
    title: "Social Media Publisher",
    category: "Marketing",
    tags: ["social", "publishing", "marketing"],
    rating: 4.5,
    downloads: 634,
    author: "Emma Wilson",
  },
  {
    id: 5,
    title: "Email Campaign Automation",
    category: "Marketing",
    tags: ["email", "marketing", "automation"],
    rating: 4.7,
    downloads: 1089,
    author: "David Kim",
  },
  {
    id: 6,
    title: "Meeting Scheduler",
    category: "Productivity",
    tags: ["meetings", "calendar", "scheduling"],
    rating: 4.4,
    downloads: 567,
    author: "Lisa Rodriguez",
  },
];

const categories = [
  "All",
  "E-commerce",
  "CRM",
  "Data",
  "Marketing",
  "Productivity",
];

export default function App() {
   const{find,setFind}=useContext(Context);
  const [selectedCategory, setSelectedCategory] = useState("All");

  const filteredTemplates =
    selectedCategory === "All"
      ? templates
      : templates.filter((t) => t.category === selectedCategory);

  return ( <div className="templatesPage">

    <div className="disper">
          <div className="h1">  <div className="headerse">
          <h1 className="c">Templates</h1>
          <h2 className="subtopic">Discover and use pre-built workflow templates</h2>
          </div>
                   <div className="main">
                     <div className="btnclose">
                      <button disabled="disabled" className='workbtn'><CiFilter size={20} className='filterCap' />Filter</button>
                     <Link to="/template" className="close">  <IoMdAdd /> Create Template </Link>
                     </div>    </div>
      
                   </div>
                    <div className="hes">
                      <div className="jump">
                          <div className="fine">
                             <CiSearch  className="sea"size={17} />
                                  <input type='text'className='finebtn'value={find} placeholder='Select workflows....'autoComplete='off'onChange={(event)=>{setFind(event.target.value)}}/> 
                                     </div>

                                    </div></div>
    <div className="container">
      <div className="tabs">
        {categories.map((cat) => (
          <button
            key={cat}
            className={`tab-button ${
              selectedCategory === cat ? "active" : ""
            }`}
            onClick={() => setSelectedCategory(cat)}
          >
            {cat} {cat !== "All" && `(${templates.filter(t => t.category === cat).length})`}
          </button>
        ))}
      </div>

      <div className="cards">
        {filteredTemplates.map((template) => (
          <div key={template.id} className="card">
            <div className="card-header">
              <div className={`category-tag ${template.category.toLowerCase()}`}>
                {template.category}
              </div>
              {template.featured && <div className="featured-tag">Featured</div>}
            </div>

            <h3 className="card-title">{template.title}</h3>

            <p className="card-description">
              Automated workflow for processing new orders, updating inventory,
              and sending notifications
            </p>

            <div className="tags">
              {template.tags.map((tag) => (
                <span key={tag} className="tag">
                  {tag}
                </span>
              ))}
            </div>

            <div className="card-footer">
              <div className="rating">⭐ {template.rating}</div>
              <div className="downloads">{template.downloads.toLocaleString()}</div>
            </div>

            <div className="author">by {template.author}</div>

            <button className="use-template-btn">Use Template</button>
          </div>
        ))}
      </div>
    </div></div></div>
  );
}
