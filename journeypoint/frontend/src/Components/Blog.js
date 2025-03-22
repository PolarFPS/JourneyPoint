import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import Navbar from "./Navbar";
import Footer from "./footer";
import vacation from "../images/vacation2.jpg";

const Blog = () => {
      const navigate = useNavigate();
    
      const [isLoggedIn, setIsLoggedIn] = useState(false);
      // Check if the user is logged in
      useEffect(() => {
        const loginStatus = localStorage.getItem('login'); // You can also use token or other flags
        if (loginStatus !== 'true') {
          navigate('/login'); // Redirect to login page if not logged in
        } else {
          setIsLoggedIn(true); // Set logged-in status to true
        }
      }, [navigate]);
    
      const handleEditProfile = () => {
          navigate('/editprofile');
        };
    // localStorage.clear(); // Clear local storage for now you can remove if if you want to save blogs

    const [blogs, setBlogs] = useState(() => {
        const savedBlogs = localStorage.getItem('blogs');
        return savedBlogs ? JSON.parse(savedBlogs) : [];
    });
    const [newBlog, setNewBlog] = useState('');
    const [newComments, setNewComments] = useState({});
    const [userName, setUserName] = useState('');

    useEffect(() => {
        localStorage.setItem('blogs', JSON.stringify(blogs));
    }, [blogs]);

    const addBlog = () => {
        setBlogs([...blogs, { content: newBlog, comments: [], likes: 0, name: userName }]);
        setNewBlog('');
    };

    const addComment = (index) => {
        const updatedBlogs = [...blogs];
        updatedBlogs[index].comments.push({ user: userName, text: newComments[index] || '' });
        setBlogs(updatedBlogs); // Update the state to reflect the new comment
        setNewComments({ ...newComments, [index]: '' }); // Clear the comment input field
    };

    const likeBlog = (index) => {
        const updatedBlogs = [...blogs];
        updatedBlogs[index].likes += 1;
        setBlogs(updatedBlogs);
    };

    const handleCommentChange = (index, value) => {
        setNewComments({ ...newComments, [index]: value });
    };

    return (
        <div style={{ display: 'flex', flexDirection: 'column', minHeight: '100vh', backgroundImage: `url(${vacation})`, backgroundSize: 'cover' }}>
            <Navbar />
            <div className="container py-5 px-5" style={{ flex: '1' }}>
                <h2 className="text-center mb-5">Blog</h2>
                <div className="mb-4">
                    <textarea
                        className="form-control"
                        value={newBlog}
                        onChange={(e) => setNewBlog(e.target.value)}
                        placeholder="Write your blog here..."
                    />
                    <button className="btn btn-primary mt-2" onClick={addBlog}>Add Blog</button>
                </div>
                <div className="mb-4">
                    <input
                        type="text"
                        className="form-control"
                        value={userName}
                        onChange={(e) => setUserName(e.target.value)}
                        placeholder="Your name"
                    />
                </div>
                {blogs.map((blog, index) => (
                    <div key={index} className="card mb-4">
                        <div className="card-body">
                            <p><strong>{blog.name}:</strong> {blog.content}</p>
                            <button className="btn btn-success" onClick={() => likeBlog(index)}>Like ({blog.likes})</button>
                            <div className="mt-3">
                                <textarea
                                    className="form-control"
                                    value={newComments[index] || ''}
                                    onChange={(e) => handleCommentChange(index, e.target.value)}
                                    placeholder="Add a comment..."
                                />
                                <button className="btn btn-secondary mt-2" onClick={() => addComment(index)}>Add Comment</button>
                            </div>
                            <div className="mt-3">
                                <h5>Comments:</h5>
                                {blog.comments.map((comment, commentIndex) => (
                                    <p key={commentIndex}><strong>{comment.user}:</strong> {comment.text}</p>
                                ))}
                            </div>
                        </div>
                    </div>
                ))}
            </div>
            <Footer />
        </div>
    );
};

export default Blog;

