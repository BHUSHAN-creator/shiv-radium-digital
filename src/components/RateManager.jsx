import React, { useState } from "react";
import { Settings, Save, Check } from "lucide-react";

export default function RateManager({ services, setServices }) {
  const [editableServices, setEditableServices] = useState(services);
  const [successMsg, setSuccessMsg] = useState("");

  const handleRateChange = (id, newRate) => {
    const updated = editableServices.map((s) =>
      s.id === id ? { ...s, rate: Number(newRate) } : s,
    );
    setEditableServices(updated);
  };

  const handleSaveAll = () => {
    setServices(editableServices);
    localStorage.setItem(
      "shiv_radium_services",
      JSON.stringify(editableServices),
    );
    setSuccessMsg("सर्व्हिसचे दर यशस्वीपणे अपडेट झाले आहेत!");
    setTimeout(() => setSuccessMsg(""), 3000);
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-6">
      <div className="text-center">
        <span className="bg-amber-100 text-amber-800 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-amber-300 inline-block mb-2">
          ⚙️ रेट लिस्ट & एडिट मॅनेजर
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
          कोणत्याही सर्व्हिसचा दर थेट बदला
        </h2>
      </div>

      {successMsg && (
        <div className="bg-emerald-100 border border-emerald-400 text-emerald-800 px-4 py-3 rounded-2xl text-xs font-bold flex items-center gap-2">
          <Check className="w-4 h-4 text-emerald-600" /> {successMsg}
        </div>
      )}

      <div className="pro-card rounded-3xl p-6 bg-white space-y-4">
        <div className="divide-y divide-slate-200">
          {editableServices.map((srv) => (
            <div
              key={srv.id}
              className="py-4 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
            >
              <div>
                <span className="text-[10px] font-bold text-amber-600 uppercase">
                  {srv.category}
                </span>
                <h4 className="text-sm font-black text-slate-900">
                  {srv.name}
                </h4>
                <p className="text-xs text-slate-500">युनिट: {srv.unit}</p>
              </div>

              <div className="flex items-center gap-3 w-full sm:w-auto justify-end">
                <span className="text-xs font-bold text-slate-700">₹</span>
                <input
                  type="number"
                  value={srv.rate}
                  onChange={(e) => handleRateChange(srv.id, e.target.value)}
                  className="w-28 bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-sm font-black text-slate-900 focus:outline-none focus:border-amber-600 text-right"
                />
              </div>
            </div>
          ))}
        </div>

        <div className="pt-4 border-t border-slate-200">
          <button
            onClick={handleSaveAll}
            className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-black py-4 px-6 rounded-2xl shadow-lg transition flex items-center justify-center gap-2 text-sm cursor-pointer"
          >
            <Save className="w-4 h-4 stroke-[2.5]" /> सर्व बदल सेव्ह करा (Save
            Rates)
          </button>
        </div>
      </div>
    </div>
  );
}
