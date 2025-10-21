import React, { useState } from "react";
import axios from "axios";

const OderById = () => {
  const [orderId, setOrderId] = useState("");
  const [order, setOrder] = useState(null);
  const [error, setError] = useState("");

  const fetchOrder = async () => {
    if (!orderId.trim()) return;
    try {
      const res = await axios.get(
        `https://backend-chakisoftware-b868.vercel.app/orderbyid/${orderId}`
      );
      setOrder(res.data.order);
      setError("");
    } catch (err) {
      setOrder(null);
      setError(err.response?.data?.error || "Error fetching order");
    }
  };

  return (
    <div className="max-w-xl mx-auto p-4">
      {/* Input */}
      <div className="flex gap-2 mb-4">
        <input
          type="text"
          placeholder="Enter Order ID..."
          value={orderId}
          onChange={(e) => setOrderId(e.target.value)}
          className="border border-blue-700 rounded px-4 py-2 flex-1"
        />
        <button
          onClick={fetchOrder}
          className="bg-blue-700 text-white px-4 py-2 rounded hover:bg-blue-800"
        >
          Find
        </button>
      </div>

      {/* Error */}
      {error && (
        <p className="text-red-600 mb-4 font-bold text-center">{error}</p>
      )}

      {/* Display Order */}
      {order && (
        <div className="border rounded-lg p-4 shadow space-y-2">
          <p>
            <span className="font-bold text-blue-800">ID:</span> {order._id}
          </p>
          <p>
            <span className="font-bold text-blue-800">Name:</span> {order.name}
          </p>
          <p>
            <span className="font-bold text-blue-800">Phone:</span> {order.phone}
          </p>
          <p>
            <span className="font-bold text-blue-800">Is Cleaned:</span>{" "}
            {order.iscleaned ? "Yes" : "No"}
          </p>
          <p>
            <span className="font-bold text-blue-800">Initial Weight:</span>{" "}
            {order.initialWeight} kg
          </p>
          <p>
            <span className="font-bold text-blue-800">Final Weight:</span>{" "}
            {order.finalWeight} kg
          </p>
          <p>
            <span className="font-bold text-blue-800">Payment Type:</span>{" "}
            {order.paymentType}
          </p>
          <p>
            <span className="font-bold text-blue-800">Total Bill:</span> {order.totalBill}
          </p>
          <p>
            <span className="font-bold text-blue-800">Status:</span> {order.status}
          </p>
          <p>
            <span className="font-bold text-blue-800">Date:</span>{" "}
            {new Date(order.date).toLocaleString()}
          </p>
          <p>
            <span className="font-bold text-blue-800">Data Type:</span> {order.ataType}
          </p>
        </div>
      )}
    </div>
  );
};

export default OderById;
