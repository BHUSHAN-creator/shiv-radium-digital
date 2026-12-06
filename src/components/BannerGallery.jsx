import React, { useState } from "react";
import { Shield, Share2, Plus, Trash2, Image as ImageIcon } from "lucide-react";
import { SHOP_DETAILS } from "../data/initialServices";

export default function BannerGallery({ isOwnerLoggedIn }) {
  const [banners, setBanners] = useState(() => {
    const saved = localStorage.getItem("shiv_custom_banners");
    return saved
      ? JSON.parse(saved)
      : [
          {
            id: 1,
            title: "3D एक्रेलिक घरचे नाव (Acrylic Nameplate)",
            category: "Radium & Signage",
            badge: "Trending",
            desc: "घराच्या मुख्य दरवाजासाठी आकर्षक आणि प्रीमियम 3D एक्रेलिक नेमप्लेट.",
            image:
              "https://images.unsplash.com/photo-1541888946425-d0fbb19666e6?w=600&auto=format&fit=crop&q=80",
          },
          {
            id: 2,
            title: "वेडिंग अल्बम & प्री-वेडिंग शूट",
            category: "Photography Studio",
            badge: "HD Quality",
            desc: "लग्नसमारंभ, वाढदिवस आणि प्री-वेडिंगसाठी सिनेमॅटिक व्हिडिओ व एचडी अल्बम.",
            image:
              "https://images.unsplash.com/photo-1519741497674-611481863552?w=600&auto=format&fit=crop&q=80",
          },
          {
            id: 3,
            title: "गाड्यांचे रेडियम डिझाईन व रिंगपट्टी",
            category: "Vehicle Radium",
            badge: "Popular",
            desc: "ट्रॅक्टर, चारचाकी व दुचाकी गाड्यांवर आकर्षक रेडियम पट्टे व डिझाईन्स.",
            image:
              "https://images.unsplash.com/photo-1552519507-da3b142c6e3d?w=600&auto=format&fit=crop&q=80",
          },
          {
            id: 4,
            title: "स्टार फ्लेक्स डिजिटल बॅनर प्रिंटिंग",
            category: "Flex & Signage",
            badge: "HD Print",
            desc: "राजकीय, सामाजिक आणि दुकानाच्या जाहिरातीसाठी हाय-क्वालिटी स्टार फ्लेक्स बॅनर.",
            image:
              "https://images.unsplash.com/photo-1563986768609-322da13575f3?w=600&auto=format&fit=crop&q=80",
          },
        ];
  });

  const [showAddModal, setShowAddModal] = useState(false);
  const [newTitle, setNewTitle] = useState("");
  const [newCategory, setNewCategory] = useState("Radium & Signage");
  const [newDesc, setNewDesc] = useState("");
  const [newBadge, setNewBadge] = useState("Custom");
  const [newImage, setNewImage] = useState("");

  const handleAddBanner = (e) => {
    e.preventDefault();
    if (!newTitle) return;

    const newItem = {
      id: Date.now(),
      title: newTitle,
      category: newCategory,
      badge: newBadge,
      desc: newDesc || "कस्टम दुकान डिझाईन व वर्क.",
      image:
        newImage ||
        "https://images.unsplash.com/photo-1618005182384-a83a8bd57fbe?w=600&auto=format&fit=crop&q=80",
    };

    const updated = [newItem, ...banners];
    setBanners(updated);
    localStorage.setItem("shiv_custom_banners", JSON.stringify(updated));

    setNewTitle("");
    setNewDesc("");
    setNewImage("");
    setShowAddModal(false);
  };

  const handleDeleteBanner = (id) => {
    const updated = banners.filter((b) => b.id !== id);
    setBanners(updated);
    localStorage.setItem("shiv_custom_banners", JSON.stringify(updated));
  };

  return (
    <div className="max-w-7xl mx-auto px-4 py-8 space-y-8 text-slate-900">
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="text-center sm:text-left">
          <span className="bg-amber-100 text-amber-900 text-xs font-black px-4 py-1.5 rounded-full uppercase tracking-widest border border-amber-300 inline-block mb-2">
            🎨 दुकान कामाचे डिझाईन्स व फोटो गॅलरी
          </span>
          <h2 className="text-2xl sm:text-4xl font-black text-slate-950">
            रेडियम, फोटोग्राफी & फ्लेक्स शोकेस
          </h2>
        </div>

        {isOwnerLoggedIn && (
          <button
            onClick={() => setShowAddModal(!showAddModal)}
            className="bg-slate-900 hover:bg-slate-800 text-white font-extrabold px-4 py-2.5 rounded-xl text-xs flex items-center gap-1.5 cursor-pointer shadow"
          >
            <Plus className="w-4 h-4 text-amber-400" /> नवीन कामाचा फोटो ॲड करा
          </button>
        )}
      </div>

      {/* Owner Add Form Modal */}
      {showAddModal && (
        <div className="bg-white border-2 border-amber-500 p-6 rounded-3xl shadow-xl space-y-4 max-w-xl mx-auto">
          <h3 className="text-sm font-black text-slate-950 flex items-center gap-2">
            <ImageIcon className="w-4 h-4 text-amber-600" /> गॅलरीमध्ये नवीन
            कामाचे डिझाईन जोडा
          </h3>
          <form onSubmit={handleAddBanner} className="space-y-3">
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                कामाचे नाव / शीर्षक
              </label>
              <input
                type="text"
                required
                value={newTitle}
                onChange={(e) => setNewTitle(e.target.value)}
                placeholder="उदा. एक्रेलिक नेमप्लेट डिझाईन"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-900"
              />
            </div>
            <div className="grid grid-cols-2 gap-3">
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  कॅटेगरी
                </label>
                <input
                  type="text"
                  value={newCategory}
                  onChange={(e) => setNewCategory(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-900"
                />
              </div>
              <div>
                <label className="block text-xs font-bold text-slate-700 mb-1">
                  बॅज (Badge)
                </label>
                <input
                  type="text"
                  value={newBadge}
                  onChange={(e) => setNewBadge(e.target.value)}
                  className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-900"
                />
              </div>
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                फोटो लिंक (Image URL / JPG / PNG)
              </label>
              <input
                type="text"
                value={newImage}
                onChange={(e) => setNewImage(e.target.value)}
                placeholder="https://example.com/photo.jpg"
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-900"
              />
            </div>
            <div>
              <label className="block text-xs font-bold text-slate-700 mb-1">
                माहिती / वर्णन (Description)
              </label>
              <textarea
                value={newDesc}
                onChange={(e) => setNewDesc(e.target.value)}
                placeholder="कामाबद्दल सविस्तर माहिती लिहा..."
                className="w-full bg-slate-50 border border-slate-300 rounded-xl px-3 py-2 text-xs font-bold text-slate-900 h-20"
              />
            </div>
            <button
              type="submit"
              className="w-full bg-amber-500 hover:bg-amber-400 text-slate-950 font-black py-3 rounded-xl text-xs cursor-pointer shadow"
            >
              गॅलरीमध्ये सेव्ह करा
            </button>
          </form>
        </div>
      )}

      {/* Gallery Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {banners.map((item) => (
          <div
            key={item.id}
            className="bg-white border border-slate-300 rounded-3xl overflow-hidden shadow-md hover:shadow-xl transition flex flex-col justify-between relative group"
          >
            {isOwnerLoggedIn && (
              <button
                onClick={() => handleDeleteBanner(item.id)}
                className="absolute top-3 right-3 bg-rose-600 text-white p-2 rounded-xl shadow cursor-pointer z-20 hover:bg-rose-700 transition"
                title="डिलीट करा"
              >
                <Trash2 className="w-4 h-4" />
              </button>
            )}

            <div className="h-52 relative overflow-hidden bg-slate-900">
              <img
                src={item.image}
                alt={item.title}
                className="w-full h-full object-cover group-hover:scale-105 transition duration-500 opacity-90"
              />
              <div className="absolute top-3 left-3">
                <span className="bg-amber-500 text-slate-950 text-[10px] font-black px-2.5 py-1 rounded-full uppercase shadow">
                  {item.badge}
                </span>
              </div>
            </div>

            <div className="p-5 space-y-4">
              <div>
                <span className="text-[10px] font-bold text-amber-700 uppercase tracking-widest">
                  {item.category}
                </span>
                <h3 className="text-base font-black text-slate-950 mt-0.5">
                  {item.title}
                </h3>
                <p className="text-xs text-slate-700 font-medium leading-relaxed mt-1.5">
                  {item.desc}
                </p>
              </div>

              <div className="flex items-center justify-between pt-3 border-t border-slate-200">
                <span className="text-[11px] font-bold text-slate-600 flex items-center gap-1">
                  <Shield className="w-3.5 h-3.5 text-amber-600" /> शिव रेडियम
                  डिझाईन
                </span>
                <a
                  href={`https://wa.me/${SHOP_DETAILS.whatsapp}?text=Hello,%20I%20want%20this%20work/design:%20${encodeURIComponent(item.title)}`}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="bg-emerald-600 hover:bg-emerald-700 text-white px-3.5 py-2 rounded-xl text-xs font-bold transition flex items-center gap-1.5 shadow-sm"
                >
                  <Share2 className="w-3.5 h-3.5" /> WhatsApp चौकशी
                </a>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
