import React, { useState, useEffect } from 'react';

function UserDashboard() {
  const [userId, setUserId] = useState(1);
  const [user, setUser] = useState(null);
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(false);

  // useEffect untuk fetch user data
  useEffect(() => {
    const fetchUser = async () => {
      if (!userId) return;
      
      setLoading(true);
      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/users/${userId}`
        );
        const userData = await response.json();
        setUser(userData);
      } catch (error) {
        console.error('Error fetching user:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchUser();
  }, [userId]); // Dependency: userId

  // useEffect untuk fetch user posts
  useEffect(() => {
    const fetchPosts = async () => {
      if (!userId) return;

      try {
        const response = await fetch(
          `https://jsonplaceholder.typicode.com/posts?userId=${userId}`
        );
        const postsData = await response.json();
        setPosts(postsData);
      } catch (error) {
        console.error('Error fetching posts:', error);
      }
    };

    fetchPosts();
  }, [userId]); // Dependency: userId

  // useEffect untuk logging
  useEffect(() => {
    console.log('User changed:', user);
  }, [user]); // Dependency: user

  const handleNextUser = () => {
    setUserId(prev => prev + 1);
  };

  const handlePrevUser = () => {
    setUserId(prev => Math.max(1, prev - 1));
  };

  if (loading && !user) {
    return <div>Loading user data...</div>;
  }

  return (
    <div className="dashboard">
      <div className="user-controls">
        <button onClick={handlePrevUser} disabled={userId <= 1}>
          Previous User
        </button>
        <span className="user-id">User ID: {userId}</span>
        <button onClick={handleNextUser}>Next User</button>
      </div>

      {user && (
        <div className="user-info">
          <h2>{user.name}</h2>
          <p>Email: {user.email}</p>
          <p>Phone: {user.phone}</p>
          <p>Website: {user.website}</p>
        </div>
      )}

      <div className="user-posts">
        <h3>Posts ({posts.length})</h3>
        {posts.map(post => (
          <div key={post.id} className="post-card">
            <h4>{post.title}</h4>
            <p>{post.body}</p>
          </div>
        ))}
      </div>
    </div>
  );
}

export default UserDashboard;