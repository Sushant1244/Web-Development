import React from "react";
import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Products from "./Products";
import Home from "./pages/Home";
import Register from "./pages/Register";
import Login from "./pages/Login";
import Edituser from "./pages/Edituser";      
import ForgotPassword from "./pages/ForgotPassword";
import ResetPassword from "./pages/ResetPassword";
import AdminDashboard from "./pages/admin/admin-dashboard.jsx";
import ProductList from "./pages/admin/ProductList.jsx";
import AddProduct from "./pages/admin/AddProduct.jsx";
import EditProduct from "./pages/admin/EditProduct.jsx";
import { Toaster } from "react-hot-toast";

function App() {
  return (
    <Router>
      <Toaster />
      <Routes>
        <Route path="/" element={<Home />} />
    <Route path="/products" element={<Products />} />
    <Route path="/login" element={<Login />} />
    <Route path="/forgot-password" element={<ForgotPassword />} />
  <Route path="/reset-password" element={<ResetPassword />} />
  <Route path="/admin" element={<AdminDashboard />} />
  <Route path="/admin/products" element={<ProductList />} />
  <Route path="/admin/products/add" element={<AddProduct />} />
  <Route path="/admin/products/:id/edit" element={<EditProduct />} />
  <Route path="/register" element={<Register />} />
      </Routes>
    </Router>
  );
}

export default App;


