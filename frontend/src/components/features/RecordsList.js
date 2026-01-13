import React, { useState } from 'react';
import useRecords from '../../hooks/useRecords';
import useDepartments from '../../hooks/useDepartments';
import SearchAndFilters from './SearchAndFilters';
import RecordsTable from './RecordsTable';
import CreateRecordForm from './CreateRecordForm';

function RecordsList() {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('');
  const [departmentFilter, setDepartmentFilter] = useState('');
  const [refreshKey, setRefreshKey] = useState(0);
  
  const { records, loading, error } = useRecords(searchTerm, statusFilter, departmentFilter, refreshKey);
  const departments = useDepartments();

  const handleRecordCreated = () => {
    setRefreshKey(prev => prev + 1);
  };

  return (
    <div className="p-4 md:p-6 max-w-7xl mx-auto">
      <CreateRecordForm onSuccess={handleRecordCreated} />

      <h2 className="text-2xl font-bold text-gray-800 mb-6">Clinical Records</h2>

      <SearchAndFilters
        searchTerm={searchTerm}
        onSearchChange={setSearchTerm}
        statusFilter={statusFilter}
        onStatusFilterChange={setStatusFilter}
        departmentFilter={departmentFilter}
        onDepartmentFilterChange={setDepartmentFilter}
        departments={departments}
      />

      {loading && (
        <div className="text-center py-12">
          <p className="text-gray-600">Loading records...</p>
        </div>
      )}

      {error && !loading && (
        <div className="bg-red-50 border border-red-200 text-red-700 px-4 py-3 rounded-md mb-4">
          {error}
        </div>
      )}

      {!loading && !error && records.length === 0 && (
        <div className="text-center py-12">
          <p className="text-gray-600 text-lg">No records found</p>
          <p className="text-gray-500 text-sm mt-2">
            Try adjusting your search or filter criteria
          </p>
        </div>
      )}

      {!loading && !error && records.length > 0 && (
        <>
          <RecordsTable records={records} />
          <div className="mt-4 text-sm text-gray-600">
            Showing {records.length} record{records.length !== 1 ? 's' : ''}
          </div>
        </>
      )}
    </div>
  );
}

export default RecordsList;

