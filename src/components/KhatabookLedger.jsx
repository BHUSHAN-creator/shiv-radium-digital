import React, { useState } from "react";
import { BookOpen, Search, Trash2, Edit3, Plus, UserPlus } from "lucide-react";

export default function KhatabookLedger() {
  const [bills, setBills] = useState(() => {
    return JSON.parse(localStorage.getItem("shiv_radium_bills") || "[]");
  });

  const [selectedMonth, setSelectedMonth] = useState("All");
  const [filterStatus, setFilterStatus] = useState("All");
  const [search, setSearch] = useState("");
  const [editingEntry, setEditingEntry] = useState(null);

  // Quick Add Customer Form State
  const [showAddForm, setShowAddForm] = useState(false);
  const [newName, setNewName] = useState("");
  const [newMobile, setNewMobile] = useState("");
  const [newItems, setNewItems] = useState("");
  const [newTotal, setNewTotal] = useState("");
  const [newJama, setNewJama] = useState("");
  const [newMode, setNewMode] = useState("Cash");

  const months = ["All", ...new Set(bills.map((b) => b.month).filter(Boolean))];

  const handleQuickAdd = (e) => {
    e.preventDefault();
    if (!newName || !newTotal) return;

    const totalVal = Number(newTotal);
    const jamaVal = Number(newJama) || 0;
    const bakiVal = totalVal - jamaVal;
    const today = new Date();

    const newEntry = {
      id: `KB-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: newName,
      customerMobile: newMobile || "-",
      items: newItems || "खाताबुक नोंद",
      paymentMode: newMode,
      total: totalVal,
      jama: jamaVal,
      baki: bakiVal > 0 ? bakiVal : 0,
      date: today.toISOString().split("T")[0],
      month: today.toLocaleString("en-US", { month: "long", year: "numeric" }),
    };

    const updated = [newEntry, ...bills];
    setBills(updated);
    localStorage.setItem("shiv_radium_bills", JSON.stringify(updated));

    // Reset
    setNewName("");
    setNewMobile("");
    setNewItems("");
    setNewTotal("");
    setNewJama("");
    setShowAddForm(false);
    alert("कस्टमरची खाताबुक नोंद यशस्वीपणे सेव्ह झाली!");
  };

  const filtered = bills.filter((b) => {
    const matchMonth = selectedMonth === "All" || b.month === selectedMonth;
    const matchSearch =
      b.customerName.toLowerCase().includes(search.toLowerCase()) ||
      b.customerMobile.includes(search);
    const matchStatus =
      filterStatus === "All" ||
      (filterStatus === "Pending" && b.baki > 0) ||
      (filterStatus === "Paid" && b.baki === 0);
    return matchMonth && matchSearch && matchStatus;
  });

  const totalWorkAmount = filtered.reduce(
    (acc, b) => acc + (Number(b.total) || 0),
    0,
  );
  const totalJamaAmount = filtered.reduce(
    (acc, b) => acc + (Number(b.jama) || 0),
    0,
  );
  const totalBakiAmount = filtered.reduce(
    (acc, b) => acc + (Number(b.baki) || 0),
    0,
  );

  const handleSaveQuickEdit = (e) => {
    e.preventDefault();
    const updatedBaki = Number(editingEntry.total) - Number(editingEntry.jama);
    const updatedList = bills.map((b) =>
      b.id === editingEntry.id
        ? {
            ...editingEntry,
            total: Number(editingEntry.total),
            jama: Number(editingEntry.jama),
            baki: updatedBaki > 0 ? updatedBaki : 0,
          }
        : b,
    );

    setBills(updatedList);
    localStorage.setItem("shiv_radium_bills", JSON.stringify(updatedList));
    setEditingEntry(null);
  };

  const handleDeleteEntry = (id) => {
    const updated = bills.filter((b) => b.id !== id);
    setBills(updated);
    localStorage.setItem("shiv_radium_bills", JSON.stringify(updated));
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-6 text-slate-900">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div>
          <span className="bg-amber-100 text-amber-900 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-amber-300 inline-block mb-1">
            📒 डिजिटल खाताबुक (Khatabook Ledger)
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
            महिनानिहाय कामाचा, जमा व बाकीचा हिशोब
          </h2>
        </div>
        <button
          onClick={() => setShowAddForm(!showAddForm)}
          className="bg-slate-900 hover:bg-slate-800 text-white font-extrabold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow"
        >
          <UserPlus className="w-4 h-4 text-amber-400" />{" "}
          {showAddForm ? "फॉर्म बंद करा" : "नवीन कस्टमर जोडा"}
        </button>
      </div>

      {/* Quick Add Customer Form */}
      {showAddForm && (
        <div className="bg-white border-2 border-amber-500 p-6 rounded-3xl shadow-xl space-y-4">
          <h3 className="text-sm font-black text-slate-950 flex items-center gap-2">
            <UserPlus className="w-4 h-4 text-amber-600" /> खाताबुकमध्ये नवीन
            कस्टमर एकतर्फी जोडा
          </h3>
          <form
            onSubmit={handleQuickAdd}
            className="grid grid-cols-1 sm:grid-cols-3 gap-3"
          >
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                ग्राहकाचे नाव
              </label>
              <input
                type="text"
                required
                value={newName}
                onChange={(e) => setNewName(e.target.value)}
                placeholder="उदा. सुरेश पाटील"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                मोबाईल नंबर
              </label>
              <input
                type="tel"
                maxLength="10"
                value={newMobile}
                onChange={(e) =>
                  setNewMobile(e.target.value.replace(/\D/g, ""))
                }
                placeholder="10 अंकी नंबर"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                कामाचा तपशील
              </label>
              <input
                type="text"
                value={newItems}
                onChange={(e) => setNewItems(e.target.value)}
                placeholder="उदा. फ्लेक्स बॅनर 10x4"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                एकूण ठरलेली रक्कम (₹)
              </label>
              <input
                type="number"
                required
                value={newTotal}
                onChange={(e) => setNewTotal(e.target.value)}
                placeholder="उदा. 1500"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                आता जमा रक्कम (₹)
              </label>
              <input
                type="number"
                value={newJama}
                onChange={(e) => setNewJama(e.target.value)}
                placeholder="उदा. 500"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                पेमेंट मोड
              </label>
              <select
                value={newMode}
                onChange={(e) => setNewMode(e.target.value)}
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-900"
              >
                <option value="Cash">Cash (रोख)</option>
                <option value="Online / UPI">Online / UPI</option>
                <option value="Pending">Pending (बाकी)</option>
              </select>
            </div>
            <div className="sm:col-span-3 pt-2">
              <button
                type="submit"
                className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-black py-3 rounded-xl text-xs cursor-pointer shadow"
              >
                खाताबुकमध्ये सेव्ह करा
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Summary Cards */}
      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        <div className="bg-white border border-slate-300 p-5 rounded-2xl shadow-sm">
          <p className="text-xs font-bold text-slate-500">
            एकूण काम झाले (Total Billed)
          </p>
          <p className="text-2xl font-black text-slate-950 mt-1">
            ₹{totalWorkAmount}
          </p>
        </div>
        <div className="bg-emerald-50 border border-emerald-300 p-5 rounded-2xl shadow-sm">
          <p className="text-xs font-bold text-emerald-800">
            एकूण जमा रक्कम (Total Received)
          </p>
          <p className="text-2xl font-black text-emerald-700 mt-1">
            ₹{totalJamaAmount}
          </p>
        </div>
        <div className="bg-rose-50 border border-rose-300 p-5 rounded-2xl shadow-sm">
          <p className="text-xs font-bold text-rose-800">
            एकूण येणे बाकी (Total Pending)
          </p>
          <p className="text-2xl font-black text-rose-700 mt-1">
            ₹{totalBakiAmount}
          </p>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white border border-slate-300 p-4 rounded-2xl flex flex-col sm:flex-row gap-3 items-center justify-between shadow-sm">
        <div className="flex flex-wrap gap-2 w-full sm:w-auto">
          <select
            value={selectedMonth}
            onChange={(e) => setSelectedMonth(e.target.value)}
            className="bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-900"
          >
            {months.map((m) => (
              <option key={m} value={m}>
                {m === "All" ? "सर्व महिने (All Months)" : m}
              </option>
            ))}
          </select>

          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-900"
          >
            <option value="All">सर्व खाते (All)</option>
            <option value="Pending">फक्त बाकी असलेले (Pending)</option>
            <option value="Paid">पूर्ण जमा झालेले (Paid)</option>
          </select>
        </div>

        <div className="relative w-full sm:w-72">
          <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
            <Search className="w-4 h-4" />
          </span>
          <input
            type="text"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="ग्राहकाचे नाव शोधा..."
            className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-4 py-2 text-xs font-bold text-slate-900"
          />
        </div>
      </div>

      {/* Quick Edit Modal */}
      {editingEntry && (
        <div className="bg-amber-50 border-2 border-amber-500 p-5 rounded-2xl shadow-lg">
          <h4 className="text-sm font-black text-slate-950 mb-3">
            हिशोब अपडेट करा: {editingEntry.customerName}
          </h4>
          <form
            onSubmit={handleSaveQuickEdit}
            className="grid grid-cols-1 sm:grid-cols-4 gap-3 items-end"
          >
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                ठरलेली रक्कम (₹)
              </label>
              <input
                type="number"
                value={editingEntry.total}
                onChange={(e) =>
                  setEditingEntry({ ...editingEntry, total: e.target.value })
                }
                className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                जमा झालेली रक्कम (₹)
              </label>
              <input
                type="number"
                value={editingEntry.jama}
                onChange={(e) =>
                  setEditingEntry({ ...editingEntry, jama: e.target.value })
                }
                className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                पेमेंट मोड
              </label>
              <select
                value={editingEntry.paymentMode}
                onChange={(e) =>
                  setEditingEntry({
                    ...editingEntry,
                    paymentMode: e.target.value,
                  })
                }
                className="w-full bg-white border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold"
              >
                <option value="Cash">Cash</option>
                <option value="Online / UPI">Online / UPI</option>
                <option value="Pending">Pending</option>
              </select>
            </div>
            <div className="flex gap-2">
              <button
                type="submit"
                className="flex-1 bg-emerald-600 text-white font-bold py-2 rounded-xl text-xs cursor-pointer"
              >
                सेव्ह करा
              </button>
              <button
                type="button"
                onClick={() => setEditingEntry(null)}
                className="bg-slate-300 text-slate-900 font-bold px-3 py-2 rounded-xl text-xs cursor-pointer"
              >
                रद्द
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Khatabook Table */}
      <div className="bg-white border border-slate-300 rounded-3xl overflow-hidden shadow-sm">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="bg-slate-900 text-white text-xs uppercase">
                <th className="py-3.5 px-4">ग्राहक & तारीख</th>
                <th className="py-3.5 px-4">कामाचा तपशील</th>
                <th className="py-3.5 px-4 text-right">ठरले (₹)</th>
                <th className="py-3.5 px-4 text-right">जमा (₹)</th>
                <th className="py-3.5 px-4 text-right">बाकी (₹)</th>
                <th className="py-3.5 px-4 text-center">कृती</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200 text-xs">
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="6" className="py-8 text-center text-slate-500">
                    या फिल्टरमध्ये कोणतीही नोंद नाही.
                  </td>
                </tr>
              ) : (
                filtered.map((b) => (
                  <tr key={b.id} className="hover:bg-slate-50">
                    <td className="py-3.5 px-4">
                      <p className="font-black text-slate-950 text-sm">
                        {b.customerName}
                      </p>
                      <p className="text-[11px] text-slate-500">
                        {b.date} • {b.customerMobile}
                      </p>
                    </td>
                    <td className="py-3.5 px-4 text-slate-700 max-w-xs">
                      {b.items}
                    </td>
                    <td className="py-3.5 px-4 text-right font-bold text-slate-900">
                      ₹{b.total}
                    </td>
                    <td className="py-3.5 px-4 text-right font-bold text-emerald-700">
                      ₹{b.jama}{" "}
                      <span className="block text-[10px] text-slate-500">
                        ({b.paymentMode})
                      </span>
                    </td>
                    <td className="py-3.5 px-4 text-right font-black text-rose-600">
                      ₹{b.baki}
                    </td>
                    <td className="py-3.5 px-4 text-center">
                      <div className="flex items-center justify-center gap-1.5">
                        <button
                          onClick={() => setEditingEntry(b)}
                          className="bg-amber-100 hover:bg-amber-200 text-amber-900 px-2.5 py-1.5 rounded-lg font-bold flex items-center gap-1 cursor-pointer"
                        >
                          <Edit3 className="w-3.5 h-3.5" /> Edit
                        </button>
                        <button
                          onClick={() => handleDeleteEntry(b.id)}
                          className="bg-rose-100 hover:bg-rose-200 text-rose-700 p-1.5 rounded-lg cursor-pointer"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
