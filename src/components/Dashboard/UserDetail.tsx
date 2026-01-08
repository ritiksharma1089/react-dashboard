import React, { useEffect, useState } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { getUser } from '@/api/services/userApi';
import { ArrowLeft, MapPin, Phone, Globe, Building2, Mail } from 'lucide-react';
import '@/styles/Dashboard/UserDetail.css';
import type { User } from '@/types/user';

const UserDetail: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const navigate = useNavigate();
    const [user, setUser] = useState<User | null>(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState<string | null>(null);

    useEffect(() => {
        const fetchUser = async () => {
            if (!id) return;
            try {
                const userData = await getUser(Number(id));
                setUser(userData);
            } catch (err) {
                setError(err instanceof Error ? err.message : 'Failed to fetch user');
            } finally {
                setLoading(false);
            }
        };

        fetchUser();
    }, [id]);

    if (loading) return <div className="loading-state">Loading user details...</div>;
    if (error || !user) return <div className="error-state">{error || 'User not found'}</div>;

    return (
        <div className="user-detail-container">
            <button className="back-btn" onClick={() => navigate(-1)}>
                <ArrowLeft size={20} />
                Back to Users
            </button>

            <div className="detail-card">
                <div className="detail-header">
                    <div className="large-avatar">
                        {user.name.split(' ').map(n => n[0]).join('').slice(0, 2)}
                    </div>
                    <div className="user-title">
                        <h1>{user.name}</h1>
                        <span className="username">@{user.username}</span>
                    </div>
                </div>

                <div className="detail-grid">
                    <div className="detail-section">
                        <h3 className="section-title">Contact Information</h3>
                        <div className="info-group">
                            <div className="info-item">
                                <Mail size={20} className="icon" />
                                <div className="info-content">
                                    <span className="label">Email</span>
                                    <span className="value">{user.email}</span>
                                </div>
                            </div>
                            <div className="info-item">
                                <Phone size={20} className="icon" />
                                <div className="info-content">
                                    <span className="label">Phone</span>
                                    <span className="value">{user.phone}</span>
                                </div>
                            </div>
                            <div className="info-item">
                                <Globe size={20} className="icon" />
                                <div className="info-content">
                                    <span className="label">Website</span>
                                    <span className="value">{user.website}</span>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="detail-section">
                        <h3 className="section-title">Company & Location</h3>
                        <div className="info-group">
                            <div className="info-item">
                                <Building2 size={20} className="icon" />
                                <div className="info-content">
                                    <span className="label">Company</span>
                                    <span className="value">{user.company.name}</span>
                                </div>
                            </div>
                            <div className="info-item">
                                <MapPin size={20} className="icon" />
                                <div className="info-content">
                                    <span className="label">Address</span>
                                    <span className="value">
                                        {user.address.street}, {user.address.city}
                                    </span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default UserDetail;
