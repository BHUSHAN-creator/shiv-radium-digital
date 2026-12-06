import React, { useState } from "react";
import { SHOP_DETAILS } from "../data/initialServices";
import {
  Calculator,
  CheckCircle2,
  Plus,
  Trash2,
  MessageSquare,
  Printer,
  RotateCcw,
} from "lucide-react";

export default function RateCalculator({ services }) {
  const [selectedCategory, setSelectedCategory] = useState("All");

  // Multiple accumulated items in calculation
  const [cartItems, setCartItems] = useState([]);

  const [customerName, setCustomerName] = useState("");
  const [customerMobile, setCustomerMobile] = useState("");

  const categories = [
    "All",
    "Photography & Video",
    "Radium & Signage",
    "Flex & Printing",
    "Online Services",
  ];

  const filteredServices =
    selectedCategory === "All"
      ? services
      : services.filter((s) => s.category === selectedCategory);

  // When clicking a service, add to cart without closing/deselecting
  const handleAddServiceToCart = (srv) => {
    const existingIndex = cartItems.findIndex(
      (item) => item.service.id === srv.id,
    );
    if (existingIndex > -1) {
      // Increase qty if already present
      const updated = [...cartItems];
      updated[existingIndex].qty += 1;
      updated[existingIndex].amount =
        updated[existingIndex].qty * updated[existingIndex].customRate;
      setCartItems(updated);
    } else {
      setCartItems([
        ...cartItems,
        {
          id: Date.now(),
          service: srv,
          qty: 1,
          length: 10,
          width: 10,
          customRate: srv.rate,
          amount: srv.rate,
        },
      ]);
    }
  };

  const handleCartItemChange = (id, field, value) => {
    setCartItems(
      cartItems.map((item) => {
        if (item.id !== id) return item;
        let updated = { ...item, [field]: value };
        const rate = Number(updated.customRate) || 0;
        const qty = Number(updated.qty) || 1;

        if (updated.service.calcType === "fixed") {
          updated.amount =
            rate *
            (updated.service.id === "srv-1" || updated.service.id === "srv-2"
              ? 1
              : qty);
        } else if (updated.service.calcType === "quantity") {
          updated.amount = rate * qty;
        } else if (
          updated.service.calcType === "area_inch" ||
          updated.service.calcType === "area_sqft"
        ) {
          updated.amount =
            rate * Number(updated.length) * Number(updated.width) * qty;
        }
        return updated;
      }),
    );
  };

  const handleRemoveCartItem = (id) => {
    setCartItems(cartItems.filter((item) => item.id !== id));
  };

  const grandTotal = cartItems.reduce(
    (sum, item) => sum + (Number(item.amount) || 0),
    0,
  );

  // Manual WhatsApp Trigger on Owner's Command
  const handleManualWhatsApp = () => {
    if (cartItems.length === 0) {
      alert("कृपया कॅल्क्युलेटरमध्ये किमान एक सर्व्हिस निवडा!");
      return;
    }
    if (customerMobile.length !== 10) {
      alert("कृपया ग्राहकाचा योग्य १० अंकी मोबाईल नंबर प्रविष्ट करा!");
      return;
    }

    const itemsDesc = cartItems
      .map((i) => `${i.service.name} (${i.qty} नग) - ₹${i.amount}`)
      .join("%0A");
    const text =
      `*--- शिव रेडियम & डिजीटल बिल ---*%0A` +
      `*ग्राहक:* ${customerName || "माननीय ग्राहक"}%0A` +
      `*तपशील:*%0A${itemsDesc}%0A%0A` +
      `*एकूण रक्कम:* ₹${grandTotal}%0A%0A` +
      `_धन्यवाद! पुन्हा भेट द्या._`;

    window.open(`https://wa.me/91${customerMobile}?text=${text}`, "_blank");
  };

  // Save to history & Khatabook
  const handleSaveToHistory = () => {
    if (cartItems.length === 0) return;
    const itemsDesc = cartItems
      .map((i) => `${i.service.name} (${i.qty} नग)`)
      .join(", ");

    const newBill = {
      id: `SR-${Math.floor(1000 + Math.random() * 9000)}`,
      customerName: customerName || "सामान्य ग्राहक",
      customerMobile: customerMobile || "-",
      items: itemsDesc,
      paymentMode: "Cash",
      total: grandTotal,
      jama: grandTotal,
      baki: 0,
      date: new Date().toISOString().split("T")[0],
      month: new Date().toLocaleString("en-US", {
        month: "long",
        year: "numeric",
      }),
    };

    const existingBills = JSON.parse(
      localStorage.getItem("shiv_radium_bills") || "[]",
    );
    localStorage.setItem(
      "shiv_radium_bills",
      JSON.stringify([newBill, ...existingBills]),
    );
    alert("बिल यशस्वीपणे खाताबुक व हिस्ट्रीमध्ये सेव्ह झाले आहे!");
    setCartItems([]);
    setCustomerName("");
    setCustomerMobile("");
  };

  return (
    <div className="max-w-6xl mx-auto px-4 py-8 space-y-8 text-slate-900">
      <div className="text-center">
        <span className="bg-amber-100 text-amber-900 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-amber-300 inline-block mb-2">
          🧮 मल्टिपल सर्व्हिस स्मार्ट कॅल्क्युलेटर
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-950">
          सर्व्हिसवर क्लिक करा, हिशोब लावा & रेट एडिट करा
        </h2>
      </div>

      {/* Categories */}
      <div className="flex flex-wrap items-center justify-center gap-2">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setSelectedCategory(cat)}
            className={`px-4 py-2 rounded-xl font-bold text-xs transition cursor-pointer ${
              selectedCategory === cat
                ? "bg-slate-900 text-amber-400 shadow"
                : "bg-white text-slate-700 border border-slate-300 hover:bg-slate-100"
            }`}
          >
            {cat === "All" ? "सर्व सर्व्हिसेस (All)" : cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        {/* Left: Clickable Services to Add to Cart */}
        <div className="lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-3">
          {filteredServices.map((service) => (
            <div
              key={service.id}
              onClick={() => handleAddServiceToCart(service)}
              className="cursor-pointer bg-white border border-slate-300 hover:border-amber-500 rounded-2xl p-4 shadow-sm hover:shadow transition flex flex-col justify-between group"
            >
              <div>
                <span className="text-[10px] font-extrabold text-amber-700 uppercase">
                  {service.category}
                </span>
                <h3 className="text-sm font-black text-slate-950 mt-1 group-hover:text-amber-700 transition">
                  {service.name}
                </h3>
              </div>
              <div className="flex items-center justify-between pt-3 border-t border-slate-200 mt-3">
                <span className="text-base font-black text-slate-900">
                  ₹{service.rate}{" "}
                  <span className="text-[11px] font-semibold text-slate-500">
                    / {service.unit}
                  </span>
                </span>
                <span className="bg-amber-500 text-slate-950 font-black text-xs px-2.5 py-1 rounded-xl shadow group-hover:bg-amber-400">
                  ➕ ॲड करा
                </span>
              </div>
            </div>
          ))}
        </div>

        {/* Right: Active Calculation Cart & Manual WhatsApp Control */}
        <div className="lg:col-span-5 bg-slate-900 text-white rounded-3xl p-6 shadow-2xl border-4 border-slate-700 space-y-5 sticky top-24">
          <div className="flex items-center justify-between border-b border-slate-700 pb-3">
            <h3 className="text-base font-black text-white flex items-center gap-2">
              <Calculator className="w-5 h-5 text-amber-400" /> चालू बिल /
              कॅल्क्युलेटर हिशोब
            </h3>
            <button
              onClick={() => setCartItems([])}
              className="text-xs text-rose-400 hover:text-rose-300 font-bold flex items-center gap-1 cursor-pointer"
            >
              <RotateCcw className="w-3.5 h-3.5" /> सर्व साफ करा
            </button>
          </div>

          <div className="space-y-3">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
              <input
                type="text"
                value={customerName}
                onChange={(e) => setCustomerName(e.target.value)}
                placeholder="ग्राहकाचे नाव"
                className="w-full bg-slate-800 border border-slate-600 rounded-xl px-3 py-2 text-white text-xs font-bold"
              />
              <input
                type="tel"
                maxLength="10"
                value={customerMobile}
                onChange={(e) =>
                  setCustomerMobile(e.target.value.replace(/\D/g, ""))
                }
                placeholder="10 अंकी मोबाईल (WhatsApp)"
                className="w-full bg-slate-800 border border-slate-600 rounded-xl px-3 py-2 text-white text-xs font-bold"
              />
            </div>
          </div>

          {cartItems.length === 0 ? (
            <div className="bg-slate-950 border border-slate-800 rounded-2xl p-6 text-center text-slate-400 text-xs">
              डाव्या बाजूकडील कोणत्याही सर्व्हिसवर क्लिक करा—ती इथे ॲड होईल व
              हिशोब होईल.
            </div>
          ) : (
            <div className="space-y-3 max-h-72 overflow-y-auto pr-1">
              {cartItems.map((item) => {
                const isArea =
                  item.service.calcType === "area_inch" ||
                  item.service.calcType === "area_sqft";
                return (
                  <div
                    key={item.id}
                    className="bg-slate-950 border border-slate-800 p-3 rounded-2xl space-y-2"
                  >
                    <div className="flex justify-between items-start">
                      <p className="font-black text-white text-xs">
                        {item.service.name}
                      </p>
                      <button
                        onClick={() => handleRemoveCartItem(item.id)}
                        className="text-rose-400 hover:text-rose-300 cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-3 gap-2 items-center text-xs">
                      <div>
                        <span className="text-[10px] text-slate-400 block">
                          दर (Rate ₹)
                        </span>
                        <input
                          type="number"
                          value={item.customRate}
                          onChange={(e) =>
                            handleCartItemChange(
                              item.id,
                              "customRate",
                              e.target.value,
                            )
                          }
                          className="w-full bg-slate-900 border border-amber-500 rounded px-1.5 py-1 text-amber-400 font-bold text-center"
                        />
                      </div>

                      {isArea ? (
                        <div>
                          <span className="text-[10px] text-slate-400 block">
                            लांबी × रुंदी
                          </span>
                          <div className="flex gap-1">
                            <input
                              type="number"
                              value={item.length}
                              onChange={(e) =>
                                handleCartItemChange(
                                  item.id,
                                  "length",
                                  e.target.value,
                                )
                              }
                              className="w-10 bg-slate-900 border border-slate-700 rounded text-center text-xs"
                            />
                            <input
                              type="number"
                              value={item.width}
                              onChange={(e) =>
                                handleCartItemChange(
                                  item.id,
                                  "width",
                                  e.target.value,
                                )
                              }
                              className="w-10 bg-slate-900 border border-slate-700 rounded text-center text-xs"
                            />
                          </div>
                        </div>
                      ) : (
                        <div>
                          <span className="text-[10px] text-slate-400 block">
                            नग (Qty)
                          </span>
                          <input
                            type="number"
                            min="1"
                            value={item.qty}
                            onChange={(e) =>
                              handleCartItemChange(
                                item.id,
                                "qty",
                                e.target.value,
                              )
                            }
                            className="w-full bg-slate-900 border border-slate-700 rounded text-center text-xs font-bold"
                          />
                        </div>
                      )}

                      <div className="text-right">
                        <span className="text-[10px] text-slate-400 block">
                          रक्कम
                        </span>
                        <span className="text-sm font-black text-amber-400">
                          ₹{item.amount}
                        </span>
                      </div>
                    </div>
                  </div>
                );
              })}
            </div>
          )}

          {/* Grand Total */}
          <div className="bg-emerald-950 border border-emerald-700 rounded-2xl p-3 flex justify-between items-center">
            <span className="text-xs font-bold text-emerald-300">
              एकूण देय रक्कम:
            </span>
            <span className="text-2xl font-black text-emerald-400">
              ₹{grandTotal}
            </span>
          </div>

          <div className="space-y-2 pt-1">
            <button
              onClick={handleSaveToHistory}
              className="w-full bg-slate-800 hover:bg-slate-700 text-white font-bold py-2.5 rounded-xl text-xs transition cursor-pointer"
            >
              खाताबुक व हिस्ट्रीमध्ये सेव्ह करा
            </button>
            <button
              onClick={handleManualWhatsApp}
              className="w-full bg-emerald-500 hover:bg-emerald-400 text-slate-950 font-black py-3 rounded-xl text-xs transition flex items-center justify-center gap-1.5 cursor-pointer shadow"
            >
              <MessageSquare className="w-4 h-4 stroke-[2.5]" /> WhatsApp वर बिल
              पाठवा (Manual Trigger)
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
