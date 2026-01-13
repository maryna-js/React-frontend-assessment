import React, { useState } from 'react';
import recordsApi from '../../services/recordsApi';

function CreateRecordForm({ onSuccess }) {
  const [formData, setFormData] = useState({
    patientId: '',
    patientName: '',
    dateOfBirth: '',
    diagnosis: '',
    admissionDate: '',
    dischargeDate: '',
    status: 'Active',
    department: '',
  });

  const [errors, setErrors] = useState({});
  const [loading, setLoading] = useState(false);
  const [submitError, setSubmitError] = useState(null);
  const [successMessage, setSuccessMessage] = useState(null);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors(prev => ({ ...prev, [name]: '' }));
    }
    setSubmitError(null);
  };

  const validateForm = () => {
    const newErrors = {};

    if (!formData.patientId.trim()) {
      newErrors.patientId = 'Patient ID is required';
    } else if (!/^P\d+$/.test(formData.patientId)) {
      newErrors.patientId = 'Patient ID must start with P followed by numbers (e.g., P001)';
    }

    if (!formData.patientName.trim()) {
      newErrors.patientName = 'Patient name is required';
    } else if (formData.patientName.trim().length < 2) {
      newErrors.patientName = 'Patient name must be at least 2 characters';
    }

    if (!formData.dateOfBirth) {
      newErrors.dateOfBirth = 'Date of birth is required';
    } else {
      const dob = new Date(formData.dateOfBirth);
      if (dob >= new Date()) {
        newErrors.dateOfBirth = 'Date of birth must be in the past';
      }
    }

    if (!formData.diagnosis.trim()) {
      newErrors.diagnosis = 'Diagnosis is required';
    } else if (formData.diagnosis.trim().length < 2) {
      newErrors.diagnosis = 'Diagnosis must be at least 2 characters';
    }

    if (!formData.admissionDate) {
      newErrors.admissionDate = 'Admission date is required';
    }

    if (formData.dischargeDate) {
      if (formData.admissionDate && new Date(formData.dischargeDate) < new Date(formData.admissionDate)) {
        newErrors.dischargeDate = 'Discharge date must be after or equal to admission date';
      }
    }

    if (!formData.status) {
      newErrors.status = 'Status is required';
    }

    if (!formData.department.trim()) {
      newErrors.department = 'Department is required';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setSubmitError(null);
    setSuccessMessage(null);

    if (!validateForm()) {
      return;
    }

    setLoading(true);

    try {
      const recordData = {
        ...formData,
        dischargeDate: formData.dischargeDate || null,
      };

      await recordsApi.create(recordData);

      setSuccessMessage('Record created successfully!');
      setFormData({
        patientId: '',
        patientName: '',
        dateOfBirth: '',
        diagnosis: '',
        admissionDate: '',
        dischargeDate: '',
        status: 'Active',
        department: '',
      });

      if (onSuccess) {
        onSuccess();
      }
    } catch (err) {
      const errorMessage = err.response?.data?.error || 'Failed to create record. Please try again.';
      setSubmitError(errorMessage);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="mb-8 p-6 bg-white border border-gray-200 rounded-lg">
      <h2 className="text-xl font-bold text-gray-800 mb-4">Create New Record</h2>

      {successMessage && (
        <div className="mb-4 p-3 bg-green-50 border border-green-200 text-green-700 rounded">
          {successMessage}
        </div>
      )}

      {submitError && (
        <div className="mb-4 p-3 bg-red-50 border border-red-200 text-red-700 rounded">
          {submitError}
        </div>
      )}

      <form onSubmit={handleSubmit}>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label htmlFor="patientId" className="block text-sm font-medium text-gray-700 mb-1">
              Patient ID <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="patientId"
              name="patientId"
              value={formData.patientId}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded ${errors.patientId ? 'border-red-500' : 'border-gray-300'}`}
              placeholder="P001"
            />
            {errors.patientId && <p className="mt-1 text-sm text-red-600">{errors.patientId}</p>}
          </div>

          <div>
            <label htmlFor="patientName" className="block text-sm font-medium text-gray-700 mb-1">
              Patient Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="patientName"
              name="patientName"
              value={formData.patientName}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded ${errors.patientName ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.patientName && <p className="mt-1 text-sm text-red-600">{errors.patientName}</p>}
          </div>

          <div>
            <label htmlFor="dateOfBirth" className="block text-sm font-medium text-gray-700 mb-1">
              Date of Birth <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              id="dateOfBirth"
              name="dateOfBirth"
              value={formData.dateOfBirth}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded ${errors.dateOfBirth ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.dateOfBirth && <p className="mt-1 text-sm text-red-600">{errors.dateOfBirth}</p>}
          </div>

          <div>
            <label htmlFor="diagnosis" className="block text-sm font-medium text-gray-700 mb-1">
              Diagnosis <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="diagnosis"
              name="diagnosis"
              value={formData.diagnosis}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded ${errors.diagnosis ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.diagnosis && <p className="mt-1 text-sm text-red-600">{errors.diagnosis}</p>}
          </div>

          <div>
            <label htmlFor="admissionDate" className="block text-sm font-medium text-gray-700 mb-1">
              Admission Date <span className="text-red-500">*</span>
            </label>
            <input
              type="date"
              id="admissionDate"
              name="admissionDate"
              value={formData.admissionDate}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded ${errors.admissionDate ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.admissionDate && <p className="mt-1 text-sm text-red-600">{errors.admissionDate}</p>}
          </div>

          <div>
            <label htmlFor="dischargeDate" className="block text-sm font-medium text-gray-700 mb-1">
              Discharge Date
            </label>
            <input
              type="date"
              id="dischargeDate"
              name="dischargeDate"
              value={formData.dischargeDate}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded ${errors.dischargeDate ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.dischargeDate && <p className="mt-1 text-sm text-red-600">{errors.dischargeDate}</p>}
          </div>

          <div>
            <label htmlFor="status" className="block text-sm font-medium text-gray-700 mb-1">
              Status <span className="text-red-500">*</span>
            </label>
            <select
              id="status"
              name="status"
              value={formData.status}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded ${errors.status ? 'border-red-500' : 'border-gray-300'}`}
            >
              <option value="Active">Active</option>
              <option value="Discharged">Discharged</option>
              <option value="Pending">Pending</option>
              <option value="Cancelled">Cancelled</option>
            </select>
            {errors.status && <p className="mt-1 text-sm text-red-600">{errors.status}</p>}
          </div>

          <div>
            <label htmlFor="department" className="block text-sm font-medium text-gray-700 mb-1">
              Department <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              id="department"
              name="department"
              value={formData.department}
              onChange={handleChange}
              className={`w-full px-3 py-2 border rounded ${errors.department ? 'border-red-500' : 'border-gray-300'}`}
            />
            {errors.department && <p className="mt-1 text-sm text-red-600">{errors.department}</p>}
          </div>
        </div>

        <div className="mt-6">
          <button
            type="submit"
            disabled={loading}
            className="px-6 py-2 bg-blue-600 text-white rounded hover:bg-blue-700 disabled:bg-gray-400 disabled:cursor-not-allowed"
          >
            {loading ? 'Creating...' : 'Create Record'}
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateRecordForm;

