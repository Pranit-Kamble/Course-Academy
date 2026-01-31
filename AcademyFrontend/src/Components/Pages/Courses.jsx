import { useEffect, useState } from "react";
import axios from "axios";
import { FaSearch } from "react-icons/fa";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import Card from "../Card";

export default function Courses() {
  const [courses, setCourses] = useState([]);
  const [filteredCourses, setFilteredCourses] = useState([]);
  const [searchTerm, setSearchTerm] = useState("");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

    const {userRole,isAuthenticated } = useAuth([]);
    const navigate = useNavigate();

    
       useEffect(() => {
          if(!isAuthenticated){
            navigate('/login');
          }
      }, [navigate]);

  const fetchCourses = () => {
    setLoading(true);
    setError(null);
    axios.get("http://localhost:8082/courses")
      .then(res => {
        setCourses(res.data);
        setFilteredCourses(res.data);
        setLoading(false);
      })
      .catch(err => {
        setError("Failed to load courses. Please try again later.");
        setLoading(false);
        console.error("Error fetching courses:", err);
      });
  };

  useEffect(() => {
    fetchCourses();
  }, []);

  useEffect(() => {
    const filtered = courses.filter(course =>
      course.name.toLowerCase().includes(searchTerm.toLowerCase())
    );
    setFilteredCourses(filtered);
  }, [searchTerm, courses]);
  // console.log("Courses data:", courses);
  const addToCart = async (courseId) => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    try {
      console.log("Adding to cart:", courseId);
      await axios.post(`http://localhost:8082/cart/${courseId}`, {}, {
        headers: {
          Authorization: `Bearer ${token}`
        }
      });
      alert("Added to cart");
    } catch (err) {
      alert(err.response?.data || "Login Required to add to cart");
    }
  }

  const deleteCourse = async (courseId) => {
    const token = localStorage.getItem("token") || sessionStorage.getItem("token");
    if (!token) {
      alert("Login required to delete course");
      return;
    }
    if (window.confirm("Are you sure you want to delete this course?")) {
      try {
        await axios.delete(`http://localhost:8082/courses/${courseId}`, {
          headers: {
            Authorization: `Bearer ${token}`
          }
        });
        alert("Course deleted successfully");
        fetchCourses(); // Refresh the courses list
      } catch (err) {
        alert(err.response?.data || "Failed to delete course");
      }
    }
  }

  if (loading) {
    return (
      <div className={`flex justify-center items-center min-h-screen`}>
        <div className="spinner"></div>
        <div className="ml-4 text-xl">Loading courses...</div>
      </div>
    );
  }

  if (error) {
    return (
      <div className={`flex justify-center items-center min-h-screen ${darkMode ? 'dark' : ''}`}>
        <div className="text-red-600 text-xl">{error}</div>
      </div>
    );

  }

  return (
    <div className="p-6 max-w-7xl mx-auto">
      <h1 className="text-4xl font-bold mb-8 text-center text-gray-800">Available Courses</h1>
      <div className="mb-8 flex justify-center">
        <div className="relative w-full max-w-md">
          <FaSearch className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
          <input
            type="text"
            placeholder="Search courses..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent slide-in"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
        {filteredCourses.map((c, index) => (
          <div key={c.id} className="fade-in" style={{ animationDelay: `${index * 0.1}s` }}>
            <Card
              course={c}
              userRole={userRole}
              onAddToCart={addToCart}
              onEdit={(id) => navigate(`/edit-course/${id}`)}
              onDelete={deleteCourse}
            />
          </div>
        ))}
      </div>

      {filteredCourses.length === 0 && !loading && (
        <div className="text-center text-gray-500 mt-8">
          No courses found matching your search.
        </div>
      )}
    </div>
  );
}
