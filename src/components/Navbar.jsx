import React, { useState } from "react";
import { SHOP_DETAILS } from "../data/initialServices";
import {
  Store,
  MapPin,
  ShieldCheck,
  Menu,
  X,
  Image,
  Calculator,
  FileText,
  Home,
  Settings,
  Calendar,
  BookOpen,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function Navbar({
  onOpenDetails,
  onOpenAdmin,
  activeTab,
  setActiveTab,
  isOwnerLoggedIn,
}) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="bg-slate-900 text-white border-b-4 border-amber-500 sticky top-0 z-40 shadow-xl no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        <div
          className="flex items-center space-x-3 cursor-pointer"
          onClick={() => setActiveTab("home")}
        >
          <div className="bg-amber-500 p-2.5 rounded-2xl text-slate-950 shadow-lg font-black">
            <Store className="w-7 h-7" />
          </div>
          <div>
            <h1 className="text-lg sm:text-2xl font-black text-white tracking-wide">
              {SHOP_DETAILS.name}
            </h1>
            <p className="text-[10px] text-amber-400 font-extrabold uppercase tracking-widest">
              {SHOP_DETAILS.tagline}
            </p>
          </div>
        </div>

        <div className="hidden xl:flex items-center gap-1.5">
          <button
            onClick={() => setActiveTab("home")}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs transition flex items-center gap-1.5 cursor-pointer ${activeTab === "home" ? "bg-amber-500 text-slate-950 shadow" : "text-slate-200 hover:bg-slate-800"}`}
          >
            <Home className="w-4 h-4" /> होम
          </button>

          <button
            onClick={() => setActiveTab("billgenerator")}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs transition flex items-center gap-1.5 cursor-pointer ${activeTab === "billgenerator" ? "bg-emerald-500 text-slate-950 shadow" : "text-slate-200 hover:bg-slate-800"}`}
          >
            <FileText className="w-4 h-4" /> डिजिटल बिल बुक
          </button>

          <button
            onClick={() => setActiveTab("khatabook")}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs transition flex items-center gap-1.5 cursor-pointer ${activeTab === "khatabook" ? "bg-amber-500 text-slate-950 shadow" : "text-slate-200 hover:bg-slate-800"}`}
          >
            <BookOpen className="w-4 h-4" /> खाताबुक (हिशोब)
          </button>

          <button
            onClick={() => setActiveTab("calculator")}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs transition flex items-center gap-1.5 cursor-pointer ${activeTab === "calculator" ? "bg-amber-500 text-slate-950 shadow" : "text-slate-200 hover:bg-slate-800"}`}
          >
            <Calculator className="w-4 h-4" /> कॅल्क्युलेटर
          </button>

          <button
            onClick={() => setActiveTab("ratemanager")}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs transition flex items-center gap-1.5 cursor-pointer ${activeTab === "ratemanager" ? "bg-amber-500 text-slate-950 shadow" : "text-slate-200 hover:bg-slate-800"}`}
          >
            <Settings className="w-4 h-4" /> रेट एडिट
          </button>

          <button
            onClick={() => setActiveTab("appointments")}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs transition flex items-center gap-1.5 cursor-pointer ${activeTab === "appointments" ? "bg-amber-500 text-slate-950 shadow" : "text-slate-200 hover:bg-slate-800"}`}
          >
            <Calendar className="w-4 h-4" /> बुकिंग
          </button>

          <button
            onClick={() => setActiveTab("gallery")}
            className={`px-3.5 py-2 rounded-xl font-bold text-xs transition flex items-center gap-1.5 cursor-pointer ${activeTab === "gallery" ? "bg-amber-500 text-slate-950 shadow" : "text-slate-200 hover:bg-slate-800"}`}
          >
            <Image className="w-4 h-4" /> गॅलरी
          </button>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenDetails}
            className="bg-slate-800 text-amber-300 border border-amber-500/40 px-3 py-2 rounded-xl font-bold text-xs flex items-center gap-1.5 hover:bg-slate-700 cursor-pointer"
          >
            <MapPin className="w-3.5 h-3.5" />{" "}
            <span className="hidden sm:inline">शॉप माहिती</span>
          </button>

          <button
            onClick={onOpenAdmin}
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-3 py-2 rounded-xl font-extrabold text-xs flex items-center gap-1.5 transition cursor-pointer"
          >
            <ShieldCheck className="w-4 h-4" />{" "}
            {isOwnerLoggedIn ? "डॅशबोर्ड" : "लॉगीन"}
          </button>

          <button
            onClick={() => setIsOpen(!isOpen)}
            className="xl:hidden bg-slate-800 text-amber-400 p-2 rounded-xl cursor-pointer"
          >
            {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: "auto" }}
            exit={{ opacity: 0, height: 0 }}
            className="xl:hidden bg-slate-900 border-t border-slate-800 px-4 py-4 grid grid-cols-2 gap-2"
          >
            <button
              onClick={() => {
                setActiveTab("home");
                setIsOpen(false);
              }}
              className="text-left px-4 py-3 rounded-xl font-bold text-xs bg-slate-800 text-white"
            >
              होम पेज
            </button>
            <button
              onClick={() => {
                setActiveTab("billgenerator");
                setIsOpen(false);
              }}
              className="text-left px-4 py-3 rounded-xl font-bold text-xs bg-emerald-600 text-white"
            >
              डिजिटल बिल बुक
            </button>
            <button
              onClick={() => {
                setActiveTab("khatabook");
                setIsOpen(false);
              }}
              className="text-left px-4 py-3 rounded-xl font-bold text-xs bg-amber-500 text-slate-950"
            >
              खाताबुक (हिशोब)
            </button>
            <button
              onClick={() => {
                setActiveTab("calculator");
                setIsOpen(false);
              }}
              className="text-left px-4 py-3 rounded-xl font-bold text-xs bg-slate-800 text-white"
            >
              स्मार्ट कॅल्क्युलेटर
            </button>
            <button
              onClick={() => {
                setActiveTab("ratemanager");
                setIsOpen(false);
              }}
              className="text-left px-4 py-3 rounded-xl font-bold text-xs bg-slate-800 text-white"
            >
              रेट लिस्ट & एडिट
            </button>
            <button
              onClick={() => {
                setActiveTab("appointments");
                setIsOpen(false);
              }}
              className="text-left px-4 py-3 rounded-xl font-bold text-xs bg-slate-800 text-white"
            >
              बुकिंग हिस्ट्री
            </button>
            <button
              onClick={() => {
                setActiveTab("gallery");
                setIsOpen(false);
              }}
              className="text-left px-4 py-3 rounded-xl font-bold text-xs bg-slate-800 text-white col-span-2"
            >
              बॅनर & पोस्टर गॅलरी
            </button>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
