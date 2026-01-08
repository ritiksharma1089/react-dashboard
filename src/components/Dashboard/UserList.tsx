import React from 'react';
import { useUsers } from '@/api/hooks/useUsers';
import { useUserSelection } from '@/api/hooks/useUserSelection';
import UserCard from './UserCard';
import '@/styles/Dashboard/UserList.css';

const UserList: React.FC = () => {
    const { users, loading, error } = useUsers();
    const { selectUser } = useUserSelection();

    if (loading && users.length === 0) {
        return <div className="loading-state">Loading users...</div>;
    }

    if (error) {
        return <div className="error-state">{error}</div>;
    }

    return (
        <div className="user-list-container">
            <div className="list-header">
                <h2>User Management</h2>
                <p>View and manage authorized users</p>
            </div>

            <div className="user-grid">
                {users.map(user => (
                    <UserCard
                        key={user.id}
                        user={user}
                        onClick={() => selectUser(user.id)}
                    />
                ))}
            </div>
        </div>
    );
};

export default UserList;
