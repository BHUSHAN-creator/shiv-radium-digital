import React, { useState, useRef } from "react";
import { toJpeg } from "html-to-image";
import { SHOP_DETAILS } from "../data/initialServices";
import {
  Plus,
  Trash2,
  Printer,
  Search,
  User,
  Edit3,
  MessageSquare,
  RotateCcw,
  FolderOpen,
  ChevronRight,
  ArrowLeft,
} from "lucide-react";

export default function BillGenerator({ services }) {
  const billPrintRef = useRef(null);

  const [editingBillId, setEditingBillId] = useState(null);
  const [customerName, setCustomerName] = useState("");
  const [customerMobile, setCustomerMobile] = useState("");
  const [whatsappAppType, setWhatsappAppType] = useState("personal");
  const [isSending, setIsSending] = useState(false);

  const getFormattedDate = (dateObj = new Date()) => {
    const d = String(dateObj.getDate()).padStart(2, "0");
    const m = String(dateObj.getMonth() + 1).padStart(2, "0");
    const y = dateObj.getFullYear();
    return `${d}-${m}-${y}`;
  };

  const [billDate, setBillDate] = useState(getFormattedDate());
  const [billNo, setBillNo] = useState(() => {
    const history = JSON.parse(
      localStorage.getItem("shiv_radium_bills") || "[]",
    );
    return `SR-${String(history.length + 1).padStart(3, "0")}`;
  });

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
  const [billHistory, setBillHistory] = useState(() => {
    return JSON.parse(localStorage.getItem("shiv_radium_bills") || "[]");
  });

  const [activeCustomerFolder, setActiveCustomerFolder] = useState(null);

  const calculateRowAmount = (row, srv) => {
    if (!srv) return Number(row.rate) * Number(row.qty || 1);
    const rate = Number(row.rate) || 0;
    const qty = Number(row.qty || 1);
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
    const nextNo = `SR-${String(billHistory.length + 1).padStart(3, "0")}`;
    setBillNo(nextNo);
    setBillDate(getFormattedDate());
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
    const trimmedName = customerName.trim() || "सामान्य ग्राहक";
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
      customerName: trimmedName,
      customerMobile: customerMobile || "-",
      items: itemsDescription,
      rawRows: rows,
      paymentMode,
      whatsappAppType,
      rawTotal,
      agreedAmount: agreedAmount !== "" ? Number(agreedAmount) : null,
      total: finalPayable,
      jama: Number(jamaAmount),
      baki: bakiAmount > 0 ? bakiAmount : 0,
      date: billDate,
      timestamp: Date.now(),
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

  // Generate Bill JPEG Image + Shop Details Text & Send to Customer WhatsApp
  const handleSendPhotoAndTextWhatsApp = async () => {
    if (customerMobile.length !== 10) {
      alert("कृपया ग्राहकाचा १० अंकी मोबाईल नंबर टाका!");
      return;
    }

    const savedBill = saveCurrentBillRecord();
    setIsSending(true);

    const discountLine =
      agreedAmount !== "" && Number(agreedAmount) !== rawTotal
        ? `मूळ बिल: ₹${rawTotal}\nठरलेली रक्कम: ₹${finalPayable}\n`
        : `एकूण रक्कम: ₹${finalPayable}\n`;

    const plainTextMessage =
      `*--- ${SHOP_DETAILS.name} ---*\n` +
      `(${SHOP_DETAILS.tagline})\n` +
      `👤 ${SHOP_DETAILS.owner}\n` +
      `📍 पत्ता: ${SHOP_DETAILS.address}\n` +
      `📞 संपर्क: ${SHOP_DETAILS.mobile}\n` +
      `--------------------------------\n` +
      `🧾 बिल नं: ${savedBill.id} | दिनांक: ${savedBill.date}\n` +
      `ग्राहक: ${savedBill.customerName}\n` +
      `तपशील: ${savedBill.items}\n` +
      discountLine +
      `जमा: ₹${jamaAmount} (${paymentMode})\n` +
      `बाकी: ₹${savedBill.baki}\n\n` +
      `धन्यवाद! पुन्हा भेट द्या.`;

    try {
      const node = billPrintRef.current;
      // Hide edit/delete controls temporarily while capturing clean bill photo
      const noPrintEls = node.querySelectorAll(".no-print");
      noPrintEls.forEach((el) => (el.style.display = "none"));

      const dataUrl = await toJpeg(node, {
        quality: 0.95,
        backgroundColor: "#ffffff",
        pixelRatio: 2,
      });

      // Restore controls
      noPrintEls.forEach((el) => (el.style.display = ""));

      const blob = await (await fetch(dataUrl)).blob();
      const fileName = `${savedBill.id}_${savedBill.customerName.replace(/\s+/g, "_")}.jpg`;
      const file = new File([blob], fileName, { type: "image/jpeg" });

      // Mobile Native Share (Sends BOTH JPEG Bill Photo + Shop Text together to WhatsApp / WA Business)
      if (navigator.canShare && navigator.canShare({ files: [file] })) {
        await navigator.share({
          files: [file],
          title: `${SHOP_DETAILS.name} - बिल ${savedBill.id}`,
          text: plainTextMessage,
        });
      } else {
        // Desktop / PC Fallback: Download JPEG + Copy to Clipboard + Open Customer WhatsApp Chat with Shop Details
        const link = document.createElement("a");
        link.download = fileName;
        link.href = dataUrl;
        link.click();

        const encodedText = encodeURIComponent(plainTextMessage);
        const phoneParam = `91${customerMobile}`;
        const waUrl =
          whatsappAppType === "business"
            ? `https://wa.me/${phoneParam}?text=${encodedText}`
            : `https://api.whatsapp.com/send?phone=${phoneParam}&text=${encodedText}`;

        window.open(waUrl, "_blank");
      }
    } catch (err) {
      console.error("Bill image share error:", err);
      const encodedText = encodeURIComponent(plainTextMessage);
      window.open(
        `https://wa.me/91${customerMobile}?text=${encodedText}`,
        "_blank",
      );
    } finally {
      setIsSending(false);
      if (editingBillId) setEditingBillId(null);
    }
  };

  const handleEditHistoryBill = (bill) => {
    setEditingBillId(bill.id);
    setBillNo(bill.id);
    setCustomerName(
      bill.customerName === "सामान्य ग्राहक" ? "" : bill.customerName,
    );
    setCustomerMobile(bill.customerMobile === "-" ? "" : bill.customerMobile);
    setBillDate(bill.date || getFormattedDate());
    setPaymentMode(bill.paymentMode || "Cash");
    setWhatsappAppType(bill.whatsappAppType || "personal");
    setAgreedAmount(
      bill.agreedAmount !== null && bill.agreedAmount !== undefined
        ? bill.agreedAmount
        : "",
    );
    setJamaAmount(bill.jama || 0);
    if (bill.rawRows && bill.rawRows.length > 0) {
      setRows(bill.rawRows);
    }
    setActiveCustomerFolder(null);
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  const handleDeleteSingle = (id) => {
    const updated = billHistory.filter((b) => b.id !== id);
    setBillHistory(updated);
    localStorage.setItem("shiv_radium_bills", JSON.stringify(updated));
  };

  const customerGroups = billHistory.reduce((acc, bill) => {
    const name = bill.customerName || "सामान्य ग्राहक";
    if (!acc[name]) {
      acc[name] = {
        name,
        mobile: bill.customerMobile,
        bills: [],
        totalAmount: 0,
        totalBaki: 0,
      };
    }
    acc[name].bills.push(bill);
    acc[name].totalAmount += Number(bill.total || 0);
    acc[name].totalBaki += Number(bill.baki || 0);
    return acc;
  }, {});

  const groupList = Object.values(customerGroups).filter(
    (g) =>
      g.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
      g.mobile.includes(searchQuery),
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
              ? `जुने बिल एडिट करत आहात (${editingBillId})`
              : "कस्टमर बिल तयार करा & प्रिंट काढा"}
          </h2>
        </div>
        <button
          onClick={resetForm}
          className="bg-slate-200 hover:bg-slate-300 text-slate-900 px-4 py-2.5 rounded-xl text-xs font-bold flex items-center gap-1.5 cursor-pointer"
        >
          <RotateCcw className="w-4 h-4" /> नवीन कोरे बिल / राहिलेल बिल ॲड करा
        </button>
      </div>

      <div className="bg-white border border-slate-300 p-5 rounded-2xl no-print space-y-4 shadow-sm">
        <h3 className="text-sm font-black text-slate-900 flex items-center gap-2">
          <User className="w-4 h-4 text-amber-600" /> ग्राहकाची माहिती, पेमेंट
          मोड व WhatsApp मोड
        </h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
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
              पेमेंट मोड (Payment Mode)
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
              WhatsApp ॲप निवडा
            </label>
            <select
              value={whatsappAppType}
              onChange={(e) => setWhatsappAppType(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2.5 text-xs font-bold text-slate-900"
            >
              <option value="personal">Personal WhatsApp (साधे)</option>
              <option value="business">WhatsApp Business</option>
            </select>
          </div>
        </div>
      </div>

      {/* --- PRINTABLE & JPEG CAPTURE BILL TEMPLATE --- */}
      <div
        ref={billPrintRef}
        className="bg-white text-slate-950 rounded-xl p-6 sm:p-10 shadow-2xl border-4 border-black relative font-sans"
        id="printable-bill"
      >
        <div className="border-b-2 border-black pb-5 mb-6 pt-2">
          <div className="text-center space-y-2 mb-4">
            <p className="text-xs font-serif italic text-black font-bold pb-1">
              || श्री गणेशाय नमः ||
            </p>
            <h1 className="text-3xl sm:text-4xl font-black text-black tracking-tight font-serif pt-1">
              {SHOP_DETAILS.name}
            </h1>
            <p className="text-xs font-bold text-black pt-1.5">
              {SHOP_DETAILS.address}
            </p>
          </div>

          <div className="flex justify-between items-center px-1">
            <span className="text-xs font-black text-black">
              No.: <span className="underline font-mono text-sm">{billNo}</span>
            </span>
            <span className="text-xs font-black text-black">
              Date:{" "}
              <span className="underline font-mono text-sm">{billDate}</span>
            </span>
          </div>
        </div>

        <div className="flex justify-between items-center text-sm font-black text-black border-2 border-black py-3 px-4 mb-6 bg-slate-100 rounded">
          <span>{SHOP_DETAILS.owner}</span>
          <span>मो. {SHOP_DETAILS.mobile}</span>
        </div>

        <div className="text-sm font-bold text-black mb-7 flex items-center justify-between gap-2">
          <div className="flex items-center gap-2 flex-grow">
            <span>श्री.</span>
            <span className="border-b-2 border-dotted border-black flex-grow px-2 font-bold text-black">
              {customerName ||
                "____________________________________________________"}
            </span>
          </div>
          <div className="flex items-center gap-2">
            <span className="text-xs font-black bg-slate-100 border border-black px-2.5 py-1 rounded">
              Mode: {paymentMode}
            </span>
          </div>
        </div>

        <div className="mb-7 overflow-x-auto">
          <table className="w-full text-left border-collapse border-2 border-black">
            <thead>
              <tr className="bg-slate-200 text-black text-xs font-black uppercase border-b-2 border-black">
                <th className="py-3 px-2 w-10 text-center border-r-2 border-black">
                  क्र.
                </th>
                <th className="py-3 px-3 border-r-2 border-black">
                  तपशील (Tapshil)
                </th>
                <th className="py-3 px-2 w-24 text-center border-r-2 border-black">
                  नग / साईझ
                </th>
                <th className="py-3 px-2 w-24 text-right border-r-2 border-black">
                  दर (Dar ₹)
                </th>
                <th className="py-3 px-3 w-28 text-right">रक्कम (₹)</th>
                <th className="py-3 px-1 w-10 text-center no-print border-l-2 border-black">
                  कृती
                </th>
              </tr>
            </thead>
            <tbody className="divide-y-2 divide-black text-xs">
              {rows.map((row, index) => {
                const srv = services.find((s) => s.id === row.serviceId);
                const isArea =
                  srv?.calcType === "area_inch" ||
                  srv?.calcType === "area_sqft";

                return (
                  <tr key={row.id} className="border-b border-black">
                    <td className="py-3.5 px-2 text-center font-bold border-r-2 border-black">
                      {index + 1}
                    </td>

                    <td className="py-3.5 px-3 border-r-2 border-black font-semibold text-black">
                      <select
                        value={row.serviceId}
                        onChange={(e) =>
                          handleRowChange(row.id, "serviceId", e.target.value)
                        }
                        className="w-full bg-white border border-black rounded-lg p-1.5 font-bold text-black text-xs focus:outline-none no-print"
                      >
                        {services.map((s) => (
                          <option key={s.id} value={s.id}>
                            {s.name}
                          </option>
                        ))}
                      </select>
                      <span className="hidden print:inline font-bold text-black">
                        {srv?.name}
                      </span>
                    </td>

                    <td className="py-3.5 px-2 text-center border-r-2 border-black">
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
                              className="w-9 border border-black rounded text-center text-xs font-bold py-1 bg-white"
                            />
                            <span>×</span>
                            <input
                              type="number"
                              min="1"
                              value={row.width}
                              onChange={(e) =>
                                handleRowChange(row.id, "width", e.target.value)
                              }
                              className="w-9 border border-black rounded text-center text-xs font-bold py-1 bg-white"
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
                            className="w-14 border border-black rounded text-center text-xs font-bold py-1 bg-white"
                          />
                        )}
                      </span>
                      <span className="hidden print:inline font-bold">
                        {isArea ? `${row.length}x${row.width}` : row.qty}
                      </span>
                    </td>

                    <td className="py-3.5 px-2 text-right font-bold border-r-2 border-black">
                      <input
                        type="number"
                        value={row.rate}
                        onChange={(e) =>
                          handleRowChange(row.id, "rate", e.target.value)
                        }
                        className="w-20 bg-white border border-black rounded px-1.5 py-1 text-right font-black text-black text-xs no-print"
                      />
                      <span className="hidden print:inline">₹{row.rate}</span>
                    </td>

                    <td className="py-3.5 px-3 text-right font-black text-black">
                      ₹{row.amount}
                    </td>

                    <td className="py-3.5 px-1 text-center no-print border-l-2 border-black">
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

        <div className="mb-6 no-print">
          <button
            onClick={handleAddRow}
            className="bg-slate-900 text-white hover:bg-slate-800 px-4 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 cursor-pointer"
          >
            <Plus className="w-4 h-4 text-amber-400" /> आणखी ओळ जोडा
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6 pt-4 items-end">
          <div className="space-y-6">
            <p className="text-sm font-black text-black italic font-serif">
              धन्यवाद !
            </p>
            <div className="pt-4">
              <p className="text-xs font-bold text-black border-t border-black inline-block px-4 pt-1">
                ग्राहकाची सही
              </p>
            </div>
          </div>

          <div className="space-y-2 text-right">
            <div className="flex justify-between border-2 border-black px-3 py-2 bg-slate-100 text-xs font-bold">
              <span>एकूण रक्कम (Total):</span>
              <span>₹{rawTotal}</span>
            </div>
            <div
              className={`flex justify-between items-center border-2 border-black px-3 py-2 bg-slate-50 text-xs font-bold ${agreedAmount === "" ? "no-print" : ""}`}
            >
              <span>ठरलेली रक्कम (Final Rate):</span>
              <input
                type="number"
                placeholder={rawTotal}
                value={agreedAmount}
                onChange={(e) => setAgreedAmount(e.target.value)}
                className="w-24 bg-white border border-black rounded px-1.5 py-1 text-right font-black text-black text-xs no-print"
              />
              <span className="hidden print:inline font-black">
                ₹{finalPayable}
              </span>
            </div>
            <div className="flex justify-between items-center border-2 border-black px-3 py-2 bg-white text-xs font-bold">
              <span>जमा (Jama):</span>
              <input
                type="number"
                value={jamaAmount}
                onChange={(e) => setJamaAmount(Number(e.target.value))}
                className="w-24 bg-white border border-black rounded px-1.5 py-1 text-right font-black text-black text-xs no-print"
              />
              <span className="hidden print:inline font-bold">
                ₹{jamaAmount}
              </span>
            </div>
            <div className="flex justify-between border-2 border-black px-3 py-2 bg-slate-200 text-xs font-black text-black">
              <span>बाकी (Baki):</span>
              <span>₹{bakiAmount >= 0 ? bakiAmount : 0}</span>
            </div>
            <div className="pt-4 text-center">
              <p className="text-xs font-black text-black border-t border-black inline-block px-4 pt-1">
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
          <Printer className="w-4 h-4 stroke-[2.5]" /> फक्त प्रिंट काढा (Print
          Bill)
        </button>
        <button
          onClick={handleSendPhotoAndTextWhatsApp}
          disabled={isSending}
          className="flex-1 bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-4 px-6 rounded-2xl shadow-lg transition flex items-center justify-center gap-2 text-sm cursor-pointer"
        >
          <MessageSquare className="w-4 h-4 stroke-[2.5]" />
          {isSending
            ? "बिलाचा फोटो तयार होत आहे..."
            : `बिलाचा फोटो + माहिती WhatsApp पाठवा (${whatsappAppType === "business" ? "WA Business" : "Personal WA"})`}
        </button>
      </div>

      {/* --- CUSTOMER FOLDERS SECTION --- */}
      <div className="bg-white border border-slate-300 rounded-3xl p-6 space-y-4 shadow-md no-print mt-10">
        <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 border-b border-slate-200 pb-4">
          <div className="flex items-center gap-3">
            <h3 className="text-base font-black text-slate-900 flex items-center gap-2">
              <FolderOpen className="w-5 h-5 text-amber-600" /> ग्राहकांच्या
              फाईल्स / ग्रुप्स ({Object.keys(customerGroups).length})
            </h3>
            {activeCustomerFolder && (
              <button
                onClick={() => setActiveCustomerFolder(null)}
                className="text-xs font-bold text-amber-800 bg-amber-100 hover:bg-amber-200 px-3 py-1 rounded-lg flex items-center gap-1 cursor-pointer"
              >
                <ArrowLeft className="w-3.5 h-3.5" /> सर्व ग्राहकांच्या
                फाईल्सकडे जा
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
              placeholder="ग्राहक किंवा मोबाईल नंबर शोधा..."
              className="w-full bg-slate-50 border border-slate-300 rounded-xl pl-9 pr-4 py-2 text-xs text-slate-900 focus:outline-none focus:border-amber-600 font-bold"
            />
          </div>
        </div>

        {activeCustomerFolder ? (
          <div className="space-y-4">
            <div className="bg-amber-50 border border-amber-300 p-4 rounded-2xl flex items-center justify-between">
              <div>
                <h4 className="font-black text-slate-950 text-base">
                  📁 ग्राहक फाईल: {activeCustomerFolder}
                </h4>
                <p className="text-xs text-slate-700 font-medium">
                  मोबाईल: {customerGroups[activeCustomerFolder]?.mobile || "-"}
                </p>
              </div>
              <div className="text-right">
                <p className="text-xs font-bold text-slate-700">
                  एकूण काम:{" "}
                  <span className="font-black text-slate-950">
                    ₹{customerGroups[activeCustomerFolder]?.totalAmount}
                  </span>
                </p>
                <p className="text-xs font-bold text-rose-600">
                  एकूण बाकी: ₹{customerGroups[activeCustomerFolder]?.totalBaki}
                </p>
              </div>
            </div>

            <div className="divide-y divide-slate-200 max-h-[400px] overflow-y-auto">
              {customerGroups[activeCustomerFolder]?.bills.map((b) => (
                <div
                  key={b.id}
                  className="py-3 px-3 flex items-center justify-between gap-3 hover:bg-slate-50 rounded-xl transition"
                >
                  <div>
                    <p className="font-black text-slate-900 text-sm">
                      बिल नं: {b.id}{" "}
                      <span className="text-xs text-slate-500 font-semibold">
                        ({b.date})
                      </span>
                    </p>
                    <p className="text-xs text-slate-700">{b.items}</p>
                    <p className="text-[11px] text-emerald-700 font-bold mt-0.5">
                      मोड: {b.paymentMode} | Via:{" "}
                      {b.whatsappAppType === "business"
                        ? "WA Business"
                        : "Personal"}
                    </p>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-sm font-black text-slate-950">
                        ₹{b.total}
                      </p>
                      <p className="text-xs font-extrabold text-rose-600">
                        बाकी: ₹{b.baki}
                      </p>
                    </div>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={() => handleEditHistoryBill(b)}
                        className="bg-amber-100 hover:bg-amber-200 text-amber-900 p-2 rounded-xl font-bold text-xs flex items-center gap-1 cursor-pointer"
                        title="एडिट करा"
                      >
                        <Edit3 className="w-3.5 h-3.5" /> Edit
                      </button>
                      <button
                        onClick={() => handleDeleteSingle(b.id)}
                        className="bg-rose-100 hover:bg-rose-200 text-rose-700 p-2 rounded-xl cursor-pointer"
                        title="डिलिट करा"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        ) : groupList.length === 0 ? (
          <p className="text-xs text-slate-500 text-center py-6">
            कोणतीही कस्टमर फाईल सापडली नाही.
          </p>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4 max-h-[450px] overflow-y-auto p-1">
            {groupList.map((group) => (
              <div
                key={group.name}
                onClick={() => setActiveCustomerFolder(group.name)}
                className="bg-white border-2 border-slate-200 hover:border-amber-500 p-4 rounded-2xl shadow-sm hover:shadow-md transition cursor-pointer flex flex-col justify-between space-y-3 group"
              >
                <div className="flex items-start justify-between">
                  <div>
                    <span className="text-[10px] font-black bg-slate-100 text-slate-800 px-2.5 py-0.5 rounded-full uppercase">
                      {group.bills.length} बिले
                    </span>
                    <h4 className="font-black text-slate-950 text-base mt-1.5 group-hover:text-amber-600 transition">
                      {group.name}
                    </h4>
                    <p className="text-xs text-slate-500 font-medium">
                      मोबाईल: {group.mobile}
                    </p>
                  </div>
                  <div className="bg-amber-100 text-amber-800 p-2 rounded-xl group-hover:bg-amber-500 group-hover:text-slate-950 transition">
                    <ChevronRight className="w-4 h-4" />
                  </div>
                </div>

                <div className="flex items-center justify-between pt-3 border-t border-slate-100 text-xs">
                  <div>
                    <span className="text-slate-500">एकूण:</span>{" "}
                    <span className="font-black text-slate-900">
                      ₹{group.totalAmount}
                    </span>
                  </div>
                  <div>
                    <span className="text-slate-500">बाकी:</span>{" "}
                    <span className="font-black text-rose-600">
                      ₹{group.totalBaki}
                    </span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
