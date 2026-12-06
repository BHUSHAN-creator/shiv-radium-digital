import React, { useState, useEffect } from "react";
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
  Sparkles,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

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

  // Magical Slide Show Banners for Home Page
  const slides = [
    {
      title: "डिजिटल फ्लेक्स & स्टार बॅनर प्रिंटींग",
      desc: "आकर्षक डिझाईन्स आणि हाय-क्वालिटी प्रिंटिंग योग्य दरात.",
      tag: "Popular Service",
    },
    {
      title: "पोकरा 2.0 शेतकरी योजना पोस्टर्स & अर्ज",
      desc: "शासकीय योजनांचे अर्ज आणि डिजिटल पब्लिसिटी.",
      tag: "Govt Schemes",
    },
    {
      title: "अर्जंट पासपोर्ट फोटो (फक्त ५ मिनिटांत)",
      desc: "स्टुडिओमध्ये उच्च दर्जाची फोटोग्राफी व इन्स्टंट प्रिंट.",
      tag: "Instant Work",
    },
  ];
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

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
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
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
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col selection:bg-amber-400 selection:text-slate-950">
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
            className="flex items-center gap-1 bg-rose-600 hover:bg-rose-700 text-white px-3 py-1 rounded-lg transition font-bold cursor-pointer shadow"
          >
            <LogOut className="w-3.5 h-3.5" /> लॉग आउट
          </button>
        </div>
      </div>

      <main className="flex-grow">
        {activeTab === "home" && (
          <div className="max-w-7xl mx-auto px-4 py-10 space-y-12">
            {/* Magical Slide Show Banner */}
            <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 text-white rounded-[2.5rem] p-8 sm:p-12 shadow-2xl relative overflow-hidden border-2 border-amber-500/40">
              <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />

              <div className="max-w-3xl space-y-4 relative z-10">
                <span className="bg-amber-500 text-slate-950 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest inline-flex items-center gap-1 shadow">
                  <Sparkles className="w-3.5 h-3.5" />{" "}
                  {slides[currentSlide].tag}
                </span>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-2"
                  >
                    <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-amber-300 font-serif leading-tight">
                      {slides[currentSlide].title}
                    </h1>
                    <p className="text-slate-300 text-sm sm:text-base font-medium">
                      {slides[currentSlide].desc}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="pt-4 flex flex-wrap gap-3">
                  <button
                    onClick={() => setActiveTab("billgenerator")}
                    className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-6 py-3.5 rounded-2xl text-sm shadow-lg flex items-center gap-2 cursor-pointer transition"
                  >
                    <FileText className="w-4 h-4 stroke-[2.5]" /> डिजिटल बिल बुक
                    उघडा 📜
                  </button>
                  <button
                    onClick={() => setActiveTab("khatabook")}
                    className="bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/40 font-bold px-6 py-3.5 rounded-2xl text-sm shadow flex items-center gap-2 cursor-pointer transition"
                  >
                    <BookOpen className="w-4 h-4" /> खाताबुक हिशोब 📒
                  </button>
                </div>
              </div>
            </div>

            {/* Regular Services Highlights */}
            <div className="space-y-4">
              <h3 className="text-lg font-black text-slate-950 px-2 flex items-center gap-2">
                <span>⚡</span> दुकान चालू रेग्युलर सर्व्हिसेस & रेट्स
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {services.slice(0, 6).map((srv) => (
                  <div
                    key={srv.id}
                    className="bg-white border border-slate-300 p-6 rounded-3xl shadow-sm hover:shadow-lg transition"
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

            {/* Banner & Poster Showcase */}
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
import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ShopDetailsModal from './components/ShopDetailsModal';
import RateCalculator from './components/RateCalculator';
import BillGenerator from './components/BillGenerator';
import KhatabookLedger from './components/KhatabookLedger';
import RateManager from './components/RateManager';
import CustomerAppointments from './components/CustomerAppointments';
import BannerGallery from './components/BannerGallery';
import AdminDashboard from './components/AdminDashboard';
import { SHOP_DETAILS, INITIAL_SERVICES } from './data/initialServices';
import { ShieldCheck, LogOut, Megaphone, FileText, BookOpen, Settings, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const [isOwnerLoggedIn, setIsOwnerLoggedIn] = useState(() => {
    return localStorage.getItem('shiv_owner_logged_in') === 'true';
  });

  const [mobileInput, setMobileInput] = useState("");
  const [loginError, setLoginError] = useState("");

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  const [services, setServices] = useState(() => {
    const saved = localStorage.getItem('shiv_radium_services');
    return saved ? JSON.parse(saved) : INITIAL_SERVICES;
  });

  const slides = [
    { title: "3D एक्रेलिक नेमप्लेट्स & रेडियम वर्क", desc: "घराचे नाव, गाड्यांचे रेडियम डिझाईन्स आणि ग्लो साईन बोर्ड्स.", tag: "Special Radium Work" },
    { title: "वेडिंग अल्बम, प्री-वेडिंग & एचडी फोटोग्राफी", desc: "लग्नाचे एचडी व्हिडिओ शुटिंग, ड्रोन कव्हरेज आणि सुंदर अल्बम.", tag: "Photography Studio" },
    { title: "स्टार फ्लेक्स बॅनर & प्रिंटिंग सोल्युशन्स", desc: "सर्व प्रकारच्या जाहिरातींचे बॅनर्स योग्य आणि खात्रीच्या दरात.", tag: "Flex Printing" }
  ];
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (mobileInput.trim() === SHOP_DETAILS.mobile) {
      setLoginError("");
      setIsOwnerLoggedIn(true);
      localStorage.setItem('shiv_owner_logged_in', 'true');
    } else {
      setLoginError("चुकीचा मोबाईल नंबर! कृपया अधिकृत ओनर नंबर (9028527212) टाका.");
    }
  };

  const handleLogout = () => {
    setIsOwnerLoggedIn(false);
    localStorage.removeItem('shiv_owner_logged_in');
    setMobileInput("");
  };

  if (!isOwnerLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white border border-slate-300 w-full max-w-md rounded-3xl p-8 shadow-2xl text-center">
          <div className="bg-slate-900 text-amber-400 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <ShieldCheck className="w-8 h-8 font-black" />
          </div>

          <h1 className="text-2xl font-black text-slate-950">{SHOP_DETAILS.name}</h1>
          <p className="text-[11px] text-amber-600 font-extrabold uppercase tracking-wider mt-1 mb-6">{SHOP_DETAILS.tagline}</p>

          <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">अधिकृत ओनर मोबाईल नंबर</label>
              <input type="tel" maxLength="10" required value={mobileInput} onChange={(e) => setMobileInput(e.target.value.replace(/\D/g, ''))} placeholder="9028527212" className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-slate-950 text-sm focus:outline-none focus:border-amber-600 font-bold tracking-widest" />
            </div>

            {loginError && <p className="text-xs text-rose-600 font-bold bg-rose-50 p-3 rounded-xl border border-rose-200">{loginError}</p>}

            <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold py-3.5 px-4 rounded-xl shadow transition text-sm cursor-pointer">
              सिस्टममध्ये प्रवेश करा (Login) →
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col selection:bg-amber-400 selection:text-slate-950">
      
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
          <button onClick={handleLogout} className="flex items-center gap-1 bg-rose-600 hover:bg-rose-700 text-white px-3 py-1 rounded-lg transition font-bold cursor-pointer shadow">
            <LogOut className="w-3.5 h-3.5" /> लॉग आउट
          </button>
        </div>
      </div>

      <main className="flex-grow">
        {activeTab === 'home' && (
          <div className="max-w-7xl mx-auto px-4 py-10 space-y-12">
            
            {/* Magical Slide Show Banner */}
            <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 text-white rounded-[2.5rem] p-8 sm:p-12 shadow-2xl relative overflow-hidden border-2 border-amber-500/40">
              <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="max-w-3xl space-y-4 relative z-10">
                <span className="bg-amber-500 text-slate-950 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest inline-flex items-center gap-1 shadow">
                  <Sparkles className="w-3.5 h-3.5" /> {slides[currentSlide].tag}
                </span>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-2"
                  >
                    <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-amber-300 font-serif leading-tight">
                      {slides[currentSlide].title}
                    </h1>
                    <p className="text-slate-300 text-sm sm:text-base font-medium">
                      {slides[currentSlide].desc}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="pt-4 flex flex-wrap gap-3">
                  <button onClick={() => setActiveTab('billgenerator')} className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-6 py-3.5 rounded-2xl text-sm shadow-lg flex items-center gap-2 cursor-pointer transition">
                    <FileText className="w-4 h-4 stroke-[2.5]" /> डिजिटल बिल बुक उघडा 📜
                  </button>
                  <button onClick={() => setActiveTab('khatabook')} className="bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/40 font-bold px-6 py-3.5 rounded-2xl text-sm shadow flex items-center gap-2 cursor-pointer transition">
                    <BookOpen className="w-4 h-4" /> खाताबुक हिशोब 📒
                  </button>
                </div>
              </div>
            </div>

            {/* Regular Services Highlights */}
            <div className="space-y-4">
              <h3 className="text-lg font-black text-slate-950 px-2 flex items-center gap-2">
                <span>⚡</span> दुकान चालू रेग्युलर सर्व्हिसेस & रेट्स
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {services.slice(0, 6).map((srv) => (
                  <div key={srv.id} className="bg-white border border-slate-300 p-6 rounded-3xl shadow-sm hover:shadow-lg transition">
                    <span className="text-[10px] font-extrabold text-amber-700 uppercase tracking-widest">{srv.category}</span>
                    <h3 className="text-lg font-black text-slate-950 mt-1 mb-3">{srv.name}</h3>
                    <p className="text-2xl font-black text-amber-600">₹{srv.rate} <span className="text-xs font-semibold text-slate-600">/ {srv.unit}</span></p>
                  </div>
                ))}
              </div>
            </div>

            {/* Banner & Poster Showcase */}
            <div className="pt-6 border-t border-slate-300">
              <BannerGallery isOwnerLoggedIn={isOwnerLoggedIn} />
            </div>

          </div>
        )}

        {activeTab === 'calculator' && <RateCalculator services={services} />}
        {activeTab === 'billgenerator' && <BillGenerator services={services} />}
        {activeTab === 'khatabook' && <KhatabookLedger />}
        {activeTab === 'ratemanager' && <RateManager services={services} setServices={setServices} />}
        {activeTab === 'appointments' && <CustomerAppointments />}
        {activeTab === 'gallery' && <BannerGallery isOwnerLoggedIn={isOwnerLoggedIn} />}
      </main>

      <ShopDetailsModal isOpen={isDetailsOpen} onClose={() => setIsDetailsOpen(false)} />
      <AdminDashboard isOpen={isDashboardOpen} onClose={() => setIsDashboardOpen(false)} services={services} setServices={setServices} />

      <footer className="bg-white border-t border-slate-300 py-6 mt-12 text-center text-xs text-slate-600 no-print">
        <p className="font-bold text-slate-900">© 2026 {SHOP_DETAILS.englishName} ({SHOP_DETAILS.name}). All Rights Reserved.</p>
        <p className="mt-1 text-amber-700 font-semibold">{SHOP_DETAILS.owner} • Pimpalgaon Hareshwar</p>
      </footer>

    </div>
  );
}import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ShopDetailsModal from './components/ShopDetailsModal';
import RateCalculator from './components/RateCalculator';
import BillGenerator from './components/BillGenerator';
import KhatabookLedger from './components/KhatabookLedger';
import RateManager from './components/RateManager';
import CustomerAppointments from './components/CustomerAppointments';
import BannerGallery from './components/BannerGallery';
import AdminDashboard from './components/AdminDashboard';
import { SHOP_DETAILS, INITIAL_SERVICES } from './data/initialServices';
import { ShieldCheck, LogOut, Megaphone, FileText, BookOpen, Settings, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const [isOwnerLoggedIn, setIsOwnerLoggedIn] = useState(() => {
    return localStorage.getItem('shiv_owner_logged_in') === 'true';
  });

  const [mobileInput, setMobileInput] = useState("");
  const [loginError, setLoginError] = useState("");

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  const [services, setServices] = useState(() => {
    const saved = localStorage.getItem('shiv_radium_services');
    return saved ? JSON.parse(saved) : INITIAL_SERVICES;
  });

  const slides = [
    { title: "3D एक्रेलिक नेमप्लेट्स & रेडियम वर्क", desc: "घराचे नाव, गाड्यांचे रेडियम डिझाईन्स आणि ग्लो साईन बोर्ड्स.", tag: "Special Radium Work" },
    { title: "वेडिंग अल्बम, प्री-वेडिंग & एचडी फोटोग्राफी", desc: "लग्नाचे एचडी व्हिडिओ शुटिंग, ड्रोन कव्हरेज आणि सुंदर अल्बम.", tag: "Photography Studio" },
    { title: "स्टार फ्लेक्स बॅनर & प्रिंटिंग सोल्युशन्स", desc: "सर्व प्रकारच्या जाहिरातींचे बॅनर्स योग्य आणि खात्रीच्या दरात.", tag: "Flex Printing" }
  ];
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (mobileInput.trim() === SHOP_DETAILS.mobile) {
      setLoginError("");
      setIsOwnerLoggedIn(true);
      localStorage.setItem('shiv_owner_logged_in', 'true');
    } else {
      setLoginError("चुकीचा मोबाईल नंबर! कृपया अधिकृत ओनर नंबर (9028527212) टाका.");
    }
  };

  const handleLogout = () => {
    setIsOwnerLoggedIn(false);
    localStorage.removeItem('shiv_owner_logged_in');
    setMobileInput("");
  };

  if (!isOwnerLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white border border-slate-300 w-full max-w-md rounded-3xl p-8 shadow-2xl text-center">
          <div className="bg-slate-900 text-amber-400 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <ShieldCheck className="w-8 h-8 font-black" />
          </div>

          <h1 className="text-2xl font-black text-slate-950">{SHOP_DETAILS.name}</h1>
          <p className="text-[11px] text-amber-600 font-extrabold uppercase tracking-wider mt-1 mb-6">{SHOP_DETAILS.tagline}</p>

          <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">अधिकृत ओनर मोबाईल नंबर</label>
              <input type="tel" maxLength="10" required value={mobileInput} onChange={(e) => setMobileInput(e.target.value.replace(/\D/g, ''))} placeholder="9028527212" className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-slate-950 text-sm focus:outline-none focus:border-amber-600 font-bold tracking-widest" />
            </div>

            {loginError && <p className="text-xs text-rose-600 font-bold bg-rose-50 p-3 rounded-xl border border-rose-200">{loginError}</p>}

            <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold py-3.5 px-4 rounded-xl shadow transition text-sm cursor-pointer">
              सिस्टममध्ये प्रवेश करा (Login) →
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col selection:bg-amber-400 selection:text-slate-950">
      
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
          <button onClick={handleLogout} className="flex items-center gap-1 bg-rose-600 hover:bg-rose-700 text-white px-3 py-1 rounded-lg transition font-bold cursor-pointer shadow">
            <LogOut className="w-3.5 h-3.5" /> लॉग आउट
          </button>
        </div>
      </div>

      <main className="flex-grow">
        {activeTab === 'home' && (
          <div className="max-w-7xl mx-auto px-4 py-10 space-y-12">
            
            {/* Magical Slide Show Banner */}
            <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 text-white rounded-[2.5rem] p-8 sm:p-12 shadow-2xl relative overflow-hidden border-2 border-amber-500/40">
              <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="max-w-3xl space-y-4 relative z-10">
                <span className="bg-amber-500 text-slate-950 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest inline-flex items-center gap-1 shadow">
                  <Sparkles className="w-3.5 h-3.5" /> {slides[currentSlide].tag}
                </span>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-2"
                  >
                    <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-amber-300 font-serif leading-tight">
                      {slides[currentSlide].title}
                    </h1>
                    <p className="text-slate-300 text-sm sm:text-base font-medium">
                      {slides[currentSlide].desc}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="pt-4 flex flex-wrap gap-3">
                  <button onClick={() => setActiveTab('billgenerator')} className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-6 py-3.5 rounded-2xl text-sm shadow-lg flex items-center gap-2 cursor-pointer transition">
                    <FileText className="w-4 h-4 stroke-[2.5]" /> डिजिटल बिल बुक उघडा 📜
                  </button>
                  <button onClick={() => setActiveTab('khatabook')} className="bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/40 font-bold px-6 py-3.5 rounded-2xl text-sm shadow flex items-center gap-2 cursor-pointer transition">
                    <BookOpen className="w-4 h-4" /> खाताबुक हिशोब 📒
                  </button>
                </div>
              </div>
            </div>

            {/* Regular Services Highlights */}
            <div className="space-y-4">
              <h3 className="text-lg font-black text-slate-950 px-2 flex items-center gap-2">
                <span>⚡</span> दुकान चालू रेग्युलर सर्व्हिसेस & रेट्स
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {services.slice(0, 6).map((srv) => (
                  <div key={srv.id} className="bg-white border border-slate-300 p-6 rounded-3xl shadow-sm hover:shadow-lg transition">
                    <span className="text-[10px] font-extrabold text-amber-700 uppercase tracking-widest">{srv.category}</span>
                    <h3 className="text-lg font-black text-slate-950 mt-1 mb-3">{srv.name}</h3>
                    <p className="text-2xl font-black text-amber-600">₹{srv.rate} <span className="text-xs font-semibold text-slate-600">/ {srv.unit}</span></p>
                  </div>
                ))}
              </div>
            </div>

            {/* Banner & Poster Showcase */}
            <div className="pt-6 border-t border-slate-300">
              <BannerGallery isOwnerLoggedIn={isOwnerLoggedIn} />
            </div>

          </div>
        )}

        {activeTab === 'calculator' && <RateCalculator services={services} />}
        {activeTab === 'billgenerator' && <BillGenerator services={services} />}
        {activeTab === 'khatabook' && <KhatabookLedger />}
        {activeTab === 'ratemanager' && <RateManager services={services} setServices={setServices} />}
        {activeTab === 'appointments' && <CustomerAppointments />}
        {activeTab === 'gallery' && <BannerGallery isOwnerLoggedIn={isOwnerLoggedIn} />}
      </main>

      <ShopDetailsModal isOpen={isDetailsOpen} onClose={() => setIsDetailsOpen(false)} />
      <AdminDashboard isOpen={isDashboardOpen} onClose={() => setIsDashboardOpen(false)} services={services} setServices={setServices} />

      <footer className="bg-white border-t border-slate-300 py-6 mt-12 text-center text-xs text-slate-600 no-print">
        <p className="font-bold text-slate-900">© 2026 {SHOP_DETAILS.englishName} ({SHOP_DETAILS.name}). All Rights Reserved.</p>
        <p className="mt-1 text-amber-700 font-semibold">{SHOP_DETAILS.owner} • Pimpalgaon Hareshwar</p>
      </footer>

    </div>
  );
}import React, { useState, useEffect } from 'react';
import Navbar from './components/Navbar';
import ShopDetailsModal from './components/ShopDetailsModal';
import RateCalculator from './components/RateCalculator';
import BillGenerator from './components/BillGenerator';
import KhatabookLedger from './components/KhatabookLedger';
import RateManager from './components/RateManager';
import CustomerAppointments from './components/CustomerAppointments';
import BannerGallery from './components/BannerGallery';
import AdminDashboard from './components/AdminDashboard';
import { SHOP_DETAILS, INITIAL_SERVICES } from './data/initialServices';
import { ShieldCheck, LogOut, Megaphone, FileText, BookOpen, Settings, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export default function App() {
  const [isOwnerLoggedIn, setIsOwnerLoggedIn] = useState(() => {
    return localStorage.getItem('shiv_owner_logged_in') === 'true';
  });

  const [mobileInput, setMobileInput] = useState("");
  const [loginError, setLoginError] = useState("");

  const [isDetailsOpen, setIsDetailsOpen] = useState(false);
  const [isDashboardOpen, setIsDashboardOpen] = useState(false);
  const [activeTab, setActiveTab] = useState('home');

  const [services, setServices] = useState(() => {
    const saved = localStorage.getItem('shiv_radium_services');
    return saved ? JSON.parse(saved) : INITIAL_SERVICES;
  });

  const slides = [
    { title: "3D एक्रेलिक नेमप्लेट्स & रेडियम वर्क", desc: "घराचे नाव, गाड्यांचे रेडियम डिझाईन्स आणि ग्लो साईन बोर्ड्स.", tag: "Special Radium Work" },
    { title: "वेडिंग अल्बम, प्री-वेडिंग & एचडी फोटोग्राफी", desc: "लग्नाचे एचडी व्हिडिओ शुटिंग, ड्रोन कव्हरेज आणि सुंदर अल्बम.", tag: "Photography Studio" },
    { title: "स्टार फ्लेक्स बॅनर & प्रिंटिंग सोल्युशन्स", desc: "सर्व प्रकारच्या जाहिरातींचे बॅनर्स योग्य आणि खात्रीच्या दरात.", tag: "Flex Printing" }
  ];
  const [currentSlide, setCurrentSlide] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentSlide((prev) => (prev + 1) % slides.length);
    }, 4000);
    return () => clearInterval(timer);
  }, [slides.length]);

  const handleLoginSubmit = (e) => {
    e.preventDefault();
    if (mobileInput.trim() === SHOP_DETAILS.mobile) {
      setLoginError("");
      setIsOwnerLoggedIn(true);
      localStorage.setItem('shiv_owner_logged_in', 'true');
    } else {
      setLoginError("चुकीचा मोबाईल नंबर! कृपया अधिकृत ओनर नंबर (9028527212) टाका.");
    }
  };

  const handleLogout = () => {
    setIsOwnerLoggedIn(false);
    localStorage.removeItem('shiv_owner_logged_in');
    setMobileInput("");
  };

  if (!isOwnerLoggedIn) {
    return (
      <div className="min-h-screen bg-slate-100 flex items-center justify-center p-4">
        <motion.div initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="bg-white border border-slate-300 w-full max-w-md rounded-3xl p-8 shadow-2xl text-center">
          <div className="bg-slate-900 text-amber-400 w-16 h-16 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg">
            <ShieldCheck className="w-8 h-8 font-black" />
          </div>

          <h1 className="text-2xl font-black text-slate-950">{SHOP_DETAILS.name}</h1>
          <p className="text-[11px] text-amber-600 font-extrabold uppercase tracking-wider mt-1 mb-6">{SHOP_DETAILS.tagline}</p>

          <form onSubmit={handleLoginSubmit} className="space-y-4 text-left">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">अधिकृत ओनर मोबाईल नंबर</label>
              <input type="tel" maxLength="10" required value={mobileInput} onChange={(e) => setMobileInput(e.target.value.replace(/\D/g, ''))} placeholder="9028527212" className="w-full bg-slate-50 border border-slate-300 rounded-xl px-4 py-3 text-slate-950 text-sm focus:outline-none focus:border-amber-600 font-bold tracking-widest" />
            </div>

            {loginError && <p className="text-xs text-rose-600 font-bold bg-rose-50 p-3 rounded-xl border border-rose-200">{loginError}</p>}

            <button type="submit" className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold py-3.5 px-4 rounded-xl shadow transition text-sm cursor-pointer">
              सिस्टममध्ये प्रवेश करा (Login) →
            </button>
          </form>
        </motion.div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col selection:bg-amber-400 selection:text-slate-950">
      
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
          <button onClick={handleLogout} className="flex items-center gap-1 bg-rose-600 hover:bg-rose-700 text-white px-3 py-1 rounded-lg transition font-bold cursor-pointer shadow">
            <LogOut className="w-3.5 h-3.5" /> लॉग आउट
          </button>
        </div>
      </div>

      <main className="flex-grow">
        {activeTab === 'home' && (
          <div className="max-w-7xl mx-auto px-4 py-10 space-y-12">
            
            {/* Magical Slide Show Banner */}
            <div className="bg-gradient-to-r from-slate-900 via-slate-950 to-slate-900 text-white rounded-[2.5rem] p-8 sm:p-12 shadow-2xl relative overflow-hidden border-2 border-amber-500/40">
              <div className="absolute -right-10 -bottom-10 w-60 h-60 bg-amber-500/10 rounded-full blur-3xl pointer-events-none" />
              
              <div className="max-w-3xl space-y-4 relative z-10">
                <span className="bg-amber-500 text-slate-950 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest inline-flex items-center gap-1 shadow">
                  <Sparkles className="w-3.5 h-3.5" /> {slides[currentSlide].tag}
                </span>

                <AnimatePresence mode="wait">
                  <motion.div
                    key={currentSlide}
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -15 }}
                    transition={{ duration: 0.5 }}
                    className="space-y-2"
                  >
                    <h1 className="text-2xl sm:text-4xl lg:text-5xl font-black text-amber-300 font-serif leading-tight">
                      {slides[currentSlide].title}
                    </h1>
                    <p className="text-slate-300 text-sm sm:text-base font-medium">
                      {slides[currentSlide].desc}
                    </p>
                  </motion.div>
                </AnimatePresence>

                <div className="pt-4 flex flex-wrap gap-3">
                  <button onClick={() => setActiveTab('billgenerator')} className="bg-amber-500 hover:bg-amber-400 text-slate-950 font-black px-6 py-3.5 rounded-2xl text-sm shadow-lg flex items-center gap-2 cursor-pointer transition">
                    <FileText className="w-4 h-4 stroke-[2.5]" /> डिजिटल बिल बुक उघडा 📜
                  </button>
                  <button onClick={() => setActiveTab('khatabook')} className="bg-slate-800 hover:bg-slate-700 text-amber-300 border border-amber-500/40 font-bold px-6 py-3.5 rounded-2xl text-sm shadow flex items-center gap-2 cursor-pointer transition">
                    <BookOpen className="w-4 h-4" /> खाताबुक हिशोब 📒
                  </button>
                </div>
              </div>
            </div>

            {/* Regular Services Highlights */}
            <div className="space-y-4">
              <h3 className="text-lg font-black text-slate-950 px-2 flex items-center gap-2">
                <span>⚡</span> दुकान चालू रेग्युलर सर्व्हिसेस & रेट्स
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-6">
                {services.slice(0, 6).map((srv) => (
                  <div key={srv.id} className="bg-white border border-slate-300 p-6 rounded-3xl shadow-sm hover:shadow-lg transition">
                    <span className="text-[10px] font-extrabold text-amber-700 uppercase tracking-widest">{srv.category}</span>
                    <h3 className="text-lg font-black text-slate-950 mt-1 mb-3">{srv.name}</h3>
                    <p className="text-2xl font-black text-amber-600">₹{srv.rate} <span className="text-xs font-semibold text-slate-600">/ {srv.unit}</span></p>
                  </div>
                ))}
              </div>
            </div>

            {/* Banner & Poster Showcase */}
            <div className="pt-6 border-t border-slate-300">
              <BannerGallery isOwnerLoggedIn={isOwnerLoggedIn} />
            </div>

          </div>
        )}

        {activeTab === 'calculator' && <RateCalculator services={services} />}
        {activeTab === 'billgenerator' && <BillGenerator services={services} />}
        {activeTab === 'khatabook' && <KhatabookLedger />}
        {activeTab === 'ratemanager' && <RateManager services={services} setServices={setServices} />}
        {activeTab === 'appointments' && <CustomerAppointments />}
        {activeTab === 'gallery' && <BannerGallery isOwnerLoggedIn={isOwnerLoggedIn} />}
      </main>

      <ShopDetailsModal isOpen={isDetailsOpen} onClose={() => setIsDetailsOpen(false)} />
      <AdminDashboard isOpen={isDashboardOpen} onClose={() => setIsDashboardOpen(false)} services={services} setServices={setServices} />

      <footer className="bg-white border-t border-slate-300 py-6 mt-12 text-center text-xs text-slate-600 no-print">
        <p className="font-bold text-slate-900">© 2026 {SHOP_DETAILS.englishName} ({SHOP_DETAILS.name}). All Rights Reserved.</p>
        <p className="mt-1 text-amber-700 font-semibold">{SHOP_DETAILS.owner} • Pimpalgaon Hareshwar</p>
      </footer>

    </div>
  );
}