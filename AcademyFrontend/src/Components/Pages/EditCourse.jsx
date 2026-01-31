import { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import axios from "axios";
import { useAuth } from "../context/AuthContext";

export default function EditCourse() {
  const { id } = useParams();
  const navigate = useNavigate();
  const { userRole } = useAuth();
  const [formData, setFormData] = useState({
    name: "",
    review: "",
    price: "",
    image: "",
  });
  const [loading, setLoading] = useState(false);
  const [fetchLoading, setFetchLoading] = useState(true);
  const [message, setMessage] = useState("");

  useEffect(() => {
    if (userRole !== 'ADMIN') {
      navigate('/courses');
      return;
    }
    fetchCourse();
  }, [userRole, navigate]);

  const fetchCourse = async () => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    try {
      const res = await axios.get(`http://localhost:8082/courses/${id}`, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setFormData(res.data);
      setFetchLoading(false);
    } catch (err) {
      setMessage("Failed to load course data.");
      setFetchLoading(false);
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setMessage("");

    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    if (!token) {
      setMessage("Authentication required. Please log in.");
      setLoading(false);
      return;
    }

    try {
      await axios.put(`http://localhost:8082/courses/${id}`, formData, {
        headers: {
          Authorization: `Bearer ${token}`,
        },
      });
      setMessage("Course updated successfully!");
      setTimeout(() => navigate('/courses'), 2000);
    } catch (err) {
      setMessage(err.response?.data || "Failed to update course. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  if (fetchLoading) {
    return (
      <div className="flex justify-center items-center min-h-screen">
        <div className="spinner"></div>
        <div className="ml-4 text-xl">Loading course...</div>
      </div>
    );
  }

  return (
    <div className="p-6 max-w-md mx-auto">
      <h1 className="text-3xl font-bold mb-8 text-center">Edit Course</h1>
      <form onSubmit={handleSubmit} className="space-y-4">
        <div>
          <label className="block text-sm font-medium text-gray-700">Course Name</label>
          <input
            type="text"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Rating</label>
          <select
            name="review"
            value={formData.review}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="">Select Rating</option>
            <option value="⭐">⭐ (1 Star)</option>
            <option value="⭐⭐">⭐⭐ (2 Stars)</option>
            <option value="⭐⭐⭐">⭐⭐⭐ (3 Stars)</option>
            <option value="⭐⭐⭐⭐">⭐⭐⭐⭐ (4 Stars)</option>
            <option value="⭐⭐⭐⭐⭐">⭐⭐⭐⭐⭐ (5 Stars)</option>
          </select>
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Price (₹)</label>
          <input
            type="number"
            name="price"
            value={formData.price}
            onChange={handleChange}
            required
            min="0"
            step="0.01"
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <div>
          <label className="block text-sm font-medium text-gray-700">Image URL</label>
          <input
            type="url"
            name="image"
            value={formData.image}
            onChange={handleChange}
            required
            className="mt-1 block w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm focus:outline-none focus:ring-blue-500 focus:border-blue-500"
          />
        </div>
        <button
          type="submit"
          disabled={loading}
          className="w-full bg-blue-600 text-white py-2 px-4 rounded-md hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:opacity-50"
        >
          {loading ? "Updating Course..." : "Update Course"}
        </button>
      </form>
      {message && (
        <p className={`mt-4 text-center ${message.includes("successfully") ? "text-green-600" : "text-red-600"}`}>
          {message}
        </p>
      )}
    </div>
  );
}
