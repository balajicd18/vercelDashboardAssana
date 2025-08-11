// components/StatusChangeModal.jsx
import React from "react";

const StatusChangeModal = ({ isOpen, onClose, onConfirm, newStatus }) => {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-[#00000000] bg-opacity-40 flex justify-center items-center z-50">
      <div className="bg-white p-6 rounded-lg  shadow-lg">
        <h2 className="text-lg font-semibold mb-4">Confirm Status Change</h2>
        <p className="mb-6">Are you sure you want to change the status to <span className="font-bold text-blue-600">{newStatus}</span>?</p>
        <div className="flex justify-center space-x-12">
          <button
            onClick={onClose}
            className="px-4 py-2 bg-gray-300 text-gray-700 rounded "
          >
            No
          </button>
          <button
            onClick={onConfirm}
            className="px-4 py-2 bg-[#ED7D7D] text-white rounded"
          >
            Yes
          </button>
        </div>
      </div>
    </div>
  );
};

export default StatusChangeModal;
