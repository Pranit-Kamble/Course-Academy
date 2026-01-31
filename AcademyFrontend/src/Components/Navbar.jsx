import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from './context/AuthContext';

const Navbar = () => {
  const navigate = useNavigate();
  const { isAuthenticated, logout,userRole } = useAuth([]);
  // console.log("User Role in Navbar:", userRole);

  return (
    <nav className="bg-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between h-16">
          <div className="flex items-center">
            <Link to="/" className="text-xl font-bold text-gray-800">
              Academy
            </Link>
          </div>
          <div className="flex items-center space-x-4">
            {isAuthenticated && (
                <Link to="/courses" className="text-gray-600 hover:text-gray-900">
                  Courses
                </Link>
            )}

            {userRole === 'USER' && (
               <Link to="/cart" className="text-gray-600 hover:text-gray-900">
                  Cart
                </Link>
            )}
                           
            
            {userRole === 'ADMIN' && (
              <Link to="/add-course" className="text-gray-600 hover:text-gray-900">
                Add Course
              </Link>
            )}
            {!isAuthenticated ? (
              <>
                <Link to="/login" className="text-gray-600 hover:text-gray-900">
                  Login
                </Link>
                <Link to="/register" className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700">
                  Sign Up
                </Link>
              </>
            ) : (
              <div className="flex items-center space-x-4">
                {/* <span className="text-gray-600">Welcome, {user?.firstName || user?.email || 'User'}</span> */}
                <button
                  onClick={() => {
                    logout();
                    navigate('/login');
                  }}
                  className="bg-red-600 text-white px-4 py-2 rounded-md hover:bg-red-700"
                >
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;
