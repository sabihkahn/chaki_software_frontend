import React, { useEffect, useState } from "react";
import axios from "axios";
import { Copy,Search } from "lucide-react"; // Lucide icon

const AllOrders = () => {
  const [orders, setOrders] = useState([]);
  const [searchQuery, setSearchQuery] = useState("");

  // Fetch all orders initially
  useEffect(() => {
    const fetchOrders = async () => {
      try {
        const res = await axios.get(
          "https://backend-chakisoftware-b868.vercel.app/allorders"
        );
        setOrders(res.data.orders);
      } catch (err) {
        console.error("Error fetching orders:", err);
      }
    };

    fetchOrders();
  }, []);

  // Search orders when query changes
  useEffect(() => {
    const delayDebounce = setTimeout(async () => {
      if (searchQuery.trim() === "") {
        // If search is empty, fetch all orders again
        const res = await axios.get(
          "https://backend-chakisoftware-b868.vercel.app/allorders"
        );
        setOrders(res.data.orders);
      } else {
        try {
          const res = await axios.get(
            `https://backend-chakisoftware-b868.vercel.app/searchorders/${searchQuery}`
          );
          setOrders(res.data.orders);
        } catch (err) {
          console.error("Error searching orders:", err);
        }
      }
    }, 500); // 500ms debounce

    return () => clearTimeout(delayDebounce);
  }, [searchQuery]);

  // Copy ID to clipboard
  const copyToClipboard = (id) => {
    navigator.clipboard.writeText(id);
    alert(`Copied ID: ${id}`);
  };

  return (
    <>
      {/* Search Box */}
      <div className="text-center py-5 rounded-lg shadow-md mb-6 w-[70%] max-w-2xl mx-auto flex gap-2">
        <input
          className="border border-blue-700 rounded px-4 py-2 w-full"
          type="text"
          placeholder="Search by name or phone..."
          value={searchQuery}
          onChange={(e) => setSearchQuery(e.target.value)}
        />
        <button><Search size={23} /></button>
      </div>

      {/* Orders Grid */}
      <div className="p-4 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
        {orders.length === 0 && (
          <p className="text-center col-span-full text-gray-500">
            No orders found.
          </p>
        )}
        {orders.map((order) => (
          <div
            key={order._id}
            className="border rounded-lg p-4 shadow hover:shadow-lg"
          >
            <div className="flex justify-between items-center">
              <p className="font-bold text-blue-800 break-all">
                Token ID: {order._id}
              </p>
              <button
                onClick={() => copyToClipboard(order._id)}
                className="p-1 rounded hover:bg-gray-200"
              >
                <Copy size={18} />
              </button>
            </div>
            <p className="mt-2">{order.name}</p>
            {order.phone && <p className="text-gray-600 mt-1">{order.phone}</p>}
          </div>
        ))}
      </div>
    </>
  );
};

export default AllOrders;
