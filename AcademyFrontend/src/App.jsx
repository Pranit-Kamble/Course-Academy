import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./Components/Pages/Login";
import Register from "./Components/Pages/Register";
import Cart from "./Components/Pages/Cart";
import Courses from "./Components/Pages/Courses";

import Home from "./Components/Pages/Home";
import Navbar from "./Components/Navbar";
import { AuthProvider } from "./Components/context/AuthContext";
import AddCourse from "./Components/Pages/AddCourse";
import EditCourse from "./Components/Pages/EditCourse";
import { GoogleOAuthProvider } from "@react-oauth/google";

function App() {
  return (
    <BrowserRouter>
      <AuthProvider>
        <GoogleOAuthProvider clientId="743205397680-1ab39tdiv9vvqu9u0i79bips9vd6r9jv.apps.googleusercontent.com">
        <Navbar />
        <Routes>
          <Route path="/" element={<Home />} />
          <Route index path="/login" element={<Login />} />
          <Route path="/register" element={<Register />} />
          <Route path="/courses" element={<Courses />} />
          <Route path="/add-course" element={<AddCourse />} />
          <Route path="/edit-course/:id" element={<EditCourse />} />
          <Route path="/cart" element={<Cart />} />
        </Routes>
        </GoogleOAuthProvider>
      </AuthProvider>
    </BrowserRouter>
  );
}

export default App;
