import React from 'react';
import type { User } from '@/types/user';
import { useNavigate } from 'react-router-dom';
import Button from '@/components/common/Button';
import { Mail, Globe, Building, ArrowRight } from 'lucide-react';
import '@/styles/Dashboard/UserCard.css';

interface UserCardProps {
    user: User;
    onClick?: (user: User) => void;
}

const UserCard: React.FC<UserCardProps> = ({ user, onClick }) => {
    const navigate = useNavigate();

    const handleViewDetails = (e: React.MouseEvent) => {
        e.stopPropagation();
        if (onClick) onClick(user);
        navigate(`/users/${user.id}`);
    };

    return (
        <div className="user-card" onClick={handleViewDetails}>
            <div className="card-header">
                <div className="user-initials">
                    {user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                </div>
                <h3 className="user-name">{user.name}</h3>
            </div>

            <div className="card-body">
                <div className="info-row">
                    <Building size={16} className="icon" />
                    <span>{user.company.name}</span>
                </div>
                <div className="info-row">
                    <Mail size={16} className="icon" />
                    <span>{user.email}</span>
                </div>
                <div className="info-row">
                    <Globe size={16} className="icon" />
                    <span>{user.website}</span>
                </div>

                <div className="card-footer">
                    <Button
                        variant="primary"
                        onClick={handleViewDetails}
                        rightIcon={<ArrowRight size={16} />}
                        className="full-width"
                    >
                        View Details
                    </Button>
                </div>
            </div>
        </div>
    );
};

// Optimization: Use React.memo to prevent unnecessary re-renders of UserCard
// when the parent component updates but the user prop hasn't changed.
export default React.memo(UserCard);
