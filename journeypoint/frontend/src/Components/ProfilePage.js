import React, {useState} from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from './Navbar';
import Footer from './footer';
import './ProfilePage.css';

const ProfilePage = () => {
  const navigate = useNavigate();

  const handleEditProfile = () => {
      navigate('/editprofile');
    };

  // Example user data
  const user = {
    username: '@Traveler123',
    bio: 'Traveler. Explorer. Adventure seeker.',
    profilePicture: 'profile.jpg',
    posts: ['post0.jpg', 'post1.jpg', 'post2.jpg', 'post3.jpg', 'post4.jpg', 'post5.jpg', 'post6.jpg', 'post4.jpg', 'post5.jpg', 'post6.jpg',] // Array of post image URLs
  };

  const [visiblePosts, setVisiblePosts] = useState(9); // Show first 9 posts

  const showMorePosts = () => {
    setVisiblePosts((prev) => prev + 9); // Load 9 more on each click
  };

  return (
    <div>
      <Navbar />
      <div className="profile-container">
        <div className="profile-header">
          <img
            src={user.profilePicture}
            alt="Profile"
            className="profile-picture"
          />
          <div className="username">{user.username}</div>
          <div className="bio">{user.bio}</div>
          <button className="edit-profile-btn" onClick={handleEditProfile}>
               Edit Profile
          </button>
        </div>

        {user.posts.length ? (
          <div className="posts-grid">
            {user.posts.slice(0, visiblePosts).map((post, index) => (
              <img key={index} src={post} alt={`Post ${index + 1}`} className="post" />
            ))}
          </div>
        ) : (
          <div className="no-posts">No posts yet.</div>
        )}

        {visiblePosts < user.posts.length && (
          <button className="show-more-btn" onClick={showMorePosts}>
              Show More
           </button>
         )}
      </div>
      <Footer />
    </div>
  );
};

export default ProfilePage;
