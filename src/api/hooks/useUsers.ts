import { useEffect, useCallback } from 'react';
import useUserStore from '@/store/useUserStore';
import { getUsers } from '@/api/services/userApi';

export const useUsers = () => {
    const { users, loading, error, setUsers, setLoading, setError } = useUserStore();

    const fetchUsers = useCallback(async () => {
        if (users.length > 0) return; // Cache check

        setLoading(true);
        try {
            const data = await getUsers();
            setUsers(data);
            setLoading(false);
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Failed to fetch users';
            setError(message);
            setLoading(false);
        }
    }, [users.length, setUsers, setLoading, setError]);

    useEffect(() => {
        fetchUsers();
    }, [fetchUsers]);

    return { users, loading, error };
};
