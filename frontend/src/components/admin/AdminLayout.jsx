import { Outlet, NavLink, useNavigate } from 'react-router-dom';
import { FaHome, FaBox, FaShoppingCart, FaCog, FaUsers, FaSignOutAlt, FaBars, FaTimes } from 'react-icons/fa';
import { useState } from 'react';
import toast from 'react-hot-toast';
import './AdminLayout.css';

const AdminLayout = () => {
  const navigate = useNavigate();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const adminData = JSON.parse(localStorage.getItem('adminData') || '{}');

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('adminData');
    toast.success('Logged out successfully');
    navigate('/admin/login');
  };

  const toggleSidebar = () => {
    setSidebarOpen(!sidebarOpen);
  };

  const closeSidebar = () => {
    setSidebarOpen(false);
  };

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className={`sidebar ${sidebarOpen ? 'open' : ''}`}>
        <div className="sidebar-header">
          <h2>First Class Data</h2>
          <button className="close-sidebar" onClick={closeSidebar}>
            <FaTimes />
          </button>
        </div>

        <div className="admin-info">
          <div className="admin-avatar">
            {adminData.username?.charAt(0).toUpperCase()}
          </div>
          <div className="admin-details">
            <p className="admin-name">{adminData.username}</p>
            <span className="admin-role">{adminData.role}</span>
          </div>
        </div>

        <nav className="sidebar-nav">
          <NavLink to="/admin" end className="nav-item" onClick={closeSidebar}>
            <FaHome /> Dashboard
          </NavLink>
          <NavLink to="/admin/bundles" className="nav-item" onClick={closeSidebar}>
            <FaBox /> Bundles
          </NavLink>
          <NavLink to="/admin/orders" className="nav-item" onClick={closeSidebar}>
            <FaShoppingCart /> Orders
          </NavLink>
          {adminData.role === 'super-admin' && (
            <NavLink to="/admin/admins" className="nav-item" onClick={closeSidebar}>
              <FaUsers /> Admins
            </NavLink>
          )}
          <NavLink to="/admin/settings" className="nav-item" onClick={closeSidebar}>
            <FaCog /> Settings
          </NavLink>
        </nav>

        <button className="logout-btn" onClick={handleLogout}>
          <FaSignOutAlt /> Logout
        </button>
      </aside>

      {/* Main Content */}
      <div className="main-content">
        <header className="admin-header">
          <button className="menu-toggle" onClick={toggleSidebar}>
            <FaBars />
          </button>
          <h1>Admin Dashboard</h1>
          <div className="header-actions">
            <span className="welcome-text">Welcome, {adminData.username}</span>
          </div>
        </header>

        <main className="content">
          <Outlet />
        </main>
      </div>

      {/* Overlay for mobile */}
      {sidebarOpen && <div className="overlay" onClick={closeSidebar}></div>}
    </div>
  );
};

export default AdminLayout;
