import React from 'react';
import { LayoutDashboard, X, LogOut, ChevronLeft, ChevronRight } from 'lucide-react';
import '@/styles/Layout/Sidebar.css';

interface SidebarProps {
    isOpen: boolean;
    toggleSidebar: () => void;
    isCollapsed: boolean;
    toggleCollapse: () => void;
}

const Sidebar: React.FC<SidebarProps> = ({ isOpen, toggleSidebar, isCollapsed, toggleCollapse }) => {
    return (
        <aside className={`sidebar ${isOpen ? 'open' : ''} ${isCollapsed ? 'collapsed' : ''}`}>
            <div className="sidebar-header">
                <div className="brand" onClick={toggleCollapse} style={{ cursor: 'pointer' }}>
                    {!isCollapsed && <span className="brand-name">Sidebar</span>}
                </div>
                <button className="collapse-btn" onClick={toggleCollapse}>
                    {isCollapsed ? <ChevronRight size={20} /> : <ChevronLeft size={20} />}
                </button>
                {/* Mobile Close Button */}
                <button className="close-btn" onClick={toggleSidebar}>
                    <X size={24} />
                </button>
            </div>

            <nav className="sidebar-nav">
                <ul>
                    <li>
                        <a href="#" className="nav-item active">
                            <LayoutDashboard size={20} />
                            {!isCollapsed && <span>Dashboard</span>}
                        </a>
                    </li>
                </ul>
            </nav>

            <div className="sidebar-footer">

                <a href="#" className="nav-item logout">
                    <LogOut size={20} />
                    {!isCollapsed && <span>Logout</span>}
                </a>
            </div>
        </aside>
    );
};

export default Sidebar;
