import React, { useState, useEffect } from 'react';
import './UserList.css';

const UserList = () => {
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // useEffect untuk fetch data
  useEffect(() => {
    const fetchUsers = async () => {
      try {
        setLoading(true);
        setError(null);
        
        const response = await fetch('https://jsonplaceholder.typicode.com/users');
        
        if (!response.ok) {
          throw new Error(`HTTP error! status: ${response.status}`);
        }
        
        const data = await response.json();
        setUsers(data);
      } catch (err) {
        setError(err.message);
        console.error('Error fetching users:', err);
      } finally {
        setLoading(false);
      }
    };

    fetchUsers();
  }, []); // Empty dependency array = run once on mount

  // Loading state
  if (loading) {
    return (
      <div className="loading-container">
        <div className="spinner"></div>
        <p>Loading users...</p>
      </div>
    );
  }

  // Error state
  if (error) {
    return (
      <div className="error-container">
        <h2>Error Loading Data</h2>
        <p>{error}</p>
        <button 
          onClick={() => window.location.reload()}
          className="retry-btn"
        >
          Try Again
        </button>
      </div>
    );
  }

  // Main render
  return (
    <div className="user-list-container">
      <h2>Total Users: {users.length}</h2>
      
      <div className="users-grid">
        {users.map(user => (
          <div key={user.id} className="user-card">
            <div className="user-header">
              <h3>{user.name}</h3>
              <span className="username">@{user.username}</span>
            </div>
            
            <div className="user-info">
              <div className="info-item">
                <strong>Email:</strong>
                <span>{user.email}</span>
              </div>
              
              <div className="info-item">
                <strong>Phone:</strong>
                <span>{user.phone}</span>
              </div>
              
              <div className="info-item">
                <strong>Website:</strong>
                <a 
                  href={`http://${user.website}`} 
                  target="_blank" 
                  rel="noopener noreferrer"
                >
                  {user.website}
                </a>
              </div>
            </div>
            
            <div className="user-address">
              <h4>Address</h4>
              <p>
                {user.address.street}, {user.address.suite}<br/>
                {user.address.city}, {user.address.zipcode}
              </p>
            </div>
            
            <div className="user-company">
              <h4>Company</h4>
              <p>
                <strong>{user.company.name}</strong><br/>
                {user.company.catchPhrase}
              </p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default UserList;