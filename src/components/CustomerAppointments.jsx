import React, { useState, useEffect } from "react";
import {
  Calendar,
  UserPlus,
  Phone,
  Search,
  Trash2,
  Clock,
  CheckCircle,
} from "lucide-react";

export default function CustomerAppointments() {
  const [appointments, setAppointments] = useState(() => {
    return JSON.parse(localStorage.getItem("shiv_appointments") || "[]");
  });

  const [name, setName] = useState("");
  const [mobile, setMobile] = useState("");
  const [serviceType, setServiceType] = useState("Pre-Wedding Shoot");
  const [eventDate, setEventDate] = useState("");
  const [advance, setAdvance] = useState("");
  const [notes, setNotes] = useState("");

  const handleAddAppointment = (e) => {
    e.preventDefault();
    if (!name || !eventDate) return;

    const newAppt = {
      id: Date.now(),
      name,
      mobile: mobile || "-",
      serviceType,
      eventDate,
      advance: advance ? Number(advance) : 0,
      notes: notes || "-",
      createdAt: new Date().toLocaleDateString("mr-IN"),
    };

    const updated = [newAppt, ...appointments];
    setAppointments(updated);
    localStorage.setItem("shiv_appointments", JSON.stringify(updated));

    // Reset
    setName("");
    setMobile("");
    setAdvance("");
    setNotes("");
    alert("कस्टमरची अपॉइंटमेंट यशस्वीपणे सेव्ह झाली आहे!");
  };

  const handleDelete = (id) => {
    const updated = appointments.filter((a) => a.id !== id);
    setAppointments(updated);
    localStorage.setItem("shiv_appointments", JSON.stringify(updated));
  };

  return (
    <div className="max-w-5xl mx-auto px-4 py-8 space-y-8">
      <div className="text-center">
        <span className="bg-amber-500/10 text-amber-600 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-amber-500/20 inline-block mb-2">
          📅 कस्टमर बुकिंग & अपॉइंटमेंट हिस्ट्री
        </span>
        <h2 className="text-2xl sm:text-3xl font-black text-slate-900">
          प्री-वेडिंग, लग्न व इतर ऑर्डर्स रेकॉर्ड
        </h2>
      </div>

      {/* Add Appointment Form */}
      <div className="pro-card p-6 rounded-3xl shadow-sm space-y-4 bg-white">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <UserPlus className="w-4 h-4 text-amber-600" /> नवीन बुकिंग नोंदवा
        </h3>

        <form
          onSubmit={handleAddAppointment}
          className="grid grid-cols-1 sm:grid-cols-3 gap-4"
        >
          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              ग्राहकाचे नाव
            </label>
            <input
              type="text"
              required
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="उदा. किरण शेलार"
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-amber-600 font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              मोबाईल नंबर
            </label>
            <input
              type="tel"
              maxLength="10"
              value={mobile}
              onChange={(e) => setMobile(e.target.value)}
              placeholder="10 अंकी नंबर"
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-amber-600 font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              सर्व्हिस / इव्हेंट प्रकार
            </label>
            <select
              value={serviceType}
              onChange={(e) => setServiceType(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-amber-600 font-bold"
            >
              <option value="Pre-Wedding Shoot">Pre-Wedding Shoot</option>
              <option value="Wedding Photography">Wedding Photography</option>
              <option value="Cinematic Video">Cinematic Video</option>
              <option value="Flex Banner Order">Flex Banner Order</option>
              <option value="Radium Nameplate">Radium Nameplate</option>
              <option value="Other Digital Work">Other Digital Work</option>
            </select>
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              इव्हेंट तारीख (Event Date)
            </label>
            <input
              type="date"
              required
              value={eventDate}
              onChange={(e) => setEventDate(e.target.value)}
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-amber-600 font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              अडव्हान्स रक्कम (Advance ₹)
            </label>
            <input
              type="number"
              value={advance}
              onChange={(e) => setAdvance(e.target.value)}
              placeholder="उदा. 5000"
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-amber-600 font-bold"
            />
          </div>

          <div>
            <label className="block text-xs font-semibold text-slate-700 mb-1">
              विशेष नोंद (Notes)
            </label>
            <input
              type="text"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="उदा. अल्बम साईझ 12x36"
              className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3.5 py-2.5 text-xs text-slate-900 focus:outline-none focus:border-amber-600"
            />
          </div>

          <div className="sm:col-span-3 pt-2">
            <button
              type="submit"
              className="w-full bg-slate-900 hover:bg-slate-800 text-white font-extrabold py-3 px-4 rounded-xl shadow transition text-xs cursor-pointer"
            >
              बुकिंग सेव्ह करा (Save Appointment)
            </button>
          </div>
        </form>
      </div>

      {/* Appointments List */}
      <div className="pro-card rounded-3xl p-6 bg-white space-y-4">
        <h3 className="text-sm font-bold text-slate-900 flex items-center gap-2">
          <Clock className="w-4 h-4 text-amber-600" /> सर्व आगामी & पूर्ण
          ऑर्डर्स ({appointments.length})
        </h3>

        {appointments.length === 0 ? (
          <p className="text-xs text-slate-500 text-center py-6">
            अजून कोणतीही अपॉइंटमेंट नोंदवलेली नाही.
          </p>
        ) : (
          <div className="space-y-3">
            {appointments.map((appt) => (
              <div
                key={appt.id}
                className="bg-slate-50 border border-slate-200 p-4 rounded-2xl flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
              >
                <div>
                  <div className="flex items-center gap-2">
                    <span className="font-black text-slate-900 text-sm">
                      {appt.name}
                    </span>
                    <span className="bg-amber-100 text-amber-800 text-[10px] font-extrabold px-2 py-0.5 rounded-full">
                      {appt.serviceType}
                    </span>
                  </div>
                  <p className="text-xs text-slate-600 mt-1">
                    मोबाईल: <span className="font-semibold">{appt.mobile}</span>{" "}
                    | इव्हेंट तारीख:{" "}
                    <span className="font-bold text-emerald-600">
                      {appt.eventDate}
                    </span>
                  </p>
                  <p className="text-xs text-slate-500 mt-0.5">
                    नोंद: {appt.notes}
                  </p>
                </div>
                <div className="flex items-center gap-4 w-full sm:w-auto justify-between sm:justify-end">
                  <div className="text-right">
                    <p className="text-[10px] text-slate-500">अडव्हान्स</p>
                    <p className="text-sm font-black text-amber-600">
                      ₹{appt.advance}
                    </p>
                  </div>
                  <button
                    onClick={() => handleDelete(appt.id)}
                    className="text-rose-500 hover:text-rose-700 p-2 rounded-xl bg-rose-50 transition"
                  >
                    <Trash2 className="w-4 h-4" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
