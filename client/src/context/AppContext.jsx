

import { createContext, useContext, useEffect, useState } from "react";
import { useNavigate } from 'react-router-dom';
import axios from "axios";
import toast from "react-hot-toast";

// Set base URL from environment
// axios.defaults.baseURL = import.meta.env.VITE_BASE_URL;
console.log("Loaded VITE_BASE_URL:", import.meta.env.VITE_BASE_URL);
axios.defaults.baseURL = import.meta.env.VITE_BASE_URL || "http://localhost:3000";

const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const navigate = useNavigate();

  const [token, setToken] = useState(
  localStorage.getItem('token') || null
);

  const [blogs, setBlogs] = useState([]); // These are public/published blogs
  const [adminBlogs, setAdminBlogs] = useState([]); // Admin panel: all blogs
  const [input, setInput] = useState("");

  // ✅ Fetch only published blogs (for homepage)
  const fetchBlogs = async () => {
    try {
      const { data } = await axios.get('/api/blog/all'); // public API route
      data.success ? setBlogs(data.blogs) : toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  // ✅ Fetch all blogs (for admin panel only)
  const fetchAllAdminBlogs = async () => {
    try {
      const { data } = await axios.get('/api/admin/blogs'); // admin-only route
      data.success ? setAdminBlogs(data.blogs) : toast.error(data.message);
    } catch (error) {
      toast.error(error.message);
    }
  };

  // ✅ On initial load, get token and fetch blogs
 useEffect(() => {
  const validToken =
    token &&
    token !== "null" &&
    token !== "undefined" &&
    token.trim() !== "";

  if (validToken) {
    axios.defaults.headers.common['Authorization'] = `Bearer ${token}`;
    fetchAllAdminBlogs();
  } else {
    delete axios.defaults.headers.common['Authorization'];
  }

  fetchBlogs();
}, [token]);


  const value = {
    axios,
    navigate,
    token,
    setToken,
    blogs,           // for public/homepage
    setBlogs,
    adminBlogs,      // for admin panel
    setAdminBlogs,
    input,
    setInput,
    fetchBlogs,
    fetchAllAdminBlogs,
  };

  return (
    <AppContext.Provider value={value}>
      {children}
    </AppContext.Provider>
  );
};

export const useAppContext = () => useContext(AppContext);
