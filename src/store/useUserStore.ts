import { create } from 'zustand';
import type { User } from '@/types/user';

interface UserState {
    users: User[];
    selectedUser: User | null;
    loading: boolean;
    error: string | null;
    setUsers: (users: User[]) => void;
    setSelectedUser: (user: User | null) => void;
    setLoading: (loading: boolean) => void;
    setError: (error: string | null) => void;
}

const useUserStore = create<UserState>((set) => ({
    users: [],
    selectedUser: null,
    loading: false,
    error: null,
    setUsers: (users) => set({ users }),
    setSelectedUser: (selectedUser) => set({ selectedUser }),
    setLoading: (loading) => set({ loading }),
    setError: (error) => set({ error }),
}));

export default useUserStore;
