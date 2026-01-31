import React, { useEffect, useState } from 'react';
import { Link, Navigate, useNavigate } from 'react-router-dom';
import axios from 'axios';
import { useAuth } from '../context/AuthContext';

const Home = () => {
  const [featuredCourses, setFeaturedCourses] = useState([]);
  const { isAuthenticated } = useAuth();
    const navigate = useNavigate();

  useEffect(() => {
    // Fetch featured courses (assuming backend has an endpoint for this)
    axios.get("http://localhost:8082/courses").then(res => {
      // Take first 3 courses as featured
      setFeaturedCourses(res.data.slice(0, 3));
    }).catch(err => {
      console.log("Error fetching courses:", err);
    });
  }, []);

   useEffect(() => {
      if(!isAuthenticated){
        navigate('/login');
      }
  }, [navigate]);


  return (
    <div className="min-h-screen bg-gray-50">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 to-purple-700 text-white py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Welcome to Academy
          </h1>
          <p className="text-xl md:text-2xl mb-8 max-w-3xl mx-auto">
            Expand your knowledge with our comprehensive online courses.
            Learn from experts and advance your career.
          </p>
          <div className="space-x-4">
            <Link
              to="/courses"
              className="bg-white text-blue-600 px-8 py-3 rounded-md font-semibold hover:bg-gray-100 transition duration-300"
            >
              Browse Courses
            </Link>
            <a
              href="#hero"
              className="border-2 border-white text-white px-8 py-3 rounded-md font-semibold hover:bg-white hover:text-blue-600 transition duration-300"
            >
              Get Started
            </a>
          </div>
        </div>
      </section>

      {/* Featured Courses Section */}
      <section id="hero" className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Featured Courses
          </h2>
          {featuredCourses.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {featuredCourses.map(course => (
                <div key={course.id} className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition duration-300">
                  <img
                    src={course.image}
                    alt={course.name}
                    className="w-full h-48 object-cover"
                  />
                  <div className="p-6">
                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                      {course.name}
                    </h3>
                    <p className="text-gray-600 mb-4 line-clamp-2">
                      {course.review}
                    </p>
                    <div className="flex justify-between items-center">
                      <span className="text-lg text-gray-900">
                        ₹{course.price}
                      </span>
                      <Link
                        to="/courses"
                        className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700 transition duration-300"
                      >
                        View Details
                      </Link>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center">
              <p className="text-gray-600">Loading featured courses...</p>
            </div>
          )}
          <div className="text-center mt-12">
            <Link
              to="/courses"
              className="bg-gray-800 text-white px-8 py-3 rounded-md font-semibold hover:bg-gray-900 transition duration-300"
            >
              View All Courses
            </Link>
          </div>
        </div>
      </section>

      {/* Reviews Section */}
      <section className="py-16 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h2 className="text-3xl font-bold text-center text-gray-900 mb-12">
            Student Reviews
          </h2>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {[
              { name: "John Doe", rating: 5, comment: "Great courses! Highly recommend." },
              { name: "Jane Smith", rating: 4, comment: "Very informative and well-structured." },
              { name: "Bob Johnson", rating: 5, comment: "Excellent instructors and content." },
              { name: "Alice Brown", rating: 4, comment: "Helped me advance my career." }
            ].map((review, index) => (
              <div key={index} className="bg-gray-50 rounded-lg p-6 shadow-md">
                <div className="flex items-center mb-4">
                  <div className="text-yellow-400">
                    {'★'.repeat(review.rating)}{'☆'.repeat(5 - review.rating)}
                  </div>
                  <span className="ml-2 text-gray-600">({review.rating}/5)</span>
                </div>
                <p className="text-gray-700 mb-4">"{review.comment}"</p>
                <p className="font-semibold text-gray-900">- {review.name}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-800 text-white py-8">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <p>&copy; 2024 Academy. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
};

export default Home;
