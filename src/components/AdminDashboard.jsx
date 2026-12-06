import React, { useState, useEffect } from "react";
import { X, Plus, Trash2, DollarSign, FileText } from "lucide-react";

export default function AdminDashboard({
  isOpen,
  onClose,
  services,
  setServices,
}) {
  const [activeTab, setActiveTab] = useState("bills");
  const [bills, setBills] = useState([]);

  const [newName, setNewName] = useState("");
  const [newCategory, setNewCategory] = useState("Radium & Signage");
  const [newRate, setNewRate] = useState("");
  const [newUnit, setNewUnit] = useState("प्रती नग");
  const [newCalcType, setNewCalcType] = useState("quantity");

  useEffect(() => {
    const savedBills = JSON.parse(
      localStorage.getItem("shiv_radium_bills") || "[]",
    );
    setBills(savedBills);
  }, [isOpen]);

  if (!isOpen) return null;

  const handleDeleteBill = (index) => {
    const updated = bills.filter((_, i) => i !== index);
    setBills(updated);
    localStorage.setItem("shiv_radium_bills", JSON.stringify(updated));
  };

  const handleAddService = (e) => {
    e.preventDefault();
    if (!newName || !newRate) return;

    const newServiceObj = {
      id: `srv-${Date.now()}`,
      category: newCategory,
      name: newName,
      rate: Number(newRate),
      unit: newUnit || "प्रती नग",
      calcType: newCalcType,
    };

    const updatedServices = [...services, newServiceObj];
    setServices(updatedServices);
    localStorage.setItem(
      "shiv_radium_services",
      JSON.stringify(updatedServices),
    );

    setNewName("");
    setNewRate("");
    setNewUnit("प्रती नग");
    alert("नवीन सर्व्हिस यशस्वीपणे ॲड झाली आहे!");
  };

  const totalRevenue = bills.reduce(
    (acc, curr) => acc + (Number(curr.total) || 0),
    0,
  );

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-2 sm:p-4 bg-slate-950/80 backdrop-blur-sm text-slate-900">
      <div className="bg-white border border-slate-300 w-full max-w-4xl h-[90vh] rounded-3xl shadow-2xl flex flex-col overflow-hidden">
        {/* Header */}
        <div className="bg-slate-900 text-white p-5 border-b border-slate-800 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="bg-amber-500 text-slate-950 p-2.5 rounded-xl font-bold">
              <DollarSign className="w-6 h-6 stroke-[2.5]" />
            </div>
            <div>
              <h2 className="text-xl font-black text-white">
                शिव रेडियम & डिजीटल - नियंत्रण कक्ष
              </h2>
              <p className="text-xs text-amber-400 font-bold">
                ओनर डॅशबोर्ड & बिल रेकॉर्ड्स
              </p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="bg-slate-800 hover:bg-slate-700 text-slate-200 p-2.5 rounded-full transition cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Navigation Tabs */}
        <div className="flex border-b border-slate-200 bg-slate-100 px-6 pt-3 gap-4">
          <button
            onClick={() => setActiveTab("bills")}
            className={`pb-3 px-4 font-black text-xs border-b-2 transition flex items-center gap-2 cursor-pointer ${activeTab === "bills" ? "border-amber-600 text-amber-700" : "border-transparent text-slate-600 hover:text-slate-900"}`}
          >
            <FileText className="w-4 h-4" /> ग्राहकांची बिल हिस्ट्री (
            {bills.length})
          </button>
          <button
            onClick={() => setActiveTab("services")}
            className={`pb-3 px-4 font-black text-xs border-b-2 transition flex items-center gap-2 cursor-pointer ${activeTab === "services" ? "border-amber-600 text-amber-700" : "border-transparent text-slate-600 hover:text-slate-900"}`}
          >
            <Plus className="w-4 h-4" /> सर्व्हिसेस & रेट्स जोडा
          </button>
        </div>

        {/* Content Body */}
        <div className="flex-grow overflow-y-auto p-6 space-y-6 bg-slate-50">
          {activeTab === "bills" ? (
            <div className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div className="bg-white border border-slate-300 rounded-2xl p-4 flex items-center justify-between shadow-sm">
                  <div>
                    <p className="text-xs font-bold text-slate-500">
                      एकूण सेव्ह बिले (Total Orders)
                    </p>
                    <p className="text-2xl font-black text-slate-950 mt-1">
                      {bills.length}
                    </p>
                  </div>
                  <div className="bg-blue-50 text-blue-600 p-3 rounded-xl border border-blue-200">
                    <FileText className="w-6 h-6" />
                  </div>
                </div>

                <div className="bg-white border border-slate-300 rounded-2xl p-4 flex items-center justify-between shadow-sm">
                  <div>
                    <p className="text-xs font-bold text-slate-500">
                      अंदाजित एकूण उलाढाल (Total Revenue)
                    </p>
                    <p className="text-2xl font-black text-amber-600 mt-1">
                      ₹{totalRevenue}
                    </p>
                  </div>
                  <div className="bg-amber-50 text-amber-600 p-3 rounded-xl border border-amber-200">
                    <DollarSign className="w-6 h-6" />
                  </div>
                </div>
              </div>

              <div className="bg-white border border-slate-300 rounded-2xl overflow-hidden shadow-sm">
                <div className="p-4 border-b border-slate-200 font-bold text-xs text-slate-800 bg-slate-100">
                  अलीकडील ग्राहकांची यादी व बिले
                </div>
                {bills.length === 0 ? (
                  <div className="p-8 text-center text-slate-500 text-xs">
                    अजून कोणतीही बिल हिस्ट्री सेव्ह केलेली नाही. बिल बुकमधून
                    प्रिंट काढल्यावर ते इथे आपोआप सेव्ह होईल.
                  </div>
                ) : (
                  <div className="divide-y divide-slate-200">
                    {bills.map((bill, index) => (
                      <div
                        key={index}
                        className="p-4 flex items-center justify-between hover:bg-slate-50 transition"
                      >
                        <div>
                          <p className="font-black text-slate-950 text-sm">
                            {bill.customerName || "सामान्य ग्राहक"}
                          </p>
                          <p className="text-xs text-slate-600 mt-0.5">
                            {bill.items || bill.serviceName}
                          </p>
                          <p className="text-[10px] text-slate-400 mt-1">
                            {bill.date}
                          </p>
                        </div>
                        <div className="flex items-center gap-4">
                          <span className="text-base font-black text-amber-600">
                            ₹{bill.total}
                          </span>
                          <button
                            onClick={() => handleDeleteBill(index)}
                            className="bg-rose-50 hover:bg-rose-100 text-rose-600 p-2 rounded-xl transition cursor-pointer"
                          >
                            <Trash2 className="w-4 h-4" />
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          ) : (
            <div className="max-w-xl mx-auto space-y-6">
              <div className="bg-white border border-slate-300 rounded-3xl p-6 shadow-sm space-y-4">
                <h3 className="text-sm font-black text-slate-950 flex items-center gap-2">
                  <Plus className="w-4 h-4 text-amber-600" /> नवीन सर्व्हिस
                  किंवा रेट ॲड करा
                </h3>

                <form onSubmit={handleAddService} className="space-y-4">
                  <div>
                    <label className="block text-xs font-bold text-slate-700 mb-1">
                      सर्व्हिसचे नाव
                    </label>
                    <input
                      type="text"
                      required
                      value={newName}
                      onChange={(e) => setNewName(e.target.value)}
                      placeholder="उदा. डिझायनर फ्रेम"
                      className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-slate-900 text-xs font-bold focus:outline-none focus:border-amber-600"
                    />
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        कॅटेगरी
                      </label>
                      <select
                        value={newCategory}
                        onChange={(e) => setNewCategory(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-slate-900 text-xs font-bold focus:outline-none focus:border-amber-600"
                      >
                        <option value="Photography & Video">
                          Photography & Video
                        </option>
                        <option value="Radium & Signage">
                          Radium & Signage
                        </option>
                        <option value="Flex & Printing">Flex & Printing</option>
                        <option value="Online Services">Online Services</option>
                      </select>
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        दर (Rate in ₹)
                      </label>
                      <input
                        type="number"
                        required
                        value={newRate}
                        onChange={(e) => setNewRate(e.target.value)}
                        placeholder="उदा. 150"
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-slate-900 text-xs font-bold focus:outline-none focus:border-amber-600"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        युनिट (Optional)
                      </label>
                      <input
                        type="text"
                        value={newUnit}
                        onChange={(e) => setNewUnit(e.target.value)}
                        placeholder="उदा. प्रती नग / स्क्वेअर फूट"
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-2.5 text-slate-900 text-xs font-bold focus:outline-none focus:border-amber-600"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-bold text-slate-700 mb-1">
                        कॅलक्यूलेशन टाईप
                      </label>
                      <select
                        value={newCalcType}
                        onChange={(e) => setNewCalcType(e.target.value)}
                        className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-slate-900 text-xs font-bold focus:outline-none focus:border-amber-600"
                      >
                        <option value="fixed">Fixed Price</option>
                        <option value="quantity">Per Quantity</option>
                        <option value="area_sqft">Area (Sq. Ft.)</option>
                        <option value="area_inch">Area (Sq. Inch)</option>
                      </select>
                    </div>
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-black py-3 px-4 rounded-xl shadow transition text-xs cursor-pointer mt-2"
                  >
                    सर्व्हिस लिस्टमध्ये ॲड करा
                  </button>
                </form>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
