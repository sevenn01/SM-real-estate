'use client';
import React, { useState } from 'react';
import { FiX } from 'react-icons/fi';

function CreateClient({ onCreate }) {
  const [client, setClient] = useState({
    name: "",
    idNational: "",
    start: "",
    project: "",
    typeOfContract: "Sell",
    contract: "pending"
  });

  const [errors, setErrors] = useState({});

  const validate = () => {
    const newErrors = {};
    if (!client.name.trim()) newErrors.name = "Name is required";
    if (!client.idNational.trim()) newErrors.idNational = "National ID is required";
    if (!client.project.trim()) newErrors.project = "Project name is required";
    return newErrors;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const validationErrors = validate();
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      return;
    }
    onCreate(client);
  };

  const handleChange = (field, value) => {
    setClient(prev => ({ ...prev, [field]: value }));
    setErrors(prev => ({ ...prev, [field]: undefined }));
  };

  return (
    <div className="space-y-6">
      <h2 className="text-2xl font-bold text-gray-800">Add New Client</h2>
      <form onSubmit={handleSubmit} className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Name */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700">Client Name</label>
          <input
            type="text"
            value={client.name}
            onChange={(e) => handleChange("name", e.target.value)}
            className={`mt-1 block w-full p-2 border rounded-md ${errors.name ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="e.g. Fatima Zahra"
          />
          {errors.name && <p className="text-red-500 text-xs mt-1">{errors.name}</p>}
        </div>

        {/* National ID */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700">National ID</label>
          <input
            type="text"
            value={client.idNational}
            onChange={(e) => handleChange("idNational", e.target.value)}
            className={`mt-1 block w-full p-2 border rounded-md ${errors.idNational ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="e.g. MA123456"
          />
          {errors.idNational && <p className="text-red-500 text-xs mt-1">{errors.idNational}</p>}
        </div>

        {/* Start Date */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700">Start Date</label>
          <input
            type="date"
            value={client.start}
            onChange={(e) => handleChange("start", e.target.value)}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
          />
        </div>

        {/* Project Name */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700">Project Name</label>
          <input
            type="text"
            value={client.project}
            onChange={(e) => handleChange("project", e.target.value)}
            className={`mt-1 block w-full p-2 border rounded-md ${errors.project ? 'border-red-500' : 'border-gray-300'}`}
            placeholder="e.g. Eco Valley"
          />
          {errors.project && <p className="text-red-500 text-xs mt-1">{errors.project}</p>}
        </div>

        {/* Type of Contract */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700">Type of Contract</label>
          <select
            value={client.typeOfContract}
            onChange={(e) => handleChange("typeOfContract", e.target.value)}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
          >
            <option>Sell</option>
            <option>Rental</option>
            <option>Sell/Rental</option>
          </select>
        </div>

        {/* Contract Status */}
        <div className="relative">
          <label className="block text-sm font-medium text-gray-700">Contract Status</label>
          <select
            value={client.contract}
            onChange={(e) => handleChange("contract", e.target.value)}
            className="mt-1 block w-full p-2 border border-gray-300 rounded-md"
          >
            <option>signed</option>
            <option>pending</option>
            <option>terminated</option>
          </select>
        </div>
      
        {/* Submit Button */}
        <div className="md:col-span-2 flex justify-end mt-4">
          <button
            type="submit"
            className="bg-green-600 text-white px-6 py-2 rounded-md hover:bg-green-700 transition"
          >
            Save Client
          </button>
        </div>
      </form>
    </div>
  );
}

export default CreateClient;