import { FaShoppingCart, FaEdit, FaTrash } from "react-icons/fa";

export default function Card({ course, userRole, onAddToCart, onEdit, onDelete }) {
  return (
    <div className="bg-white rounded-xl shadow-lg hover:shadow-2xl transition-all duration-300 overflow-hidden transform hover:-translate-y-1">
      <img src={course.image} alt={course.name} className="w-full h-48 object-cover" />
      <div className="p-6 pb-3">
        <h3 className="text-xl mb-2 text-gray-800 truncate">{course.name}</h3>
        <p className="text-gray-600 mb-4 line-clamp-3">{course.review}</p>
        <p className="text-lg mb-4">₹{course.price}</p>
        {userRole === 'USER' && (
          <button
            onClick={() => onAddToCart(course.id)}
            className="w-12 h-12 bg-blue-500 text-white rounded-full hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center"
          >
            <FaShoppingCart />
          </button>
        )}
        {userRole === 'ADMIN' && (
          <div className="flex justify-center space-x-4">
            <button
              onClick={() => onEdit(course.id)}
              className="w-12 h-12 bg-blue-500 text-white rounded-full hover:bg-blue-700 transition-colors duration-200 flex items-center justify-center"
            >
              <FaEdit />
            </button>
            <button
              onClick={() => onDelete(course.id)}
              className="w-12 h-12 bg-red-500 text-white rounded-full hover:bg-red-700 transition-colors duration-200 flex items-center justify-center"
            >
              <FaTrash />
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
