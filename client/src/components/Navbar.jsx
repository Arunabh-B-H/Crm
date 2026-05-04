import { Link, useNavigate } from 'react-router-dom';
import { LogOut, LayoutDashboard, UserPlus } from 'lucide-react';
import { motion } from 'framer-motion';

const Navbar = () => {
  const navigate = useNavigate();
  const user = JSON.parse(localStorage.getItem('user'));
  const token = localStorage.getItem('token');

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  return (
    <motion.nav 
      initial={{ y: -50, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      className="glass sticky top-0 z-50 px-6 py-4 flex justify-between items-center"
    >
      <Link to="/" className="text-2xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-400 to-emerald-400">
        CRM Nexus
      </Link>

      <div className="flex gap-4 items-center">
        {token ? (
          <>
            <span className="text-gray-300 hidden sm:inline-block">Welcome, {user?.name}</span>
            <Link to="/dashboard" className="flex items-center gap-2 hover:text-blue-400 transition">
              <LayoutDashboard size={18} /> Dashboard
            </Link>
            <button 
              onClick={handleLogout}
              className="flex items-center gap-2 text-red-400 hover:text-red-300 transition ml-4"
            >
              <LogOut size={18} /> Logout
            </button>
          </>
        ) : (
          <>
            <Link to="/login" className="hover:text-blue-400 transition">Login</Link>
            <Link to="/register" className="flex items-center gap-2 bg-blue-600 hover:bg-blue-500 text-white px-4 py-2 rounded-lg transition">
              <UserPlus size={18} /> Register
            </Link>
          </>
        )}
      </div>
    </motion.nav>
  );
};

export default Navbar;
