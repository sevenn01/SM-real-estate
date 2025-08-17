'use client';
import React, { useState } from 'react';
import { FiSearch } from 'react-icons/fi';
import CreateClient from '../../components/CreateClient';

function Clients() {
  const clientsData = [
     {
    name: "Sara El Idrissi",
    idNational: "JI123456",
    start: "2025-08-01",
    type: "Client",
    project: "Green Alfonso",
    typeOfContract: "Sell/rental",
    contract: "awaiting"
    //give me another thing world in the place of yet to be signed
  },
  {
    name: "Youssef Benali",
    idNational: "MA789012",
    start: "2025-07-15",
    type: "Client",
    project: "Solar Horizon",
    typeOfContract: "Rental",
    contract: "signed"
  },
  {
    name: "Fatima Zahra",
    idNational: "JI654321",
    start: "2025-06-20",
    type: "Client",
    project: "Eco Valley",
    typeOfContract: "Sell",
    contract: "pending review"
  },
  {
    name: "Omar El Fassi",
    idNational: "MA112233",
    start: "2025-08-10",
    type: "Client",
    project: "Green Alfonso",
    typeOfContract: "Sell/rental",
    contract: "signed"
  },
  {
    name: "Nadia Toumi",
    idNational: "JI998877",
    start: "2025-05-30",
    type: "Client",
    project: "Atlas Renewables",
    typeOfContract: "Rental",
    contract: "awaiting"
  },
  {
    name: "Fatima Zahra",
    idNational: "JI654321",
    start: "2025-06-20",
    type: "Client",
    project: "Eco Valley",
    typeOfContract: "Sell",
    contract: "pending review"
  },
  {
    name: "Fatima Zahra",
    idNational: "JI654321",
    start: "2025-06-20",
    type: "Client",
    project: "Eco Valley",
    typeOfContract: "Sell",
    contract: "terminated"
  },
  {
    name: "Omar El Fassi",
    idNational: "MA112233",
    start: "2025-08-10",
    type: "Client",
    project: "Green Alfonso",
    typeOfContract: "rental",
    contract: "signed"
  }

  ];

  const [clients, setClients] = useState(clientsData);
  const [showModal, setShowModal] = useState(false);
  const [confirmDelete, setConfirmDelete] = useState(null);

  const contractHighlight = (contract) => {
    if (contract.includes("signed")) return "bg-green-100 text-green-700";
    if (contract.includes("pending")) return "bg-yellow-100 text-yellow-700";
    if (contract.includes("terminated")) return "bg-red-100 text-red-700";
    return "bg-gray-100 text-gray-700";
  };

  const handleSearch = (e) => {
    const searchItem = e.target.value.toLowerCase();
    const filteredClients = clientsData.filter(client =>
      client.name.toLowerCase().includes(searchItem) ||
      client.email.toLowerCase().includes(searchItem) ||
      client.project.toLowerCase().includes(searchItem)
    );
    setClients(filteredClients);
  };
  const handleAddClient = (newClient) => {
    setClients([...clients, newClient]);
    setShowModal(false);
  }
  const handleDeleteClient = (client) => {
      setClients(clients.filter(c => c.idNational !== client.idNational));
      setConfirmDelete(null);
  }
  const handleView = (client) => {
    alert(`Viewing details for ${client.name}`);
  };
  const handleEdit = (client) => {
    alert(`Editing details for ${client.name}`);
    const newClient = prompt(`enter New name of ${client.name}`)
    client.name = newClient;
    setClients(clients.map(c => c.idNational === client.idNational ? client : c));
  };

  return (
    <div className="w-full h-full px-10 py-16 bg-gray-100 text-gray-800 space-y-8">
      <div className="flex flex-col md:flex-row md:items-center md:justify-between space-y-4 md:space-y-0">
        <h1 className="text-3xl font-bold tracking-tight">Client Directory</h1>
            <div className="flex gap-4 w-full md:w-auto">
                <div className="relative flex-1">
                    <FiSearch className="absolute top-3 left-3 text-gray-400" />
                    <input
                    type="text"
                    onChange={handleSearch}
                    placeholder="Search clients..."
                    className="pl-10 pr-4 py-2 w-full rounded-md border border-gray-300 focus:outline-none focus:ring-2 focus:ring-blue-500"
                    />
                </div>
                <button
                    onClick={() => setShowModal(true)}
                    className="cursor-pointer bg-green-600 text-white px-4 py-2 rounded-md hover:bg-green-700 transition"
                >
                    Add Client
                </button>
            </div>

      </div>

      <div className="overflow-x-auto rounded-lg shadow">
        <table className="min-w-full bg-white">
          <thead className="bg-gray-50 text-gray-600 text-sm uppercase tracking-wide">
            <tr>
              <th className="px-6 py-3 text-left">Client Name</th>
              <th className="px-6 py-3 text-left">ID National</th>
              <th className="px-6 py-3 text-left">Project</th>
              <th className="px-6 py-3 text-left bg-yellow-400/20">Contract Status</th>
              <th className="px-6 py-3 text-left">Handles</th>
            </tr>
          </thead>
          <tbody className="text-sm divide-y divide-gray-100">
            {clients.map((client, index) => (
              <tr key={index} className="hover:bg-gray-50 transition">
                <td className="px-6 py-4 font-medium">{client.name}</td>
                <td className="px-6 py-4">{client.idNational}</td>
                <td className="px-6 py-4">{client.project}</td>
                <td className=" px-1 py-4 w-48 ">
                  <span className={`px-3 py-1   rounded-full text-xs font-semibold ${contractHighlight(client.contract)}`}>
                    {client.contract}
                  </span>
                </td>
                <td className="handlesBtn px-6 py-4 flex gap-2">
                    {/* View Button */}
                    <button
                      onClick={() => handleView(client)}
                      className="inline-flex items-center px-3 py-1 text-sm font-medium text-gray-600 bg-gray-100  rounded-[20%] hover:bg-blue-200 transition cursor-pointer"
                    >
                      View
                    </button>

                    {/* Edit Button */}
                    <button
                      onClick={() => handleEdit(client)}
                      className="inline-flex items-center px-3 py-1 text-sm font-medium text-gray-600 bg-gray-100 rounded-[20%] hover:bg-yellow-200 transition cursor-pointer"
                    >
                      Edit
                    </button>

                    {/* Delete Button */}
                    <button
                      onClick={() => setConfirmDelete(client)}
                      className="inline-flex items-center px-3 py-1 text-sm font-medium text-gray-600 bg-gray-100  rounded-[20%] hover:bg-red-200 transition cursor-pointer"
                    >
                      Delete
                    </button>
                  </td>
              </tr>
            ))}
            {clients.length === 0 && (
              <tr>
                <td colSpan="4" className="px-6 py-4 text-center text-gray-400">
                  No clients found.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
      {/* Modal for adding a new client */}
      {showModal && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 transition-opacity ">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-lg p-6 relative">
            <button
              onClick={() => setShowModal(false)}
              className="absolute top-3 right-3 text-gray-500 hover:text-red-500 text-xl"
            >
              &times;
            </button>
            <CreateClient onCreate={handleAddClient} />
          </div>
        </div>
      )}
      {/* Modal for delete Client */}
      {confirmDelete && (
        <div className="fixed inset-0 bg-black/30 backdrop-blur-sm flex items-center justify-center z-50 transition-opacity">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6 relative">
            <h2 className="text-lg font-semibold mb-4">Confirm Delete</h2>
            <p>Are you sure you want to delete {confirmDelete.name}?</p>
            <div className="mt-4 flex justify-end gap-2">
              <button
                onClick={() => setConfirmDelete(null)}
                className="px-4 py-2 bg-gray-200 text-gray-700 rounded-md hover:bg-gray-300"
              >
                Cancel
              </button>
              <button
                onClick={() => handleDeleteClient(confirmDelete)}
                className="px-4 py-2 bg-red-600 text-white rounded-md hover:bg-red-700"
              >
                Delete
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Clients;