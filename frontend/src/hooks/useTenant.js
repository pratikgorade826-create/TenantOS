import { useState, useEffect } from 'react';
import { fetchCurrentTenant } from '../services/tenantService';

export const useTenant = () => {
    const [tenant, setTenant] = useState(null);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);

    useEffect(() => {
        let isMounted = true;

        fetchCurrentTenant()
            .then((data) => {
                if (isMounted) {
                    setTenant(data);
                }
            })
            .catch((err) => {
                if (isMounted) {
                    setError(err.response?.status || 500);
                }
            })
            .finally(() => {
                if (isMounted) {
                    setLoading(false);
                }
            });

        return () => {
            isMounted = false;
        };
    }, []);

    return { tenant, loading, error };
};
