import React, { useState } from "react";
import { SHOP_DETAILS } from "../data/initialServices";
import { ShieldCheck, Phone, X, Lock } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function OwnerAuthModal({ isOpen, onClose, onLoginSuccess }) {
  const [mobileInput, setMobileInput] = useState("");
  const [error, setError] = useState("");

  if (!isOpen) return null;

  const handleLogin = (e) => {
    e.preventDefault();
    // Shop owner registered mobile number verification
    if (mobileInput.trim() === SHOP_DETAILS.mobile) {
      setError("");
      onLoginSuccess();
      onClose();
    } else {
      setError("चुकीचा मोबाईल नंबर! कृपया अधिकृत ओनर नंबर (9028527212) टाका.");
    }
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        <motion.div
          initial={{ scale: 0.9, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.9, opacity: 0 }}
          className="bg-brandCard border border-brandGold/40 w-full max-w-md rounded-3xl p-6 shadow-2xl relative"
        >
          <button
            onClick={onClose}
            className="absolute top-4 right-4 bg-gray-800 text-gray-300 hover:text-white p-2 rounded-full transition"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="text-center mb-6">
            <div className="bg-brandGold/20 text-brandGold w-12 h-12 rounded-2xl flex items-center justify-center mx-auto mb-3 border border-brandGold/30">
              <ShieldCheck className="w-7 h-7" />
            </div>
            <h3 className="text-xl font-black text-white">ओनर (मालक) लॉगीन</h3>
            <p className="text-xs text-gray-400 mt-1">
              शॉप मॅनेजर व बिल हिस्ट्री पाहण्यासाठी मोबाईल नंबर टाка
            </p>
          </div>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-xs font-medium text-gray-300 mb-1.5">
                ओनर मोबाईल नंबर
              </label>
              <div className="relative">
                <span className="absolute inset-y-0 left-0 pl-3.5 flex items-center text-gray-400">
                  <Phone className="w-4 h-4 text-brandGold" />
                </span>
                <input
                  type="text"
                  maxLength="10"
                  value={mobileInput}
                  onChange={(e) => setMobileInput(e.target.value)}
                  placeholder="उदा. 9028527212"
                  className="w-full bg-gray-900 border border-gray-700 rounded-xl pl-10 pr-4 py-3 text-white text-sm focus:outline-none focus:border-brandGold transition tracking-wider font-bold"
                />
              </div>
            </div>

            {error && (
              <p className="text-xs text-red-400 font-medium bg-red-950/40 p-2.5 rounded-xl border border-red-900/50">
                {error}
              </p>
            )}

            <button
              type="submit"
              className="w-full bg-gradient-to-r from-brandGold to-amber-500 hover:opacity-95 text-brandDark font-extrabold py-3.5 px-4 rounded-xl shadow-lg shadow-brandGold/20 transition active:scale-95 text-sm"
            >
              लॉगीन करा (Login)
            </button>
          </form>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
