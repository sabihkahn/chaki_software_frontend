import React, { useState, useEffect } from "react";
import axios from "axios";

const OrderForm = () => {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    product: "",
    initialWeight: "",
    paymentType: "",
    totalBill: "",
    iscleaned: false,
  });

  const baseURL = "https://backend-chakisoftware-b868.vercel.app/";

  // 🔹 Load rates from localStorage or default ones
  const defaultRates = {
    "Gandum (With Safai)": 360,
    "Gandum (Without Safai)": 280,
    Bajra: 280,
    Jon: 400,
    Sato: 280,
    Besan: 200,
    Chawal: 200,
    Makai: 360,
    "Chene Sugar": 200,
    "Daliya Bareek": 240,
    "Daliya Mota": 200,
    "Chawal Chanaye": 200,
  };

  const [rates, setRates] = useState(() => {
    const saved = localStorage.getItem("attaRates");
    return saved ? JSON.parse(saved) : defaultRates;
  });

  const [showRates, setShowRates] = useState(false);

  // 🔹 Recalculate total bill when product or weight changes
  useEffect(() => {
    const rate = rates[formData.product] || 0;
    const weight = parseFloat(formData.initialWeight) || 0;
    const total = ((rate / 40) * weight).toFixed(0);
    setFormData((prev) => ({ ...prev, totalBill: total }));
  }, [formData.product, formData.initialWeight, rates]);

  // 🔹 Save updated rates to localStorage
  useEffect(() => {
    localStorage.setItem("attaRates", JSON.stringify(rates));
  }, [rates]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleRateChange = (product, value) => {
    setRates((prev) => ({
      ...prev,
      [product]: Number(value),
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await axios.post(`${baseURL}order`, formData);
      alert("✅ Order saved successfully!");
      setFormData({
        name: "",
        phone: "",
        product: "",
        initialWeight: "",
        paymentType: "",
        totalBill: "",
        iscleaned: false,
      });
    } catch (err) {
      alert("❌ Failed to save order: " + err.message);
    }
  };

  return (
    <>
    <section className="text-center py-5 rounded-lg shadow-md mb-6 w-full max-w-2xl mx-auto">
  <h1 className="text-2xl md:text-3xl font-bold text-blue-800">
    Shafiq Cyclone Atta Chaki and Rice Sheller
  </h1>
  <p className="text-lg md:text-xl text-blue-600 mt-1 font-medium">
     0312-6875281
  </p>
</section>

    <div className="min-h-[50vh] bg-gray-100 flex items-center justify-center p-6">
      <div className="bg-white shadow-lg border border-gray-300 rounded-lg w-full max-w-2xl">
        {/* Header Section */}
        <div className="bg-blue-50 border-b border-gray-300 px-5 py-3 rounded-t-lg flex justify-between items-center">
          <h2 className="text-lg font-semibold text-gray-700">🧾 Atta Booking</h2>
          <button
            type="button"
            onClick={() => setShowRates(true)}
            className="bg-blue-600 text-white px-3 py-1 text-sm rounded hover:bg-blue-700"
          >
            Rates
          </button>
        </div>

        {/* Form Section */}
        <form onSubmit={handleSubmit} className="p-5 space-y-4">
          <div className="grid grid-cols-2 gap-4">
            {/* Name */}
            <div>
              <label className="text-sm font-semibold text-gray-700">نام</label>
              <input
                type="text"
                name="name"
                value={formData.name}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-2 py-1 text-right focus:outline-none focus:ring-1 focus:ring-blue-400"
              />
            </div>

            {/* Phone */}
            <div>
              <label className="text-sm font-semibold text-gray-700">موبائل</label>
              <input
                type="text"
                name="phone"
                value={formData.phone}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-2 py-1 text-right focus:outline-none focus:ring-1 focus:ring-blue-400"
              />
            </div>

            {/* Product */}
            <div>
              <label className="text-sm font-semibold text-gray-700">پراڈکٹ منتخب کریں</label>
              <select
                name="product"
                value={formData.product}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-2 py-1 text-right focus:outline-none focus:ring-1 focus:ring-blue-400"
              >
                <option value="">-- انتخاب کریں --</option>
                {Object.keys(rates).map((item) => (
                  <option key={item} value={item}>
                    {item}
                  </option>
                ))}
              </select>
              {formData.product && (
                <p className="text-xs text-gray-600 mt-1">
                  Rate: {rates[formData.product]} per 40kg
                </p>
              )}
            </div>

            {/* Weight */}
            <div>
              <label className="text-sm font-semibold text-gray-700">ابتدائی وزن (kg)</label>
              <input
                type="number"
                name="initialWeight"
                value={formData.initialWeight}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-2 py-1 text-right focus:outline-none focus:ring-1 focus:ring-blue-400"
              />
            </div>

            {/* Total Bill */}
            <div>
              <label className="text-sm font-semibold text-gray-700">کل بل (آٹو)</label>
              <input
                type="text"
                name="totalBill"
                value={formData.totalBill}
                readOnly
                className="w-full border border-gray-300 rounded px-2 py-1 bg-gray-100 text-right"
              />
            </div>

            {/* Payment Type Selector */}
            <div>
              <label className="text-sm font-semibold text-gray-700">ادائیگی کی قسم</label>
              <select
                name="paymentType"
                value={formData.paymentType}
                onChange={handleChange}
                className="w-full border border-gray-300 rounded px-2 py-1 text-right focus:outline-none focus:ring-1 focus:ring-blue-400"
              >
                <option value="">-- انتخاب کریں --</option>
                <option value="With Money">💵 Only Money</option>
                <option value="With Flour">🌾 Only Flour</option>
                <option value="With Money and Flour">💵🌾 Money & Flour</option>
              </select>
            </div>

            {/* Cleaned Checkbox */}
            <div className="col-span-2 flex items-center gap-2">
              <input
                type="checkbox"
                name="iscleaned"
                checked={formData.iscleaned}
                onChange={handleChange}
                className="h-4 w-4"
              />
              <label className="text-sm font-semibold text-gray-700">کیا صفائی کی گئی ہے؟</label>
            </div>
          </div>

          {/* Buttons */}
          <div className="flex justify-between mt-6">
            <button
              type="submit"
              className="bg-blue-600 text-white px-5 py-2 rounded hover:bg-blue-700"
            >
              💾 Save
            </button>
            <button
              type="button"
              onClick={() =>
                setFormData({
                  name: "",
                  phone: "",
                  product: "",
                  initialWeight: "",
                  paymentType: "",
                  totalBill: "",
                  iscleaned: false,
                })
              }
              className="bg-gray-300 text-gray-800 px-5 py-2 rounded hover:bg-gray-400"
            >
              🔄 Clear
            </button>
          </div>
        </form>
      </div>

      {/* 🔹 RATES MODAL */}
      {showRates && (
        <div className="fixed inset-0 bg-black bg-opacity-40 flex items-center justify-center">
          <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-5">
            <h3 className="text-lg font-semibold text-gray-700 mb-4">
              💰 Edit Rates (Per 40kg)
            </h3>
            <div className="space-y-2 max-h-80 overflow-y-auto">
              {Object.keys(rates).map((product) => (
                <div key={product} className="flex justify-between items-center">
                  <span className="text-sm text-gray-700">{product}</span>
                  <input
                    type="number"
                    value={rates[product]}
                    onChange={(e) => handleRateChange(product, e.target.value)}
                    className="border border-gray-300 rounded px-2 py-1 w-20 text-right"
                  />
                </div>
              ))}
            </div>

            <div className="flex justify-end gap-3 mt-4">
              <button
                onClick={() => setShowRates(false)}
                className="bg-gray-300 text-gray-800 px-4 py-1 rounded hover:bg-gray-400"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
    </>
  );
};

export default OrderForm;
