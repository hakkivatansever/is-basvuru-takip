"use client";
import { useState } from "react";

const DURUMLAR = ["Başvuruldu", "Mülakat", "Kabul", "Red"];

const DURUM_RENK = {
  "Başvuruldu": "bg-blue-500/20 text-blue-400 ring-1 ring-blue-500/30",
  "Mülakat":    "bg-amber-500/20 text-amber-400 ring-1 ring-amber-500/30",
  "Kabul":      "bg-emerald-500/20 text-emerald-400 ring-1 ring-emerald-500/30",
  "Red":        "bg-red-500/20 text-red-400 ring-1 ring-red-500/30",
};

const DURUM_BAR_RENK = {
  "Başvuruldu": "bg-blue-500",
  "Mülakat":    "bg-amber-500",
  "Kabul":      "bg-emerald-500",
  "Red":        "bg-red-500",
};

const ISTATISTIK_RENK = {
  "Başvuruldu": "border-blue-500 bg-blue-500/10",
  "Mülakat":    "border-amber-500 bg-amber-500/10",
  "Kabul":      "border-emerald-500 bg-emerald-500/10",
  "Red":        "border-red-500 bg-red-500/10",
};

const ISTATISTIK_YAZI = {
  "Başvuruldu": "text-blue-400",
  "Mülakat":    "text-amber-400",
  "Kabul":      "text-emerald-400",
  "Red":        "text-red-400",
};

export default function Home() {
  const [basvurular, setBasvurular] = useState([]);
  const [form, setForm] = useState({
    sirket: "", pozisyon: "", durum: "Başvuruldu", tarih: "", notlar: ""
  });
  const [formAcik, setFormAcik] = useState(true);
  const [duzenleId, setDuzenleId] = useState(null);
  const [darkMode, setDarkMode] = useState(true);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleEkle() {
    if (!form.sirket || !form.pozisyon) return alert("Şirket ve pozisyon zorunlu!");
    if (duzenleId !== null) {
      setBasvurular(basvurular.map((b) =>
        b.id === duzenleId ? { ...form, id: duzenleId } : b
      ));
      setDuzenleId(null);
    } else {
      setBasvurular([...basvurular, { ...form, id: Date.now() }]);
    }
    setForm({ sirket: "", pozisyon: "", durum: "Başvuruldu", tarih: "", notlar: "" });
    setFormAcik(false);
  }

  function handleDuzenle(b) {
    setForm({ sirket: b.sirket, pozisyon: b.pozisyon, durum: b.durum, tarih: b.tarih, notlar: b.notlar });
    setDuzenleId(b.id);
    setFormAcik(true);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  function handleIptal() {
    setForm({ sirket: "", pozisyon: "", durum: "Başvuruldu", tarih: "", notlar: "" });
    setDuzenleId(null);
    setFormAcik(false);
  }

  function handleSil(id) {
    setBasvurular(basvurular.filter((b) => b.id !== id));
  }

  function durumSayisi(durum) {
    return basvurular.filter((b) => b.durum === durum).length;
  }

  const toplam = basvurular.length;

  const dk = darkMode;

  return (
    <main className={`min-h-screen p-8 transition-colors duration-300 ${dk ? "bg-gray-950 text-white" : "bg-gray-50 text-gray-900"}`}>

      {/* BAŞLIK */}
      <div className="flex justify-between items-center mb-8">
        <div>
          <h1 className={`text-4xl font-extrabold tracking-tight bg-gradient-to-r from-blue-400 to-violet-400 bg-clip-text text-transparent`}>
            İş Başvuru Takip
          </h1>
          <p className={`mt-1 text-sm ${dk ? "text-gray-400" : "text-gray-500"}`}>
            Toplam {toplam} başvuru
          </p>
        </div>
        <div className="flex gap-3 items-center">
          {/* Dark mode toggle */}
          <button
            onClick={() => setDarkMode(!darkMode)}
            className={`px-3 py-2 rounded-lg text-sm font-medium transition ${dk ? "bg-gray-800 text-gray-300 hover:bg-gray-700" : "bg-gray-200 text-gray-600 hover:bg-gray-300"}`}
          >
            {dk ? "☀️ Açık" : "🌙 Koyu"}
          </button>
          <button
            onClick={() => { setFormAcik(!formAcik); setDuzenleId(null); }}
            className="bg-gradient-to-r from-blue-500 to-violet-500 hover:from-blue-600 hover:to-violet-600 text-white px-4 py-2 rounded-lg font-medium shadow-lg shadow-blue-500/20 transition"
          >
            + Yeni Başvuru
          </button>
        </div>
      </div>

      {/* FORM + İSTATİSTİK YAN YANA */}
      <div className="flex gap-6 mb-8">

        {/* SOL — FORM */}
        <div className="flex-1">
          {formAcik ? (
            <div className={`rounded-2xl p-6 border-l-4 border-blue-500 shadow-xl transition ${dk ? "bg-gray-900 shadow-black/30" : "bg-white"}`}>
              <h2 className="text-lg font-bold mb-5">
                {duzenleId ? "✏️ Başvuruyu Düzenle" : "➕ Yeni Başvuru Ekle"}
              </h2>
              <div className="grid grid-cols-2 gap-4">
                {[
                  { name: "sirket", placeholder: "Şirket adı" },
                  { name: "pozisyon", placeholder: "Pozisyon" },
                ].map((f) => (
                  <input
                    key={f.name}
                    name={f.name}
                    placeholder={f.placeholder}
                    value={form[f.name]}
                    onChange={handleChange}
                    className={`rounded-xl p-3 text-sm outline-none border transition focus:ring-2 focus:ring-blue-500 ${dk ? "bg-gray-800 border-gray-700 text-white placeholder-gray-500" : "bg-gray-50 border-gray-200 text-gray-900"}`}
                  />
                ))}
                <select
                  name="durum"
                  value={form.durum}
                  onChange={handleChange}
                  className={`rounded-xl p-3 text-sm outline-none border transition focus:ring-2 focus:ring-blue-500 ${dk ? "bg-gray-800 border-gray-700 text-white" : "bg-gray-50 border-gray-200 text-gray-900"}`}
                >
                  {DURUMLAR.map((d) => <option key={d}>{d}</option>)}
                </select>
                <input
                  name="tarih"
                  type="date"
                  value={form.tarih}
                  onChange={handleChange}
                  className={`rounded-xl p-3 text-sm outline-none border transition focus:ring-2 focus:ring-blue-500 ${dk ? "bg-gray-800 border-gray-700 text-white" : "bg-gray-50 border-gray-200 text-gray-900"}`}
                />
                <textarea
                  name="notlar"
                  placeholder="Notlar (isteğe bağlı)"
                  value={form.notlar}
                  onChange={handleChange}
                  rows={3}
                  className={`col-span-2 rounded-xl p-3 text-sm outline-none border transition focus:ring-2 focus:ring-blue-500 resize-none ${dk ? "bg-gray-800 border-gray-700 text-white placeholder-gray-500" : "bg-gray-50 border-gray-200 text-gray-900"}`}
                />
              </div>
              <div className="flex gap-3 mt-5">
                <button
                  onClick={handleEkle}
                  className="bg-gradient-to-r from-blue-500 to-violet-500 hover:from-blue-600 hover:to-violet-600 text-white px-5 py-2 rounded-xl font-medium shadow-lg shadow-blue-500/20 transition"
                >
                  {duzenleId ? "Güncelle" : "Kaydet"}
                </button>
                <button
                  onClick={handleIptal}
                  className={`px-5 py-2 rounded-xl font-medium transition ${dk ? "bg-gray-800 text-gray-300 hover:bg-gray-700" : "bg-gray-200 text-gray-600 hover:bg-gray-300"}`}
                >
                  İptal
                </button>
              </div>
            </div>
          ) : (
        <div className={`rounded-2xl p-6 border border-dashed flex flex-col items-center justify-center text-center h-full min-h-48 transition cursor-pointer hover:border-blue-500 hover:bg-blue-500/5 ${darkMode ? "border-gray-700 text-gray-600" : "border-gray-300 text-gray-400"}`}
          onClick={() => setFormAcik(true)}
        >
          <p className="text-4xl mb-3">➕</p>
          <p className="font-medium">Yeni Başvuru Ekle</p>
          <p className="text-sm mt-1">Tıkla ve formu doldur</p>
        </div>
      )}
        </div>

        {/* SAĞ — İSTATİSTİK */}
        {toplam > 0 && (
          <div className="w-96">
            <h2 className={`text-sm font-semibold uppercase tracking-widest mb-4 ${dk ? "text-gray-400" : "text-gray-500"}`}>
              📊 İstatistikler
            </h2>
            <div className="grid grid-cols-2 gap-3 mb-4">
              {DURUMLAR.map((d) => (
                <div key={d} className={`rounded-2xl border-l-4 p-4 transition ${ISTATISTIK_RENK[d]} ${dk ? "" : "shadow-sm"}`}>
                  <p className={`text-xs font-medium ${dk ? "text-gray-400" : "text-gray-500"}`}>{d}</p>
                  <p className={`text-3xl font-extrabold mt-1 ${ISTATISTIK_YAZI[d]}`}>{durumSayisi(d)}</p>
                  <p className={`text-xs mt-1 ${dk ? "text-gray-500" : "text-gray-400"}`}>
                    {Math.round((durumSayisi(d) / toplam) * 100)}%
                  </p>
                </div>
              ))}
            </div>
            <div className={`rounded-2xl p-4 ${dk ? "bg-gray-900" : "bg-white shadow-sm"}`}>
              <p className={`text-xs font-semibold uppercase tracking-widest mb-3 ${dk ? "text-gray-400" : "text-gray-500"}`}>Dağılım</p>
              <div className="flex h-5 rounded-full overflow-hidden gap-0.5">
                {DURUMLAR.map((d) => {
                  const yuzde = (durumSayisi(d) / toplam) * 100;
                  return yuzde > 0 ? (
                    <div
                      key={d}
                      className={`${DURUM_BAR_RENK[d]} flex items-center justify-center text-white text-xs font-bold transition-all duration-700`}
                      style={{ width: `${yuzde}%` }}
                      title={`${d}: ${durumSayisi(d)}`}
                    >
                      {yuzde > 12 ? `${Math.round(yuzde)}%` : ""}
                    </div>
                  ) : null;
                })}
              </div>
              <div className="flex gap-4 mt-4 flex-wrap">
                {DURUMLAR.map((d) => (
                  <div key={d} className="flex items-center gap-1.5">
                    <div className={`w-2.5 h-2.5 rounded-full ${DURUM_BAR_RENK[d]}`}></div>
                    <span className={`text-xs ${dk ? "text-gray-400" : "text-gray-500"}`}>{d}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        )}
      </div>

      {/* BAŞVURU LİSTESİ */}
      {basvurular.length === 0 ? (
        <div className={`text-center mt-24 ${dk ? "text-gray-600" : "text-gray-400"}`}>
          <p className="text-6xl mb-4">📋</p>
          <p className="text-lg font-medium">Henüz başvuru yok.</p>
          <p className="text-sm mt-1">+ Yeni Başvuru butonuyla başla!</p>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-4">
          {basvurular.map((b) => (
            <div
              key={b.id}
              className={`group rounded-2xl p-5 flex justify-between items-start transition-all duration-200 hover:-translate-y-1 hover:shadow-2xl cursor-default ${dk ? "bg-gray-900 hover:bg-gray-800 shadow-black/20" : "bg-white hover:bg-gray-50 shadow-sm hover:shadow-gray-200"}`}
            >
              <div className="flex-1 min-w-0">
                <h3 className={`font-bold text-lg truncate ${dk ? "text-white" : "text-gray-800"}`}>{b.sirket}</h3>
                <p className={`text-sm mt-0.5 truncate ${dk ? "text-gray-400" : "text-gray-500"}`}>{b.pozisyon}</p>
                {b.tarih && (
                  <p className={`text-xs mt-2 ${dk ? "text-gray-500" : "text-gray-400"}`}>📅 {b.tarih}</p>
                )}
                {b.notlar && (
                  <p className={`text-xs mt-1 line-clamp-2 ${dk ? "text-gray-500" : "text-gray-400"}`}>📝 {b.notlar}</p>
                )}
              </div>
              <div className="flex flex-col items-end gap-3 ml-3">
                <span className={`text-xs px-3 py-1 rounded-full font-semibold ${DURUM_RENK[b.durum]}`}>
                  {b.durum}
                </span>
                <div className="flex gap-3 opacity-0 group-hover:opacity-100 transition-opacity">
                  <button
                    onClick={() => handleDuzenle(b)}
                    className="text-blue-400 hover:text-blue-300 text-xs font-medium"
                  >
                    Düzenle
                  </button>
                  <button
                    onClick={() => handleSil(b.id)}
                    className="text-red-400 hover:text-red-300 text-xs font-medium"
                  >
                    Sil
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}