import React from 'react';
import type { User } from '@/types/user';
import UserCard from './UserCard';
import '@/styles/Dashboard/UserList.css';

const MOCK_USERS: User[] = [
    {
        id: 1,
        name: "Leanne Graham",
        email: "Sincere@april.biz",
        phone: "1-770-736-8031 x56442",
        website: "hildegard.org",
        company: {
            name: "Romaguera-Crona",
            catchPhrase: "Multi-layered client-server neural-net",
            bs: "harness real-time e-markets"
        },
        address: {
            street: "Kulas Light",
            suite: "Apt. 556",
            city: "Gwenborough",
            zipcode: "92998-3874"
        }
    },
    {
        id: 2,
        name: "Ervin Howell",
        email: "Shanna@melissa.tv",
        phone: "010-692-6593 x09125",
        website: "anastasia.net",
        company: {
            name: "Deckow-Crist",
            catchPhrase: "Proactive didactic contingency",
            bs: "synergize scalable supply-chains"
        },
        address: {
            street: "Victor Plains",
            suite: "Suite 879",
            city: "Wisokyburgh",
            zipcode: "90566-7771"
        }
    },
    {
        id: 3,
        name: "Clementine Bauch",
        email: "Nathan@yesenia.net",
        phone: "1-463-123-4447",
        website: "ramiro.info",
        company: {
            name: "Romaguera-Jacobson",
            catchPhrase: "Face to face bifurcated interface",
            bs: "e-enable strategic applications"
        },
        address: {
            street: "Douglas Extension",
            suite: "Suite 847",
            city: "McKenziehaven",
            zipcode: "59590-4157"
        }
    }
];

const UserList: React.FC = () => {
    return (
        <div className="user-list-container">
            <div className="list-header">
                <h2>User Management</h2>
                <p>View and manage authorized users</p>
            </div>

            <div className="user-grid">
                {MOCK_USERS.map(user => (
                    <UserCard
                        key={user.id}
                        user={user}
                    />
                ))}
            </div>
        </div>
    );
};

export default UserList;
