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
  Sparkles,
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

  const menuItems = [
    { id: "home", label: "होम पेज", icon: Home, color: "text-amber-400" },
    {
      id: "billgenerator",
      label: "डिजिटल बिल बुक",
      icon: FileText,
      color: "text-emerald-400",
    },
    {
      id: "khatabook",
      label: "खाताबुक (हिशोब)",
      icon: BookOpen,
      color: "text-cyan-400",
    },
    {
      id: "calculator",
      label: "स्मार्ट कॅल्क्युलेटर",
      icon: Calculator,
      color: "text-amber-400",
    },
    {
      id: "ratemanager",
      label: "रेट लिस्ट & एडिट",
      icon: Settings,
      color: "text-purple-400",
    },
    {
      id: "appointments",
      label: "बुकिंग हिस्ट्री",
      icon: Calendar,
      color: "text-blue-400",
    },
    { id: "gallery", label: "बॅनर गॅलरी", icon: Image, color: "text-pink-400" },
  ];

  return (
    <header className="bg-slate-900 text-white border-b-4 border-amber-500 sticky top-0 z-50 shadow-2xl no-print">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between">
        {/* Logo & Shop Name (Clean & Non-overlapping) */}
        <div
          className="flex items-center space-x-3 cursor-pointer"
          onClick={() => setActiveTab("home")}
        >
          <div className="bg-gradient-to-tr from-amber-500 to-yellow-300 p-2.5 rounded-2xl text-slate-950 shadow-lg font-black shrink-0">
            <Store className="w-6 h-6 stroke-[2.5]" />
          </div>
          <div>
            <h1 className="text-base sm:text-xl font-black text-white tracking-wide leading-tight">
              {SHOP_DETAILS.name}
            </h1>
            <p className="text-[10px] text-amber-400 font-extrabold uppercase tracking-widest flex items-center gap-1">
              <Sparkles className="w-2.5 h-2.5 text-amber-400" /> फोटोग्राफी
              स्टुडिओ & प्रिंटिंग
            </p>
          </div>
        </div>

        {/* Right Actions & Menu Button */}
        <div className="flex items-center gap-2">
          <button
            onClick={onOpenDetails}
            className="bg-slate-800 text-amber-300 border border-amber-500/40 px-3 py-2 rounded-xl font-bold text-xs flex items-center gap-1 hover:bg-slate-700 transition cursor-pointer shadow"
          >
            <MapPin className="w-3.5 h-3.5" />{" "}
            <span className="hidden md:inline">शॉप माहिती</span>
          </button>

          <button
            onClick={onOpenAdmin}
            className="bg-amber-500 hover:bg-amber-400 text-slate-950 px-3 py-2 rounded-xl font-extrabold text-xs flex items-center gap-1 transition cursor-pointer shadow"
          >
            <ShieldCheck className="w-4 h-4" />{" "}
            {isOwnerLoggedIn ? "डॅशबोर्ड" : "लॉगीन"}
          </button>

          {/* Clean Menu Button */}
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => setIsOpen(!isOpen)}
            className="bg-gradient-to-r from-amber-500 to-orange-500 text-slate-950 px-3.5 py-2 rounded-xl shadow-lg cursor-pointer flex items-center gap-1.5 font-black text-xs uppercase"
          >
            {isOpen ? (
              <X className="w-5 h-5 stroke-[3]" />
            ) : (
              <Menu className="w-5 h-5 stroke-[3]" />
            )}
            <span>मेन्यू</span>
          </motion.button>
        </div>
      </div>

      {/* Slide-out Menu Drawer */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            className="absolute top-full left-0 w-full bg-slate-900/98 backdrop-blur-xl border-b border-amber-500/30 shadow-2xl py-6 px-4 sm:px-8 z-50"
          >
            <div className="max-w-4xl mx-auto grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-3">
              {menuItems.map((item) => {
                const IconComponent = item.icon;
                const isActive = activeTab === item.id;
                return (
                  <motion.button
                    key={item.id}
                    whileHover={{ scale: 1.02, x: 4 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => {
                      setActiveTab(item.id);
                      setIsOpen(false);
                    }}
                    className={`p-3.5 rounded-2xl font-black text-xs sm:text-sm flex items-center gap-3 transition cursor-pointer border ${
                      isActive
                        ? "bg-amber-500 text-slate-950 border-amber-400 shadow-lg"
                        : "bg-slate-800 text-slate-200 border-slate-700 hover:bg-slate-750"
                    }`}
                  >
                    <div
                      className={`p-2 rounded-xl ${isActive ? "bg-slate-950 text-amber-400" : "bg-slate-900 " + item.color}`}
                    >
                      <IconComponent className="w-4 h-4" />
                    </div>
                    <span>{item.label}</span>
                  </motion.button>
                );
              })}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}
