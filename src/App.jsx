import React, { useState } from "react";
import Navbar from "./components/Navbar";
import ShopDetailsModal from "./components/ShopDetailsModal";
import RateCalculator from "./components/RateCalculator";
import BillGenerator from "./components/BillGenerator";
import KhatabookLedger from "./components/KhatabookLedger";
import RateManager from "./components/RateManager";
import CustomerAppointments from "./components/CustomerAppointments";
import BannerGallery from "./components/BannerGallery";
import AdminDashboard from "./components/AdminDashboard";
import { SHOP_DETAILS, INITIAL_SERVICES } from "./data/initialServices";
import {
  ShieldCheck,
  LogOut,
  Megaphone,
  FileText,
  BookOpen,
  Settings,
} from "lucide-react";
import { motion } from "framer-motion";

export default function App() {
  const [isOwnerLoggedIn, setIsOwnerLoggedIn] = useState(() => {
    return localStorage.getItem("shiv_owner_logged_in") === "true";
  });

  const [mobileInput, setMobileInput] = useState("");
  const [loginError, setLoginError] = useState("");

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [activeTab, setActiveTab] = useState("home");

  const [services, setServices] = useState(() => {
    const saved = localStorage.getItem("shiv_radium_services");
    return saved ? JSON.parse(saved) : INITIAL_SERVICES;
  });

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (mobileInput.trim() === SHOP_DETAILS.mobile) {
      setLoginError("");
      setIsOwnerLoggedIn(true);
      localStorage.setItem("shiv_owner_logged_in", "true");
    } else {
      setLoginError(
        "चुकीचा मोबाईल नंबर! कृपया अधिकृत ओनर नंबर (9028527212) टाका.",
      );
    }
  };

  const handleLogout = () => {
    setIsOwnerLoggedIn(false);
    localStorage.removeItem("shiv_owner_logged_in");
    setMobileInput("");
  };

  if (!isOwnerLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <motion.div
          initial={{ opacity: 0, y: 15 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-white border border-slate-300 w-full max-w-md rounded-3xl p-8 shadow-2xl text-center"
        >
          <div className="bg-slate-900 text-amber-400 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <ShieldCheck className="w-8 h-8 font-black" />
          </div>

          <h1 className="text-2xl font-black text-slate-950">
            {SHOP_DETAILS.name}
          </h1>
          <p className="text-[11px] text-amber-600 font-extrabold uppercase tracking-wider mt-1 mb-6">
            {SHOP_DETAILS.tagline}
          </p>

          <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                अधिकृत ओनर मोबाईल नंबर
              </label>
              <input
                type="tel"
                maxLength="10"
                required
                value={mobileInput}
                onChange={(e) =>
                  setMobileInput(e.target.value.replace(/\D/g, ""))
                }
                placeholder="9028527212"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-slate-950 text-sm focus:outline-none focus:border-amber-600 font-bold tracking-widest"
              />
            </div>

            {loginError && (
              <p className="text-xs text-rose-600 font-bold bg-rose-50 p-3 rounded-xl border border-rose-200">
                {loginError}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold py-3.5 px-4 rounded-xl shadow transition text-sm cursor-pointer"
            >
              सिस्टममध्ये प्रवेश करा (Login) →
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col">
      <Navbar
        onOpenDetails={() => setIsDetailsOpen(true)}
        onOpenAdmin={() => setIsDashboardOpen(true)}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        isOwnerLoggedIn={isOwnerLoggedIn}
      />

      <div className="bg-slate-800 text-slate-100 py-2 px-4 no-print">
        <div className="max-w-7xl mx-auto flex items-center justify-between text-xs">
          <span className="flex items-center gap-2 font-bold text-amber-400">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-ping" />
            ओनर मोड सक्रिय ({SHOP_DETAILS.owner})
          </span>
          <button
            onClick={handleLogout}
            className="flex items-center gap-1 bg-rose-600 hover:bg-rose-700 text-white px-3 py-1 rounded-lg transition font-bold cursor-pointer"
          >
            <LogOut className="w-3.5 h-3.5" /> लॉग आउट
          </button>
        </div>
      </div>

      <main className="flex-grow">
        {activeTab === "home" && (
          <div className="max-w-7xl mx-auto px-4 py-10 space-y-12">
            {/* Top Advertisement & Actions */}
            <div className="bg-white border border-slate-300 rounded-[2.5rem] p-8 sm:p-12 shadow-lg flex flex-col sm:flex-row items-center gap-8">
              <div className="bg-slate-900 text-amber-400 p-6 rounded-3xl shadow-lg shrink-0">
                <Megaphone className="w-12 h-12 stroke-[2.5]" />
              </div>
              <div className="space-y-3">
                <span className="bg-amber-100 text-amber-900 text-xs font-black px-3.5 py-1 rounded-full uppercase tracking-widest border border-amber-300">
                  Official Shop Portal
                </span>
                <h1 className="text-3xl sm:text-5xl font-black text-slate-950 font-serif">
                  {SHOP_DETAILS.name}
                </h1>
                <p className="text-slate-700 text-sm sm:text-base leading-relaxed max-w-3xl font-medium">
                  डिजिटल फ्लेक्स बॅनर, रेडियम वर्क, फोटोग्राफी, पोकरा 2.0 शेतकरी
                  योजना पोस्टर्स, बांधकाम कामगार नोंदणी, इलेक्शन प्रचार साहित्य,
                  आणि सर्व प्रकारच्या प्रिंटिंग सोल्युशन्सचे स्मार्ट केंद्र.
                </p>
                <div className="pt-2 flex flex-wrap gap-3">
                  <button
                    onClick={() => setActiveTab("billgenerator")}
                    className="bg-slate-900 hover:bg-slate-800 text-white font-extrabold px-5 py-3 rounded-2xl text-sm shadow flex items-center gap-2 cursor-pointer"
                  >
                    <FileText className="w-4 h-4 text-amber-400" /> डिजिटल बिल
                    बुक 📜
                  </button>
                  <button
                    onClick={() => setActiveTab("khatabook")}
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-extrabold px-5 py-3 rounded-2xl text-sm shadow flex items-center gap-2 cursor-pointer"
                  >
                    <BookOpen className="w-4 h-4" /> खाताबुक (हिशोब) 📒
                  </button>
                  <button
                    onClick={() => setActiveTab("ratemanager")}
                    className="bg-slate-200 hover:bg-slate-300 text-slate-900 font-extrabold px-5 py-3 rounded-2xl text-sm flex items-center gap-2 cursor-pointer"
                  >
                    <Settings className="w-4 h-4" /> रेट एडिट ⚙️
                  </button>
                </div>
              </div>
            </div>

            {/* Regular Services Highlights */}
            <div className="space-y-4">
              <h3 className="text-lg font-black text-slate-950 px-2">
                दुकान चालू रेग्युलर सर्व्हिसेस & रेट्स
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {services.slice(0, 6).map((srv) => (
                  <div
                    key={srv.id}
                    className="bg-white border border-slate-300 p-6 rounded-3xl shadow-sm hover:shadow-md transition"
                  >
                    <span className="text-[10px] font-extrabold text-amber-700 uppercase tracking-widest">
                      {srv.category}
                    </span>
                    <h3 className="text-lg font-black text-slate-950 mt-1 mb-3">
                      {srv.name}
                    </h3>
                    <p className="text-2xl font-black text-amber-600">
                      ₹{srv.rate}{" "}
                      <span className="text-xs font-semibold text-slate-600">
                        / {srv.unit}
                      </span>
                    </p>
                  </div>
                ))}
              </div>
            </div>

            {/* Banner & Poster Showcase Directly on Home Page */}
            <div className="pt-6 border-t border-slate-300">
              <BannerGallery isOwnerLoggedIn={isOwnerLoggedIn} />
            </div>
          </div>
        )}

        {activeTab === "calculator" && <RateCalculator services={services} />}
        {activeTab === "billgenerator" && <BillGenerator services={services} />}
        {activeTab === "khatabook" && <KhatabookLedger />}
        {activeTab === "ratemanager" && (
          <RateManager services={services} setServices={setServices} />
        )}
        {activeTab === "appointments" && <CustomerAppointments />}
        {activeTab === "gallery" && (
          <BannerGallery isOwnerLoggedIn={isOwnerLoggedIn} />
        )}
      </main>

      <ShopDetailsModal
        isOpen={isDetailsOpen}
        onClose={() => setIsDetailsOpen(false)}
      />
      <AdminDashboard
        isOpen={isDashboardOpen}
        onClose={() => setIsDashboardOpen(false)}
        services={services}
        setServices={setServices}
      />

      <footer className="bg-white border-t border-slate-300 py-6 mt-12 text-center text-xs text-slate-600 no-print">
        <p className="font-bold text-slate-900">
          © 2026 {SHOP_DETAILS.englishName} ({SHOP_DETAILS.name}). All Rights
          Reserved.
        </p>
        <p className="mt-1 text-amber-700 font-semibold">
          {SHOP_DETAILS.owner} • Pimpalgaon Hareshwar
        </p>
      </footer>
    </div>
  );
}
