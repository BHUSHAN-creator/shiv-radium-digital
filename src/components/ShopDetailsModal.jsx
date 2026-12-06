import React from "react";
import { SHOP_DETAILS } from "../data/initialServices";
import {
  X,
  Phone,
  MessageSquare,
  MapPin,
  Mail,
  User,
  Store,
} from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

export default function ShopDetailsModal({ isOpen, onClose }) {
  if (!isOpen) return null;

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
        {/* Modal Box */}
        <motion.div
          initial={{ scale: 0.9, opacity: 0, y: 20 }}
          animate={{ scale: 1, opacity: 1, y: 0 }}
          exit={{ scale: 0.9, opacity: 0, y: 20 }}
          className="bg-brandCard border border-brandGold/30 w-full max-w-lg rounded-3xl shadow-2xl overflow-hidden relative"
        >
          {/* Header Banner */}
          <div className="bg-gradient-to-r from-amber-600 via-brandGold to-amber-400 p-6 text-brandDark relative">
            <button
              onClick={onClose}
              className="absolute top-4 right-4 bg-brandDark/20 hover:bg-brandDark/40 text-brandDark p-2 rounded-full transition"
            >
              <X className="w-5 h-5 font-bold" />
            </button>
            <div className="flex items-center gap-3">
              <div className="bg-brandDark text-brandGold p-3 rounded-2xl shadow-md">
                <Store className="w-8 h-8" />
              </div>
              <div>
                <h2 className="text-xl sm:text-2xl font-black tracking-tight">
                  {SHOP_DETAILS.name}
                </h2>
                <p className="text-xs font-bold text-brandDark/80 tracking-wider uppercase">
                  {SHOP_DETAILS.tagline}
                </p>
              </div>
            </div>
          </div>

          {/* Body Content */}
          <div className="p-6 space-y-5 text-gray-200">
            {/* Owner Details */}
            <div className="flex items-center gap-3 bg-gray-900/60 p-3.5 rounded-2xl border border-gray-800">
              <div className="bg-brandGold/10 text-brandGold p-2.5 rounded-xl">
                <User className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-400">संचालक (Owner)</p>
                <p className="text-base font-bold text-white">
                  {SHOP_DETAILS.owner}
                </p>
              </div>
            </div>

            {/* Mobile & Email */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <a
                href={`tel:${SHOP_DETAILS.mobile}`}
                className="flex items-center gap-3 bg-gray-900/60 hover:bg-gray-800 p-3.5 rounded-2xl border border-gray-800 transition group"
              >
                <div className="bg-emerald-500/10 text-emerald-400 p-2.5 rounded-xl group-hover:scale-110 transition">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">मोबाईल नंबर</p>
                  <p className="text-sm font-bold text-white">
                    {SHOP_DETAILS.mobile}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${SHOP_DETAILS.email}`}
                className="flex items-center gap-3 bg-gray-900/60 hover:bg-gray-800 p-3.5 rounded-2xl border border-gray-800 transition group"
              >
                <div className="bg-blue-500/10 text-blue-400 p-2.5 rounded-xl group-hover:scale-110 transition">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs text-gray-400">ईमेल आयडी</p>
                  <p className="text-xs font-bold text-white truncate max-w-[140px]">
                    {SHOP_DETAILS.email}
                  </p>
                </div>
              </a>
            </div>

            {/* Address */}
            <div className="flex items-start gap-3 bg-gray-900/60 p-3.5 rounded-2xl border border-gray-800">
              <div className="bg-brandGold/10 text-brandGold p-2.5 rounded-xl mt-0.5">
                <MapPin className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-gray-400">पत्ता (Address)</p>
                <p className="text-sm font-medium text-white leading-relaxed">
                  {SHOP_DETAILS.address}
                </p>
              </div>
            </div>

            {/* Action Buttons (Call / WhatsApp / Map) */}
            <div className="grid grid-cols-3 gap-3 pt-2">
              <a
                href={`tel:${SHOP_DETAILS.mobile}`}
                className="flex flex-col items-center justify-center gap-1.5 bg-emerald-600 hover:bg-emerald-500 text-white p-3 rounded-2xl font-bold text-xs shadow-lg transition active:scale-95"
              >
                <Phone className="w-4 h-4" />
                कॉल करा
              </a>

              <a
                href={`https://wa.me/${SHOP_DETAILS.whatsapp}?text=Hello,%20I%20want%20to%20inquire%20about%20printing/radium%20services.`}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center gap-1.5 bg-green-600 hover:bg-green-500 text-white p-3 rounded-2xl font-bold text-xs shadow-lg transition active:scale-95"
              >
                <MessageSquare className="w-4 h-4" />
                व्हॉट्सॲप
              </a>

              <a
                href={SHOP_DETAILS.mapQuery}
                target="_blank"
                rel="noopener noreferrer"
                className="flex flex-col items-center justify-center gap-1.5 bg-blue-600 hover:bg-blue-500 text-white p-3 rounded-2xl font-bold text-xs shadow-lg transition active:scale-95"
              >
                <MapPin className="w-4 h-4" />
                मॅप लोकेशन
              </a>
            </div>
          </div>
        </motion.div>
      </div>
    </AnimatePresence>
  );
}
