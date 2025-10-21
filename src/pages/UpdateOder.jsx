import React, { useState } from "react";
import axios from "axios";
import { Search } from "lucide-react"; // Lucide icon

const UpdateOrder = () => {
  const [orderId, setOrderId] = useState("");
  const [finalWeight, setFinalWeight] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const updateOrder = async () => {
    if (!orderId.trim() || !finalWeight) return;
    try {
      const res = await axios.put(
        `https://backend-chakisoftware-b868.vercel.app/updateorder/${orderId}`,
        { finalWeight: Number(finalWeight) }
      );
      setMessage(res.data.message);
      setError("");
    } catch (err) {
      setMessage("");
      setError(err.response?.data?.error || "Error updating order");
    }
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      <h2 className="text-2xl font-bold text-blue-800 mb-4 text-center">
        Update Order Final Weight
      </h2>

      {/* Input fields */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Enter Order ID..."
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          className="border border-blue-700 rounded px-4 py-2 flex-1"
        />
        <input
          type="number"
          placeholder="Enter Final Weight"
          value={finalWeight}
          onChange={(e) => setFinalWeight(e.target.value)}
          className="border border-blue-700 rounded px-4 py-2 w-32"
        />
        <button
          onClick={updateOrder}
          className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800 flex items-center gap-1"
        >
          <Search size={18} /> Update
        </button>
      </div>

      {/* Success/Error messages */}
      {message && <p className="text-green-600 font-bold">{message}</p>}
      {error && <p className="text-red-600 font-bold">{error}</p>}
    </div>
  );
};

export default UpdateOrder;
