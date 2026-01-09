import React, { useEffect, useState } from 'react';
import { Menu, Bell, User,Moon,Sun } from 'lucide-react';
import '@/styles/Layout/Navbar.css';

interface NavbarProps {
    toggleSidebar: () => void;
}

const Navbar: React.FC<NavbarProps> = ({ toggleSidebar }) => {
 const [theme, setTheme] = useState('light');

 
    useEffect(() => {
    document.documentElement.setAttribute('theme', theme);
  }, [theme]);

  const toggleTheme = () => {
    setTheme(prev => (prev === 'light' ? 'dark' : 'light'));
  };


    return (
        <header className="navbar">
            <div className="navbar-left">
                <button className="menu-btn" onClick={toggleSidebar}>
                    <Menu size={24} />
                </button>
                <h1 className="page-title">Dashboard</h1>
            </div>

            <div className="navbar-right">


            
                 <button className="icon-btn" onClick={toggleTheme} title="Toggle theme">
          {theme === 'light' ? <Moon size={20} /> : <Sun size={20} />}
        </button>
{/* // this help in toggle theme from light to dark and reverse  */}


                <button className="icon-btn">
                    <Bell size={20} />
                    <span className="notification-badge"></span>
                </button>
                <div className="user-profile">
                    <div className="avatar">
                        <User size={20} />
                    </div>
                    <span className="username">Darshan B.</span>
                </div>
            </div>
        </header>
    );
};

export default Navbar;
