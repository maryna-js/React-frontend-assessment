import { useState, useEffect } from 'react';
import recordsApi from '../services/recordsApi';

function useDepartments() {
  const [departments, setDepartments] = useState([]);

  useEffect(() => {
    const fetchDepartments = async () => {
      try {
        const data = await recordsApi.getDepartments();
        setDepartments(data);
      } catch (err) {
        console.error('Error fetching departments:', err);
      }
    };
    fetchDepartments();
  }, []);

  return departments;
}

export default useDepartments;

