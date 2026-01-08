import { useCallback } from 'react';
import useUserStore from '@/store/useUserStore';
import { getUser } from '@/api/services/userApi';

export const useUserSelection = () => {
    const { setSelectedUser, setLoading, setError } = useUserStore();

    const selectUser = useCallback(async (id: number) => {
        setLoading(true);
        setSelectedUser(null);

        try {
            const data = await getUser(id);
            setSelectedUser(data);
            setLoading(false);
        } catch (err) {
            const message = err instanceof Error ? err.message : 'Failed to fetch user';
            setError(message);
            setLoading(false);
        }
    }, [setSelectedUser, setLoading, setError]);

    const clearSelection = useCallback(() => {
        setSelectedUser(null);
    }, [setSelectedUser]);

    return { selectUser, clearSelection };
};
