import { useState, useEffect } from 'react';
import recordsApi from '../services/recordsApi';

function useRecords(searchTerm, statusFilter, departmentFilter, refreshKey) {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchRecords = async () => {
      setLoading(true);
      setError(null);
      
      try {
        const params = {};
        if (searchTerm) params.search = searchTerm;
        if (statusFilter) params.status = statusFilter;
        if (departmentFilter) params.department = departmentFilter;

        const data = await recordsApi.getAll(params);
        setRecords(data);
      } catch (err) {
        setError(err.response?.data?.error || 'Failed to fetch records. Please try again.');
        setRecords([]);
      } finally {
        setLoading(false);
      }
    };

    fetchRecords();
  }, [searchTerm, statusFilter, departmentFilter, refreshKey]);

  return { records, loading, error };
}

export default useRecords;

