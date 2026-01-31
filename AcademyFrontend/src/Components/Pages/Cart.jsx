import { useState, useEffect } from "react";
import axios from "axios";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";

export default function Cart() {
  const [cart, setCart] = useState([]);
  const token = localStorage.getItem("token") || sessionStorage.getItem("token");
  const { isAuthenticated } = useAuth();
  const navigate = useNavigate();

     useEffect(() => {
        if(!isAuthenticated){
          navigate('/login');
        }
    }, [navigate]);
  // console.log(token);

  const fetchCart = () => {
    if (token) {
      axios.get("http://localhost:8082/cart", {
        headers: {
          Authorization: `Bearer ${token}`
        }
      }).then(res => {
        setCart(res.data);
      }).catch(err => {
        console.log("Error fetching cart:", err);
      });
    }
  };
  // console.log("Cart data:", cart);

  useEffect(() => {
    fetchCart();
  }, [token]);

  const removeFromCart = (courseId) => {
    axios.delete(`http://localhost:8082/cart/${courseId}`, {
      headers: {
        Authorization: `Bearer ${token}`
      }
    }).then(() => {
      fetchCart();
    }).catch(err => {
      console.log("Error removing item:", err);
    });
  };



  const total = cart.reduce((sum, item) => sum + (item.price || 0) * (item.quantity || 1), 0);

  const handleCheckout = () => {
    alert("Checkout functionality not implemented yet!");
  };

  return (
    <div className="p-6 max-w-4xl mx-auto">
      <h2 className="text-3xl font-bold mb-6">My Cart</h2>

      {cart.length === 0 ? (
        <p className="text-gray-500">No courses added.</p>
      ) : (
        <>
          <div className="space-y-4">
            {cart.map(item => (
              <div key={item.course?.id || item.id} className="flex items-center justify-between border rounded-lg p-4 shadow-sm">
                <div className="flex-1">
                  <h3 className="text-lg font-semibold">{item.name || 'Unknown Course'}</h3>
                  <p className="text-gray-600">₹{item.price || 0} each</p>
                </div>
                <div className="flex items-center space-x-4">
                  {/* <div className="flex items-center space-x-2">
                    <span>Quantity: 1</span>
                  </div> */}
                  <span className="font-semibold">₹{(item.price || 0) * (item.quantity || 1)}</span>
                  <button
                    onClick={() => removeFromCart(item.id)}
                    className="text-red-500 hover:text-red-700"
                  >
                    Remove
                  </button>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-8 border-t pt-4">
            <div className="flex justify-between items-center text-xl font-bold">
              <span>Total:</span>
              <span>₹{total}</span>
            </div>
            <button
              onClick={handleCheckout}
              className="w-full mt-4 bg-blue-600 hover:bg-blue-700 text-white py-3 px-6 rounded-lg font-semibold"
            >
              Proceed to Checkout
            </button>
          </div>
        </>
      )}
    </div>
  );
}
