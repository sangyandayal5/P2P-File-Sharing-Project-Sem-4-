// client/src/pages/Dashboard.js
import React from 'react';
import { Link } from 'react-router-dom';
import uploadIcon from '../assets/Upload.png'; // Import upload.png
import showIcon from '../assets/show.png';     // Import show.png
import '../styles.css';                        // Import your CSS

const Dashboard = () => {
    return (
        <div className="dashboard container">
            <h1>Welcome to ShareSphere</h1>
            <div className="dashboard-options">
                <Link to="/upload" className="dashboard-button">
                    
                    Upload File
                </Link>
                <Link to="/files" className="dashboard-button">
                  
                    View Shared Files
                </Link>
            </div>
        </div>
    );
};

export default Dashboard;
