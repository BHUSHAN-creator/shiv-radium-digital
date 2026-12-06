import React, { useState } from "react";
import { SHOP_DETAILS } from "../data/initialServices";
import {
  Plus,
  Trash2,
  Printer,
  Search,
  User,
  History,
  Edit3,
  MessageSquare,
  RotateCcw,
  CheckSquare,
  Square,
} from "lucide-react";

export default function BillGenerator({ services }) {
  const [editingBillId, setEditingBillId] = useState(null);
  const [customerName, setCustomerName] = useState("");
  const [customerMobile, setCustomerMobile] = useState("");
  const [billDate, setBillDate] = useState(
    new Date().toISOString().split("T")[0],
  );
  const [billNo, setBillNo] = useState(
    `SR-${Math.floor(1000 + Math.random() * 9000)}`,
  );

  const [paymentMode, setPaymentMode] = useState("Cash");
  const [agreedAmount, setAgreedAmount] = useState("");
  const [jamaAmount, setJamaAmount] = useState(0);

  const [rows, setRows] = useState([
    {
      id: 1,
      serviceId: services[0]?.id || "",
      qty: 1,
      length: 1,
      width: 1,
      rate: services[0]?.rate || 0,
      amount: services[0]?.rate || 0,
    },
  ]);

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedIds, setSelectedIds] = useState([]);
  const [billHistory, setBillHistory] = useState(() => {
    return JSON.parse(localStorage.getItem("shiv_radium_bills") || "[]");
  });

  const calculateRowAmount = (row, srv) => {
    if (!srv) return Number(row.rate) * Number(row.qty || 1);
    const rate = Number(row.rate) || 0;
    const qty = Number(row.qty) || 1;
    if (srv.calcType === "fixed") {
      return rate * (srv.id === "srv-1" || srv.id === "srv-2" ? 1 : qty);
    } else if (srv.calcType === "quantity") {
      return rate * qty;
    } else if (srv.calcType === "area_inch" || srv.calcType === "area_sqft") {
      return rate * (Number(row.length) || 1) * (Number(row.width) || 1) * qty;
    }
    return rate * qty;
  };

  const handleAddRow = () => {
    const defaultSrv = services[0];
    setRows([
      ...rows,
      {
        id: Date.now(),
        serviceId: defaultSrv?.id || "",
        qty: 1,
        length: 1,
        width: 1,
        rate: defaultSrv?.rate || 0,
        amount: defaultSrv?.rate || 0,
      },
    ]);
  };

  const handleDeleteRow = (id) => {
    if (rows.length === 1) return;
    setRows(rows.filter((r) => r.id !== id));
  };

  const handleRowChange = (id, field, value) => {
    setRows(
      rows.map((row) => {
        if (row.id !== id) return row;
        let updatedRow = { ...row, [field]: value };

        if (field === "serviceId") {
          const srv = services.find((s) => s.id === value);
          if (srv) updatedRow.rate = srv.rate;
        }

        const srv = services.find((s) => s.id === updatedRow.serviceId);
        updatedRow.amount = calculateRowAmount(updatedRow, srv);
        return updatedRow;
      }),
    );
  };

  const rawTotal = rows.reduce((sum, r) => sum + (Number(r.amount) || 0), 0);
  const finalPayable =
    agreedAmount !== "" && Number(agreedAmount) >= 0
      ? Number(agreedAmount)
      : rawTotal;
  const bakiAmount = finalPayable - Number(jamaAmount);

  const resetForm = () => {
    setEditingBillId(null);
    setCustomerName("");
    setCustomerMobile("");
    setBillNo(`SR-${Math.floor(1000 + Math.random() * 9000)}`);
    setAgreedAmount("");
    setJamaAmount(0);
    setRows([
      {
        id: Date.now(),
        serviceId: services[0]?.id || "",
        qty: 1,
        length: 1,
        width: 1,
        rate: services[0]?.rate || 0,
        amount: services[0]?.rate || 0,
      },
    ]);
  };

  const saveCurrentBillRecord = () => {
    const itemsDescription = rows
      .map((r) => {
        const srv = services.find((s) => s.id === r.serviceId);
        const isArea =
          srv?.calcType === "area_inch" || srv?.calcType === "area_sqft";
        return `${srv?.name} (${isArea ? `${r.length}x${r.width}` : `${r.qty} नग`} @ ₹${r.rate})`;
      })
      .join(", ");

    const billRecord = {
      id: editingBillId || billNo,
      customerName: customerName || "सामान्य ग्राहक",
      customerMobile: customerMobile || "-",
      items: itemsDescription,
      rawRows: rows,
      paymentMode,
      rawTotal,
      agreedAmount: agreedAmount !== "" ? Number(agreedAmount) : null,
      total: finalPayable,
      jama: Number(jamaAmount),
      baki: bakiAmount > 0 ? bakiAmount : 0,
      date: billDate,
      month: new Date(billDate).toLocaleString("en-US", {
        month: "long",
        year: "numeric",
      }),
    };

    let updatedHistory;
    if (editingBillId) {
      updatedHistory = billHistory.map((b) =>
        b.id === editingBillId ? billRecord : b,
      );
    } else {
      updatedHistory = [billRecord, ...billHistory];
    }

    setBillHistory(updatedHistory);
    localStorage.setItem("shiv_radium_bills", JSON.stringify(updatedHistory));
    return billRecord;
  };

  const handlePrintOnly = () => {
    saveCurrentBillRecord();
    window.print();
    if (editingBillId) setEditingBillId(null);
  };

  const handleWhatsAppAndPrint = () => {
    const savedBill = saveCurrentBillRecord();
    if (customerMobile.length === 10) {
      const discountLine =
        agreedAmount !== "" && Number(agreedAmount) !== rawTotal
          ? `मूळ बिल: ₹${rawTotal}%0Aठरलेली रक्कम: ₹${finalPayable}%0A`
          : `एकूण रक्कम: ₹${finalPayable}%0A`;

      const waText =
        `*--- शिव रेडियम & डिजीटल बिल ---*%0A` +
        `बिल नं: ${savedBill.id}%0A` +
        `ग्राहक: ${savedBill.customerName}%0A` +
        `तपशील: ${savedBill.items}%0A` +
        discountLine +
        `जमा: ₹${jamaAmount} (${paymentMode})%0A` +
        `बाकी: ₹${savedBill.baki}%0A%0A_धन्यवाद! पुन्हा भेट द्या._`;
      window.open(`https://wa.me/91${customerMobile}?text=${waText}`, "_blank");
    } else {
      alert("कृपया ग्राहकाचा १० अंकी मोबाईल नंबर प्रविष्ट करा!");
    }
    window.print();
    if (editingBillId) setEditingBillId(null);
  };

  const handleEditHistoryBill = (bill) => {
    setEditingBillId(bill.id);
    setBillNo(bill.id);
    setCustomerName(
      bill.customerName === "सामान्य ग्राहक" ? "" : bill.customerName,
    );
    setCustomerMobile(bill.customerMobile === "-" ? "" : bill.customerMobile);
    setBillDate(bill.date);
    setPaymentMode(bill.paymentMode || "Cash");
    setAgreedAmount(
      bill.agreedAmount !== null && bill.agreedAmount !== undefined
        ? bill.agreedAmount
        : "",
    );
    setJamaAmount(bill.jama || 0);
    if (bill.rawRows && bill.rawRows.length > 0) {
      setRows(bill.rawRows);
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteSingle = (id) => {
    const updated = billHistory.filter((b) => b.id !== id);
    setBillHistory(updated);
    localStorage.setItem("shiv_radium_bills", JSON.stringify(updated));
    setSelectedIds((prev) => prev.filter((item) => item !== id));
  };

  const toggleSelectOne = (id) => {
    setSelectedIds((prev) =>
      prev.includes(id) ? prev.filter((item) => item !== id) : [...prev, id],
    );
  };

  const toggleSelectAll = () => {
    if (selectedIds.length === filteredBills.length) {
      setSelectedIds([]);
    } else {
      setSelectedIds(filteredBills.map((b) => b.id));
    }
  };

  const handleDeleteSelected = () => {
    if (selectedIds.length === 0) return;
    const updated = billHistory.filter((b) => !selectedIds.includes(b.id));
    setBillHistory(updated);
    localStorage.setItem("shiv_radium_bills", JSON.stringify(updated));
    setSelectedIds([]);
  };

  const filteredBills = billHistory.filter(
    (b) =>
      b.customerName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.customerMobile.includes(searchQuery) ||
      b.id.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  return (
    <div className="max-w-4xl mx-auto px-4 py-8 space-y-8 text-slate-900">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4 no-print">
        <div>
          <span className="bg-emerald-100 text-emerald-800 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-wider border border-emerald-300">
            📜 डिजिटल बिल बुक & प्रिंट
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-slate-900 mt-2">
            {editingBillId
              ? `बिल एडिट करत आहात (${editingBillId})`
              : "कस्टमर बिल तयार करा & प्रिंट काढा"}
          </h2>
        </div>
        <button
          onClick={resetForm}
          className="bg-slate-200 hover:bg-slate-300 text-slate-900 px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> नवीन कोरे बिल
        </button>
      </div>

      <div className="bg-white border border-slate-300 p-5 rounded-2xl no-print space-y-4 shadow-sm">
        <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
          <User className="w-4 h-4 text-amber-600" /> ग्राहकाची माहिती व पेमेंट
          मोड
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              ग्राहकाचे नाव
            </label>
            <input
              type="text"
              value={customerName}
              onChange={(e) => setCustomerName(e.target.value)}
              placeholder="उदा. राहुल पाटील"
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-900"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              मोबाईल नंबर (WhatsApp)
            </label>
            <input
              type="tel"
              maxLength="10"
              value={customerMobile}
              onChange={(e) =>
                setCustomerMobile(e.target.value.replace(/\D/g, ""))
              }
              placeholder="10 अंकी नंबर"
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-900"
            />
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              पेमेंट मोड
            </label>
            <select
              value={paymentMode}
              onChange={(e) => setPaymentMode(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-900"
            >
              <option value="Cash">Cash (रोख)</option>
              <option value="Online / UPI">Online / UPI</option>
              <option value="Pending">Pending (बाकी)</option>
            </select>
          </div>
          <div>
            <label className="block text-xs font-bold text-slate-700 mb-1">
              दिनांक
            </label>
            <input
              type="date"
              value={billDate}
              onChange={(e) => setBillDate(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-900"
            />
          </div>
        </div>
      </div>

      {/* --- PRINTABLE BILL TEMPLATE (BOLD OWNER NAME & MOBILE) --- */}
      <div
        className="bg-white text-slate-950 rounded-3xl p-6 sm:p-8 shadow-xl border-2 border-slate-300 relative"
        id="printable-bill"
      >
        <div className="flex justify-between items-start border-b-2 border-slate-950 pb-4 mb-4">
          <div>
            <span className="text-xs font-bold text-slate-900">
              No.: <span className="underline font-mono">{billNo}</span>
            </span>
          </div>
          <div className="text-center">
            <p className="text-xs font-serif italic text-slate-900 font-bold">
              || श्री गणेशाय नमः ||
            </p>
            <h1 className="text-2xl sm:text-3xl font-black text-slate-950 tracking-tight mt-0.5 font-serif">
              {SHOP_DETAILS.name}
            </h1>
            <p className="text-[11px] font-bold text-slate-900 mt-0.5">
              {SHOP_DETAILS.address}
            </p>
          </div>
          <div>
            <span className="text-xs font-bold text-slate-900">
              Date: <span className="underline font-mono">{billDate}</span>
            </span>
          </div>
        </div>

        {/* BOLD OWNER NAME & MOBILE */}
        <div className="flex justify-between items-center text-sm font-black text-slate-950 border-b-2 border-slate-950 pb-2.5 mb-4 bg-amber-50/50 px-2 rounded">
          <span>प्रो.प्रा. रोशन दत्तू मालकर</span>
          <span>मो. {SHOP_DETAILS.mobile}</span>
        </div>

        <div className="text-sm font-bold text-slate-950 mb-5 flex items-center gap-2">
          <span>श्री.</span>
          <span className="border-b border-dotted border-slate-950 flex-grow px-2 font-bold text-slate-950">
            {customerName ||
              "- _____________________________________________________________________________"}
            <span className="float-right text-xs font-bold text-slate-800">
              ({paymentMode})
            </span>
          </span>
        </div>

        <div className="mb-5 overflow-x-auto">
          <table className="w-full text-left border-collapse border border-slate-950">
            <thead>
              <tr className="bg-slate-100 text-slate-950 text-xs font-black uppercase border-b border-slate-950">
                <th className="py-2 px-2 w-10 text-center border-r border-slate-950">
                  क्र.
                </th>
                <th className="py-2 px-3 border-r border-slate-950">
                  तपशील (Tapshil)
                </th>
                <th className="py-2 px-2 w-24 text-center border-r border-slate-950">
                  नग / साईझ
                </th>
                <th className="py-2 px-2 w-24 text-right border-r border-slate-950">
                  दर (Dar ₹)
                </th>
                <th className="py-2 px-3 w-28 text-right">रक्कम (₹)</th>
                <th className="py-2 px-1 w-10 text-center no-print border-l border-slate-950">
                  कृती
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-950 text-xs">
              {rows.map((row, index) => {
                const srv = services.find((s) => s.id === row.serviceId);
                const isArea =
                  srv?.calcType === "area_inch" ||
                  srv?.calcType === "area_sqft";

                return (
                  <tr key={row.id} className="border-b border-slate-950">
                    <td className="py-2.5 px-2 text-center font-bold border-r border-slate-950">
                      {index + 1}
                    </td>

                    <td className="py-2.5 px-3 border-r border-slate-950">
                      <select
                        value={row.serviceId}
                        onChange={(e) =>
                          handleRowChange(row.id, "serviceId", e.target.value)
                        }
                        className="w-full bg-slate-50 border border-slate-300 rounded-lg p-1.5 font-bold text-slate-950 text-xs focus:outline-none no-print"
                      >
                        {services.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                      <span className="hidden print:inline font-bold text-slate-950">
                        {srv?.name}
                      </span>
                    </td>

                    <td className="py-2.5 px-2 text-center border-r border-slate-950">
                      <span className="no-print">
                        {isArea ? (
                          <div className="flex items-center justify-center gap-1">
                            <input
                              type="number"
                              min="1"
                              value={row.length}
                              onChange={(e) =>
                                handleRowChange(
                                  row.id,
                                  "length",
                                  e.target.value,
                                )
                              }
                              className="w-9 border border-slate-400 rounded text-center text-xs font-bold py-1"
                            />
                            <span>×</span>
                            <input
                              type="number"
                              min="1"
                              value={row.width}
                              onChange={(e) =>
                                handleRowChange(row.id, "width", e.target.value)
                              }
                              className="w-9 border border-slate-400 rounded text-center text-xs font-bold py-1"
                            />
                          </div>
                        ) : (
                          <input
                            type="number"
                            min="1"
                            value={row.qty}
                            onChange={(e) =>
                              handleRowChange(row.id, "qty", e.target.value)
                            }
                            className="w-14 border border-slate-400 rounded text-center text-xs font-bold py-1"
                          />
                        )}
                      </span>
                      <span className="hidden print:inline font-bold">
                        {isArea ? `${row.length}x${row.width}` : row.qty}
                      </span>
                    </td>

                    <td className="py-2.5 px-2 text-right font-bold border-r border-slate-950">
                      <input
                        type="number"
                        value={row.rate}
                        onChange={(e) =>
                          handleRowChange(row.id, "rate", e.target.value)
                        }
                        className="w-20 bg-amber-50 border border-amber-400 rounded px-1.5 py-1 text-right font-black text-slate-950 text-xs no-print"
                      />
                      <span className="hidden print:inline">₹{row.rate}</span>
                    </td>

                    <td className="py-2.5 px-3 text-right font-black text-slate-950">
                      ₹{row.amount}
                    </td>

                    <td className="py-2.5 px-1 text-center no-print border-l border-slate-950">
                      <button
                        onClick={() => handleDeleteRow(row.id)}
                        className="text-rose-600 hover:text-rose-800 cursor-pointer"
                      >
                        <Trash2 className="w-4 h-4 mx-auto" />
                      </button>
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        <div className="mb-5 no-print">
          <button
            onClick={handleAddRow}
            className="bg-slate-900 text-white hover:bg-slate-800 px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4 text-amber-400" /> आणखी ओळ जोडा
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-2 items-end">
          <div className="space-y-6">
            <p className="text-sm font-black text-slate-950 italic font-serif">
              धन्यवाद !
            </p>
            <div className="pt-4">
              <p className="text-xs font-bold text-slate-950">ग्राहकाची सही</p>
            </div>
          </div>

          <div className="space-y-1.5 text-right">
            <div className="flex justify-between border border-slate-950 px-3 py-1.5 bg-slate-100 text-xs font-bold">
              <span>एकूण रक्कम (Total):</span>
              <span>₹{rawTotal}</span>
            </div>
            <div
              className={`flex justify-between items-center border border-slate-950 px-3 py-1.5 bg-amber-50 text-xs font-bold ${agreedAmount === "" ? "no-print" : ""}`}
            >
              <span>ठरलेली रक्कम (Final Rate):</span>
              <input
                type="number"
                placeholder={rawTotal}
                value={agreedAmount}
                onChange={(e) => setAgreedAmount(e.target.value)}
                className="w-24 bg-white border border-amber-500 rounded px-1.5 py-0.5 text-right font-black text-slate-950 text-xs no-print"
              />
              <span className="hidden print:inline font-black">
                ₹{finalPayable}
              </span>
            </div>
            <div className="flex justify-between items-center border border-slate-950 px-3 py-1.5 bg-white text-xs font-bold">
              <span>जमा (Jama):</span>
              <input
                type="number"
                value={jamaAmount}
                onChange={(e) => setJamaAmount(Number(e.target.value))}
                className="w-24 bg-slate-50 border border-slate-400 rounded px-1.5 py-0.5 text-right font-black text-emerald-700 text-xs no-print"
              />
              <span className="hidden print:inline font-bold">
                ₹{jamaAmount}
              </span>
            </div>
            <div className="flex justify-between border border-slate-950 px-3 py-1.5 bg-slate-200 text-xs font-black text-rose-700">
              <span>बाकी (Baki):</span>
              <span>₹{bakiAmount >= 0 ? bakiAmount : 0}</span>
            </div>
            <div className="pt-3 text-center">
              <p className="text-xs font-black text-slate-950 inline-block">
                करीत - शिव रेडियम
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Action Buttons */}
      <div className="flex flex-col sm:flex-row gap-3 no-print">
        <button
          onClick={handlePrintOnly}
          className="flex-1 bg-slate-900 hover:bg-slate-800 text-white font-black py-4 px-6 rounded-2xl shadow transition flex items-center justify-center gap-2 text-sm cursor-pointer"
        >
          <Printer className="w-4 h-4 stroke-[2.5]" /> फक्‍त प्रिंट काढा (Print
          Bill)
        </button>
        <button
          onClick={handleWhatsAppAndPrint}
          className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-4 px-6 rounded-2xl shadow-lg transition flex items-center justify-center gap-2 text-sm cursor-pointer"
        >
          <MessageSquare className="w-4 h-4 stroke-[2.5]" /> WhatsApp पाठवा &
          प्रिंट काढा
        </button>
      </div>

      {/* --- CUSTOMER BILL HISTORY & SEARCH SECTION --- */}
      <div className="bg-white border border-slate-300 rounded-3xl p-6 space-y-4 shadow-md no-print mt-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-3">
            <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
              <History className="w-5 h-5 text-amber-600" /> कस्टमर बिल हिस्ट्री
              ({billHistory.length})
            </h3>
            {filteredBills.length > 0 && (
              <button
                onClick={toggleSelectAll}
                className="text-xs font-bold text-slate-700 hover:text-slate-950 flex items-center gap-1 bg-slate-100 px-2.5 py-1 rounded-lg border border-slate-300 cursor-pointer"
              >
                {selectedIds.length === filteredBills.length ? (
                  <CheckSquare className="w-3.5 h-3.5 text-amber-600" />
                ) : (
                  <Square className="w-3.5 h-3.5" />
                )}
                Select All
              </button>
            )}
            {selectedIds.length > 0 && (
              <button
                onClick={handleDeleteSelected}
                className="text-xs font-bold text-white bg-rose-600 hover:bg-rose-700 px-3 py-1 rounded-lg flex items-center gap-1 cursor-pointer"
              >
                <Trash2 className="w-3.5 h-3.5" /> Delete ({selectedIds.length})
              </button>
            )}
          </div>

          <div className="relative w-full sm:w-72">
            <span className="absolute inset-y-0 left-0 pl-3 flex items-center text-slate-400">
              <Search className="w-4 h-4" />
            </span>
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="ग्राहकाचे नाव किंवा मोबाईल नंबरने शोधा..."
              className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-amber-600 font-bold"
            />
          </div>
        </div>

        {filteredBills.length === 0 ? (
          <p className="text-xs text-slate-500 text-center py-6">
            कोणतीही बिल हिस्ट्री सापडली नाही.
          </p>
        ) : (
          <div className="divide-y divide-slate-200 max-h-[450px] overflow-y-auto">
            {filteredBills.map((b) => {
              const isChecked = selectedIds.includes(b.id);
              return (
                <div
                  key={b.id}
                  className={`py-3.5 px-3 flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-xl transition ${isChecked ? "bg-amber-50" : "hover:bg-slate-50"}`}
                >
                  <div className="flex items-start gap-3">
                    <button
                      onClick={() => toggleSelectOne(b.id)}
                      className="mt-1 text-slate-600 hover:text-amber-600 cursor-pointer"
                    >
                      {isChecked ? (
                        <CheckSquare className="w-4 h-4 text-amber-600" />
                      ) : (
                        <Square className="w-4 h-4" />
                      )}
                    </button>
                    <div>
                      <button
                        onClick={() => handleEditHistoryBill(b)}
                        className="font-black text-slate-950 hover:text-amber-600 text-sm text-left underline decoration-amber-400 cursor-pointer"
                      >
                        {b.customerName}{" "}
                        <span className="text-xs font-semibold text-slate-600 no-underline">
                          ({b.customerMobile})
                        </span>
                      </button>
                      <p className="text-xs text-slate-700 mt-0.5">{b.items}</p>
                      <p className="text-[11px] text-slate-500 mt-0.5 font-medium">
                        बिल नं: {b.id} | दिनांक: {b.date} | मोड:{" "}
                        <span className="text-emerald-700 font-bold">
                          {b.paymentMode}
                        </span>
                      </p>
                    </div>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 pl-7 sm:pl-0">
                    <div className="text-right">
                      <p className="text-sm font-black text-slate-950">
                        ठरले: ₹{b.total}{" "}
                        <span className="text-[11px] font-semibold text-emerald-700">
                          (जमा: ₹{b.jama})
                        </span>
                      </p>
                      <p className="text-xs font-extrabold text-rose-600">
                        बाकी: ₹{b.baki}
                      </p>
                    </div>

                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleEditHistoryBill(b)}
                        className="bg-amber-100 hover:bg-amber-200 text-amber-900 p-2 rounded-xl font-bold text-xs flex items-center gap-1 cursor-pointer"
                        title="बिल एडिट करा"
                      >
                        <Edit3 className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        onClick={() => handleDeleteSingle(b.id)}
                        className="bg-rose-100 hover:bg-rose-200 text-rose-700 p-2 rounded-xl cursor-pointer"
                        title="डिलीट करा"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </div>
    </div>
  );
}
