import React, { useState, useRef } from 'react';

const INITIAL_LOGS = [
  {
    id: 1,
    kategori: 'Sarapan',
    waktu: 'Hari Ini 07.30',
    skor: 74,
    status: 'Waspada',
    phTerdeteksi: '5.1',
    pulih: '18 mnt',
    baseline: '6.80',
    kurva: [
      { label: 'Awal', ph: 6.8 },
      { label: '0 mnt', ph: 5.1 },
      { label: '5 mnt', ph: 5.4 },
      { label: '15 mnt', ph: 6.1 },
      { label: '30 mnt', ph: 6.7 }
    ]
  },
  {
    id: 2,
    kategori: 'Makan Malam',
    waktu: 'Kemarin 19.15',
    skor: 88,
    status: 'Aman',
    phTerdeteksi: '6.4',
    pulih: '8 mnt',
    baseline: '6.85',
    kurva: [
      { label: 'Awal', ph: 6.85 },
      { label: '0 mnt', ph: 6.4 },
      { label: '5 mnt', ph: 6.6 },
      { label: '15 mnt', ph: 6.8 },
      { label: '30 mnt', ph: 6.85 }
    ]
  },
  {
    id: 3,
    kategori: 'Camilan',
    waktu: 'Kemarin 14.10',
    skor: 62,
    status: 'Waspada',
    phTerdeteksi: '3.4',
    pulih: '28 mnt',
    baseline: '6.75',
    kurva: [
      { label: 'Awal', ph: 6.75 },
      { label: '0 mnt', ph: 3.4 },
      { label: '5 mnt', ph: 4.3 },
      { label: '15 mnt', ph: 5.2 },
      { label: '30 mnt', ph: 6.5 }
    ]
  }
];

const INITIAL_CONTACTS = [
  { id: 1, nama: 'Siti Aminah', hubungan: 'Ibu / Keluarga' },
  { id: 2, nama: 'Budi Santoso', hubungan: 'Pasangan' }
];

const TREND_DATA = [
  { day: 'H-6', score: 58 },
  { day: 'H-5', score: 53 },
  { day: 'H-4', score: 64 },
  { day: 'H-3', score: 49 },
  { day: 'H-2', score: 71 },
  { day: 'H-1', score: 83 },
  { day: 'Hari ini', score: 74 }
];

function SpuntectLogoMark({ className = 'w-7 h-7' }) {
  return (
    <svg viewBox="0 0 100 100" fill="none" xmlns="http://www.w3.org/2000/svg" className={className}>
      <path
        d="M27 16C17 16 12 25 13 37C14 48 18 57 20 68C22 79 25 86 30 86C35 86 37 76 40 67C41 64 42 62 44 61V52C39 49 36 43 36 36C36 27 42 20 50 20C51 20 52 20.1 53 20.3C47 22 41 21 35 18C32 16.7 29.5 16 27 16Z"
        fill="#0F2942"
      />
      <path
        d="M73 16C66 16 58 19 50 20C58 20 64 27 64 36C64 43 61 49 56 52V61C58 62 59 64 60 67C63 76 65 86 70 86C75 86 78 79 80 68C82 57 86 48 87 37C88 25 83 16 73 16Z"
        fill="#0D9488"
      />
      <path
        d="M47 54.5V84C47 85.7 48.3 87 50 87C51.7 87 53 85.7 53 84V54.5C52 54.8 51 55 50 55C49 55 48 54.8 47 54.5Z"
        fill="#0F2942"
      />
    </svg>
  );
}

function ToothSensorIllustration() {
  return (
    <svg viewBox="0 0 96 96" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-20 h-20 flex-shrink-0">
      <circle cx="48" cy="48" r="42" fill="#FEF3C7" />
      <circle cx="48" cy="48" r="33" fill="#FDE68A" fillOpacity="0.65" />
      <path
        d="M32 28C24 28 20 35 21 44C22 52 25 58 27 66C28.5 73 31 77 35 77C39 77 41 70 43 63C44.5 58 46 56 48 56C50 56 51.5 58 53 63C55 70 57 77 61 77C65 77 67.5 73 69 66C71 58 74 52 75 44C76 35 72 28 64 28C58 28 53 31 48 31C43 31 38 28 32 28Z"
        fill="#FFFFFF"
        stroke="#0F2942"
        strokeWidth="2.5"
        strokeLinejoin="round"
      />
      <path d="M40 43C40 41.5 41.5 40.5 43 41.5" stroke="#0F2942" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M53 41.5C54.5 40.5 56 41.5 56 43" stroke="#0F2942" strokeWidth="2.2" strokeLinecap="round" />
      <path d="M44 47.5C45.5 49.5 50.5 49.5 52 47.5" stroke="#0D9488" strokeWidth="2.2" strokeLinecap="round" />
      <path
        d="M73 20C73 20 67 27 67 31C67 34.3 69.7 37 73 37C76.3 37 79 34.3 79 31C79 27 73 20 73 20Z"
        fill="#0D9488"
      />
      <path d="M18 28L20 23L22 28L27 30L22 32L20 37L18 32L13 30L18 28Z" fill="#F59E0B" />
    </svg>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('beranda');
  const [customLogo, setCustomLogo] = useState(null);
  const logoInputRef = useRef(null);

  // Profil & User State
  const [userName, setUserName] = useState('Ahmad');
  const [draftName, setDraftName] = useState('Ahmad');
  const [profilePhoto, setProfilePhoto] = useState(null);
  const photoInputRef = useRef(null);
  const [saveToast, setSaveToast] = useState('');

  // Logs State
  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [selectedLogModal, setSelectedLogModal] = useState(null);

  // Sesi Live Automated Sensor State
  const [livePhase, setLivePhase] = useState('detected'); // 'waiting' | 'detected'
  const [sensorCalibrationMsg, setSensorCalibrationMsg] = useState('');

  // Tren - Misi Perlindungan Gigi State
  const [missions, setMissions] = useState([
    {
      id: 1,
      text: 'Berkumur air putih setelah sensor mendeteksi pH asam',
      completed: true
    },
    {
      id: 2,
      text: 'Pemulihan pH mulut kembali normal di bawah 20 menit',
      completed: true
    },
    {
      id: 3,
      text: 'Jaga kestabilan pH tetap aman sebelum tidur',
      completed: false
    }
  ]);

  // Profil - Contacts State
  const [contacts, setContacts] = useState(INITIAL_CONTACTS);
  const [showAddContactModal, setShowAddContactModal] = useState(false);
  const [newContactName, setNewContactName] = useState('');
  const [newContactRelation, setNewContactRelation] = useState('');

  // Profil - Smart Reminders Toggles
  const [reminders, setReminders] = useState({
    acidAlert: true,
    rinseReminder: true,
    weeklySummary: false
  });

  // Profil - Delete Confirmation Modal
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  const triggerToast = (msg) => {
    setSaveToast(msg);
    setTimeout(() => setSaveToast(''), 2800);
  };

  const handleLogoUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => setCustomLogo(reader.result);
      reader.readAsDataURL(file);
    }
  };

  const handleProfilePhotoUpload = (e) => {
    const file = e.target.files && e.target.files[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = () => {
        setProfilePhoto(reader.result);
        triggerToast('Foto profil berhasil diperbarui');
      };
      reader.readAsDataURL(file);
    }
  };

  const handleSaveName = (e) => {
    e.preventDefault();
    if (draftName.trim()) {
      setUserName(draftName.trim());
      triggerToast('Nama pengguna disimpan');
    }
  };

  const handleToggleMission = (id) => {
    setMissions((prev) =>
      prev.map((m) => (m.id === id ? { ...m, completed: !m.completed } : m))
    );
  };

  const handleAddContact = (e) => {
    e.preventDefault();
    if (!newContactName.trim() || !newContactRelation.trim()) return;
    setContacts((prev) => [
      ...prev,
      {
        id: Date.now(),
        nama: newContactName.trim(),
        hubungan: newContactRelation.trim()
      }
    ]);
    setNewContactName('');
    setNewContactRelation('');
    setShowAddContactModal(false);
    triggerToast('Kontak orang terdekat ditambahkan');
  };

  const handleDeleteContact = (id) => {
    setContacts((prev) => prev.filter((c) => c.id !== id));
  };

  const handleTestSensor = () => {
    setSensorCalibrationMsg('Menguji elektroda & bilas kanal...');
    setTimeout(() => {
      setSensorCalibrationMsg('Sensor Dual-AFE Terhubung & Bersih (100% Optimal)');
      setTimeout(() => setSensorCalibrationMsg(''), 3500);
    }, 900);
  };

  const handleConfirmDeleteAll = () => {
    setLogs([]);
    setContacts([]);
    setUserName('Pengguna');
    setDraftName('Pengguna');
    setProfilePhoto(null);
    setMissions((prev) => prev.map((m) => ({ ...m, completed: false })));
    setShowDeleteModal(false);
    triggerToast('Semua data lokal telah dihapus permanen');
  };

  const getInitials = (name) => {
    const parts = name.trim().split(' ');
    if (parts.length >= 2) return (parts[0][0] + parts[1][0]).toUpperCase();
    return name.slice(0, 2).toUpperCase() || 'SP';
  };

  const completedMissionsCount = missions.filter((m) => m.completed).length;
  const remainingMissionsCount = missions.length - completedMissionsCount;
  const weeklyDaysCompleted = completedMissionsCount === 3 ? 5 : 4;

  return (
    <div className="max-w-md mx-auto min-h-screen bg-[#F4F7F7] text-slate-800 flex flex-col justify-between shadow-xl relative overflow-x-hidden pb-24">
      {/* Toast Notification */}
      {saveToast && (
        <div className="fixed top-16 left-1/2 -translate-x-1/2 z-50 bg-[#0F2942] text-white text-xs font-medium px-4 py-2.5 rounded-full shadow-lg flex items-center gap-2 transition-all">
          <span className="w-2 h-2 rounded-full bg-teal-400"></span>
          <span>{saveToast}</span>
        </div>
      )}

      {/* TOP HEADER */}
      <header className="sticky top-0 z-30 bg-white/95 backdrop-blur-md border-b border-slate-200/80 px-4 py-3 flex items-center justify-between">
        <div
          onClick={() => logoInputRef.current && logoInputRef.current.click()}
          title="Ketuk untuk mengganti logo aplikasi"
          className="flex items-center gap-2.5 cursor-pointer group"
        >
          <input
            ref={logoInputRef}
            type="file"
            accept="image/*"
            onChange={handleLogoUpload}
            className="hidden"
          />
          {customLogo ? (
            <img
              src={customLogo}
              alt="Logo SPUNTECT"
              className="w-8 h-8 rounded-lg object-contain border border-slate-200 bg-white p-0.5"
            />
          ) : (
            <div className="w-8 h-8 rounded-xl bg-teal-50/80 border border-teal-200/70 flex items-center justify-center group-hover:border-teal-500 transition-colors">
              <SpuntectLogoMark className="w-6 h-6" />
            </div>
          )}
          <div className="flex flex-col">
            <span className="font-extrabold text-[15px] tracking-tight text-[#0F2942] leading-none">
              SPUNTECT
            </span>
            <span className="text-[9px] font-medium text-slate-400 tracking-wider mt-0.5">
              SMART ORAL MONITOR
            </span>
          </div>
        </div>

        <div className="inline-flex items-center gap-1.5 bg-teal-50 border border-teal-200/80 text-teal-700 px-3 py-1 rounded-full text-[11px] font-bold tracking-wide">
          <svg className="w-3.5 h-3.5 text-teal-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
            <polyline points="6.5 6.5 17.5 17.5 12 23 12 1 17.5 6.5 6.5 17.5" />
          </svg>
          <span>SPUNTECT BLE • 88%</span>
        </div>
      </header>

      {/* MAIN CONTENT AREA */}
      <main className="flex-1 px-4 pt-4 space-y-4">
        {/* ==================== TAB 1: BERANDA ==================== */}
        {activeTab === 'beranda' && (
          <>
            {/* Ringkasan Kesehatan Oral Card */}
            <section className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200/70 space-y-3.5">
              <div className="flex items-start justify-between">
                <div>
                  <p className="text-[10px] font-bold tracking-wider uppercase text-teal-700">
                    RINGKASAN KESEHATAN ORAL
                  </p>
                  <h1 className="text-[20px] font-extrabold text-[#0F2942] mt-0.5 leading-snug">
                    Selamat malam, {userName}.
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    {logs.length} sesi konsumsi tercatat • Pemantauan otomatis aktif
                  </p>
                </div>
                <div className="text-right">
                  <p className="text-[10px] font-bold tracking-wider uppercase text-slate-400">
                    SKOR TERAKHIR
                  </p>
                  <div className="flex items-baseline justify-end gap-0.5 mt-0.5">
                    <span className="text-2xl font-extrabold text-amber-500">
                      {logs.length > 0 ? logs[0].skor : '--'}
                    </span>
                    <span className="text-xs font-semibold text-slate-400">/100</span>
                  </div>
                </div>
              </div>

              {/* Kartu Status Sesi Terakhir */}
              <div className="bg-gradient-to-br from-amber-50 via-amber-50/90 to-orange-50/60 border border-amber-200/90 rounded-xl p-3.5 relative overflow-hidden">
                <div className="flex items-center justify-between mb-2">
                  <div className="inline-flex items-center gap-1.5 text-amber-800 font-bold text-[11px] tracking-wide uppercase">
                    <svg className="w-4 h-4 text-amber-600 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <circle cx="12" cy="12" r="10" />
                      <line x1="12" y1="8" x2="12" y2="12" />
                      <line x1="12" y1="16" x2="12.01" y2="16" />
                    </svg>
                    <span>STATUS SESI TERAKHIR: WASPADA</span>
                  </div>
                  <span className="bg-white/90 border border-amber-300 text-amber-800 font-extrabold text-xs px-2.5 py-0.5 rounded-full shadow-sm">
                    pH 5.1
                  </span>
                </div>

                <div className="flex items-center justify-between gap-3">
                  <p className="text-xs text-amber-950/90 leading-relaxed flex-1">
                    Terdeteksi penurunan pH rongga mulut menjadi <strong className="font-bold">5.1</strong> dan membutuhkan <strong className="font-bold">18 menit</strong> untuk pulih. Disarankan berkumur air putih.
                  </p>
                  <ToothSensorIllustration />
                </div>
              </div>
            </section>

            {/* Log Paparan Dietari */}
            <section className="space-y-2.5">
              <div className="flex items-center justify-between px-0.5">
                <h2 className="text-[11px] font-bold tracking-wider uppercase text-slate-500">
                  LOG PAPARAN DIETARI (HARI INI & KEMARIN)
                </h2>
                <span className="text-[11px] font-medium text-slate-400">
                  Ketuk kartu untuk kurva
                </span>
              </div>

              {logs.length === 0 ? (
                <div className="bg-white rounded-2xl p-6 text-center border border-slate-200/70">
                  <p className="text-sm font-semibold text-slate-600">Belum ada riwayat sesi</p>
                  <p className="text-xs text-slate-400 mt-1">
                    Gunakan sendok pintar SPUNTECT saat makan untuk merekam data pH secara otomatis.
                  </p>
                </div>
              ) : (
                <div className="space-y-2.5">
                  {logs.map((item) => {
                    const isAman = item.status === 'Aman';
                    return (
                      <div
                        key={item.id}
                        onClick={() => setSelectedLogModal(item)}
                        className="bg-white rounded-2xl p-3.5 shadow-sm border border-slate-200/70 flex items-center justify-between gap-3 cursor-pointer hover:border-teal-300 transition-all active:scale-[0.99]"
                      >
                        <div className="flex items-center gap-3">
                          <div
                            className={`w-11 h-11 rounded-xl flex flex-col items-center justify-center font-extrabold text-white flex-shrink-0 shadow-sm ${
                              isAman ? 'bg-teal-600' : 'bg-amber-500'
                            }`}
                          >
                            <span className="text-[9px] font-semibold uppercase opacity-85 leading-none">
                              Skor
                            </span>
                            <span className="text-base leading-tight">{item.skor}</span>
                          </div>
                          <div>
                            <div className="flex items-center gap-1.5 flex-wrap">
                              <span className="font-bold text-sm text-[#0F2942]">
                                {item.kategori}
                              </span>
                              <span className="text-xs text-slate-400">({item.waktu})</span>
                            </div>
                            <p className="text-xs text-slate-600 mt-1 font-medium">
                              pH Terdeteksi: <strong className="text-slate-800">{item.phTerdeteksi}</strong> • Pulih: <strong className="text-slate-800">{item.pulih}</strong>
                            </p>
                          </div>
                        </div>

                        <div className="flex flex-col items-end gap-1.5 flex-shrink-0">
                          <span
                            className={`text-[11px] font-bold px-2.5 py-0.5 rounded-full ${
                              isAman
                                ? 'bg-emerald-50 text-emerald-700 border border-emerald-200'
                                : 'bg-amber-50 text-amber-700 border border-amber-200'
                            }`}
                          >
                            {item.status}
                          </span>
                          <svg className="w-4 h-4 text-slate-400" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                            <polyline points="9 18 15 12 9 6" />
                          </svg>
                        </div>
                      </div>
                    );
                  })}
                </div>
              )}
            </section>
          </>
        )}

        {/* ==================== TAB 2: SESI LIVE ==================== */}
        {activeTab === 'live' && (
          <>
            {/* Top Live Status Card */}
            <section className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200/70 space-y-3.5">
              <div className="flex items-start justify-between">
                <div>
                  <div className="inline-flex items-center gap-1.5">
                    <span className="w-2 h-2 rounded-full bg-teal-500 animate-ping"></span>
                    <p className="text-[10px] font-bold tracking-wider uppercase text-teal-700">
                      {livePhase === 'detected' ? 'DETEKSI OTOMATIS AKTIF' : 'MENUNGGU KONTAK SENDOK'}
                    </p>
                  </div>
                  <h1 className="text-[19px] font-extrabold text-[#0F2942] mt-0.5">
                    Pemantauan Sesi Otomatis
                  </h1>
                  <p className="text-[11px] font-medium text-teal-700/80 mt-0.5">
                    ESP32-C3 BLE Telemetry • Dual-Channel Isolated
                  </p>
                </div>

                <div className="flex flex-col items-end gap-1.5">
                  <div className="inline-flex items-center gap-1.5 bg-slate-100 border border-slate-200 px-2.5 py-1 rounded-full text-xs font-bold text-slate-700">
                    <svg className="w-3.5 h-3.5 text-teal-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <circle cx="12" cy="12" r="10" />
                      <polyline points="12 6 12 12 16 14" />
                    </svg>
                    <span>{livePhase === 'detected' ? '18:00' : '00:00'}</span>
                  </div>
                  <button
                    onClick={() => setLivePhase(livePhase === 'detected' ? 'waiting' : 'detected')}
                    className="text-[10px] font-semibold text-teal-700 underline hover:text-teal-900"
                  >
                    {livePhase === 'detected' ? 'Mode Stand-by' : 'Simulasi Deteksi'}
                  </button>
                </div>
              </div>

              {/* 3 Summary Metrics */}
              <div className="grid grid-cols-3 gap-2.5">
                <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-2.5 text-center">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                    BASELINE SALIVA
                  </p>
                  <p className="text-lg font-extrabold text-[#0F2942] mt-1">
                    {livePhase === 'detected' ? '6.80' : '--'}
                  </p>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    {livePhase === 'detected' ? 'Otomatis' : 'Menunggu'}
                  </p>
                </div>

                <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-2.5 text-center">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
                    PH MAKANAN
                  </p>
                  <p className={`text-lg font-extrabold mt-1 ${livePhase === 'detected' ? 'text-amber-600' : 'text-[#0F2942]'}`}>
                    {livePhase === 'detected' ? '5.1' : '--'}
                  </p>
                  <p className="text-[10px] text-slate-500 mt-0.5">
                    {livePhase === 'detected' ? 'Asam Ringan' : 'Menunggu'}
                  </p>
                </div>

                <div className="bg-teal-50/70 border border-teal-200/80 rounded-xl p-2.5 text-center">
                  <p className="text-[9px] font-bold uppercase tracking-wider text-teal-700">
                    SKOR PAPARAN
                  </p>
                  <p className="text-lg font-extrabold text-teal-700 mt-1">
                    {livePhase === 'detected' ? '74' : '0.00'}
                  </p>
                  <p className="text-[10px] font-bold text-teal-600 mt-0.5">
                    {livePhase === 'detected' ? 'WASPADA' : 'SIAP'}
                  </p>
                </div>
              </div>
            </section>

            {/* Alur Pengukuran Terintegrasi (Otomatis) */}
            <section className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200/70 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-sm font-extrabold text-[#0F2942]">
                  Alur Pengukuran Terintegrasi
                </h2>
                <span className="text-[10px] font-bold bg-teal-50 text-teal-700 border border-teal-200 px-2 py-0.5 rounded-full">
                  100% Otomatis
                </span>
              </div>

              {/* Bagian 1: Before Eating */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-teal-600 text-white text-[11px] font-bold flex items-center justify-center">
                    1
                  </span>
                  <span className="text-xs font-bold text-[#0F2942]">
                    Before Eating — Baseline Saliva
                  </span>
                </div>

                <div className="bg-teal-50/60 border border-teal-200/80 rounded-xl p-3 flex items-center justify-between">
                  <div className="flex items-center gap-2.5">
                    <div className="relative flex items-center justify-center w-7 h-7">
                      <span className="absolute w-full h-full rounded-full bg-teal-400/40 animate-ping"></span>
                      <span className="w-3 h-3 rounded-full bg-teal-600"></span>
                    </div>
                    <div>
                      <p className="text-xs font-bold text-teal-900">
                        {livePhase === 'detected'
                          ? 'Terdeteksi otomatis saat kontak awal'
                          : 'Menunggu deteksi otomatis sendok...'}
                      </p>
                      <p className="text-[11px] text-teal-700/80">
                        {livePhase === 'detected'
                          ? 'Sensor sublingual merekam pH awal 6.80'
                          : 'Tempelkan sisi bawah sendok pada area bawah lidah'}
                      </p>
                    </div>
                  </div>
                  <span className="text-xs font-extrabold text-teal-700 bg-white px-2.5 py-1 rounded-lg border border-teal-200">
                    {livePhase === 'detected' ? 'pH 6.80' : 'Standby'}
                  </span>
                </div>
              </div>

              {/* Bagian 2: During Eating - Real-time Card Only */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-teal-600 text-white text-[11px] font-bold flex items-center justify-center">
                    2
                  </span>
                  <span className="text-xs font-bold text-[#0F2942]">
                    During Eating — Sensor Cekungan Sendok
                  </span>
                </div>

                <div className="bg-gradient-to-br from-slate-50 to-teal-50/40 border border-slate-200/90 rounded-2xl p-4 text-center space-y-2">
                  <p className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
                    PEMBACAAN REAL-TIME ELEKTRODA CEKUNGAN ATAS
                  </p>

                  <div className="flex items-center justify-center gap-3 py-1">
                    <span
                      className={`text-4xl font-extrabold tracking-tight ${
                        livePhase === 'detected' ? 'text-amber-600' : 'text-slate-400'
                      }`}
                    >
                      {livePhase === 'detected' ? 'pH 5.1' : 'pH --'}
                    </span>
                    <span
                      className={`text-xs font-bold px-3 py-1 rounded-full ${
                        livePhase === 'detected'
                          ? 'bg-amber-100 text-amber-800 border border-amber-300'
                          : 'bg-slate-200/80 text-slate-600'
                      }`}
                    >
                      {livePhase === 'detected' ? 'Asam' : 'Menunggu Sampel'}
                    </span>
                  </div>

                  <p className="text-[11px] text-slate-500">
                    {livePhase === 'detected'
                      ? 'Makanan terdeteksi otomatis di cekungan sendok (di bawah ambang kritis pH 5.5)'
                      : 'Arahkan makanan ke cekungan sendok untuk pembacaan pH otomatis'}
                  </p>
                </div>
              </div>

              {/* Bagian 3: After Eating - Analisis Kurva Pemulihan */}
              <div className="space-y-2">
                <div className="flex items-center gap-2">
                  <span className="w-5 h-5 rounded-full bg-teal-600 text-white text-[11px] font-bold flex items-center justify-center">
                    3
                  </span>
                  <span className="text-xs font-bold text-[#0F2942]">
                    After Eating — Respons Pemulihan Saliva
                  </span>
                </div>

                <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 space-y-2.5">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-bold text-slate-700">
                      Analisis Kurva Pemulihan (Interval 5, 15, 30 Menit)
                    </span>
                    <span className="text-[11px] font-bold text-teal-700">
                      {livePhase === 'detected' ? 'Pulih 18 mnt' : 'Menunggu'}
                    </span>
                  </div>

                  {/* Mini Recovery Curve Visual */}
                  <div className="grid grid-cols-4 gap-1.5 pt-1">
                    {[
                      { time: '0 mnt', ph: livePhase === 'detected' ? '5.1' : '--', status: 'warn' },
                      { time: '5 mnt', ph: livePhase === 'detected' ? '5.4' : '--', status: 'warn' },
                      { time: '15 mnt', ph: livePhase === 'detected' ? '6.1' : '--', status: 'ok' },
                      { time: '30 mnt', ph: livePhase === 'detected' ? '6.7' : '--', status: 'ok' }
                    ].map((point, idx) => (
                      <div
                        key={idx}
                        className="bg-white border border-slate-200/80 rounded-lg p-2 text-center"
                      >
                        <p className="text-[10px] text-slate-400 font-semibold">{point.time}</p>
                        <p
                          className={`text-xs font-extrabold mt-0.5 ${
                            livePhase !== 'detected'
                              ? 'text-slate-400'
                              : point.status === 'warn'
                              ? 'text-amber-600'
                              : 'text-teal-700'
                          }`}
                        >
                          {point.ph}
                        </p>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </section>

            {/* Clean & Readable Live Sensor Activity Feed */}
            <section className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200/70 space-y-3">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-500"></span>
                  <h3 className="text-xs font-extrabold uppercase tracking-wider text-[#0F2942]">
                    Aktivitas & Status Sensor Sendok
                  </h3>
                </div>
                <span className="text-[11px] font-semibold text-teal-700 bg-teal-50 px-2 py-0.5 rounded-full">
                  Sinkron BLE
                </span>
              </div>

              <div className="space-y-2">
                <div className="flex items-start justify-between gap-2 bg-slate-50/90 rounded-xl p-2.5 border border-slate-100">
                  <div className="flex items-start gap-2">
                    <span className="w-2 h-2 rounded-full bg-teal-500 mt-1.5 flex-shrink-0"></span>
                    <p className="text-xs text-slate-700 leading-snug">
                      Sensor ganda terkalibrasi & siap digunakan (tegangan referensi stabil).
                    </p>
                  </div>
                  <span className="text-[10px] font-semibold text-slate-400 flex-shrink-0">07:29</span>
                </div>

                {livePhase === 'detected' && (
                  <>
                    <div className="flex items-start justify-between gap-2 bg-slate-50/90 rounded-xl p-2.5 border border-slate-100">
                      <div className="flex items-start gap-2">
                        <span className="w-2 h-2 rounded-full bg-emerald-500 mt-1.5 flex-shrink-0"></span>
                        <p className="text-xs text-slate-700 leading-snug">
                          Saliva awal terekam otomatis pada nilai netral (pH 6.80).
                        </p>
                      </div>
                      <span className="text-[10px] font-semibold text-slate-400 flex-shrink-0">07:30</span>
                    </div>

                    <div className="flex items-start justify-between gap-2 bg-amber-50/70 rounded-xl p-2.5 border border-amber-100">
                      <div className="flex items-start gap-2">
                        <span className="w-2 h-2 rounded-full bg-amber-500 mt-1.5 flex-shrink-0"></span>
                        <p className="text-xs text-amber-950 leading-snug">
                          Terdeteksi makanan bersifat asam (pH 5.1) di cekungan sendok.
                        </p>
                      </div>
                      <span className="text-[10px] font-semibold text-amber-700 flex-shrink-0">07:32</span>
                    </div>
                  </>
                )}
              </div>
            </section>
          </>
        )}

        {/* ==================== TAB 3: TREN ==================== */}
        {activeTab === 'tren' && (
          <>
            {/* Evaluasi Pola Paparan Mingguan */}
            <section className="bg-amber-50/90 border border-amber-200/90 rounded-2xl p-4 space-y-1.5">
              <div className="flex items-center gap-1.5 text-amber-800 font-extrabold text-[11px] uppercase tracking-wider">
                <svg className="w-4 h-4 text-amber-600" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                  <polyline points="17 6 23 6 23 12" />
                </svg>
                <span>EVALUASI POLA PAPARAN MINGGUAN</span>
              </div>
              <p className="text-xs text-amber-950/90 leading-relaxed">
                Skor perlindungan gigi membaik <strong className="font-bold">+25 poin</strong> dibanding 3 hari lalu. Pertahankan kebiasaan berkumur air putih setelah konsumsi minuman asam.
              </p>
            </section>

            {/* Tren Skor Perlindungan (7 Hari) */}
            <section className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200/70 space-y-3">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#0F2942]">
                  TREN SKOR PERLINDUNGAN (7 HARI)
                </h2>
                <span className="text-[10px] font-bold bg-rose-50 text-rose-600 border border-rose-200 px-2.5 py-0.5 rounded-full">
                  Target Aman ≥ 75
                </span>
              </div>

              {/* SVG Line Chart */}
              <div className="pt-2">
                <svg viewBox="0 0 320 140" className="w-full h-36 overflow-visible">
                  <line x1="28" y1="20" x2="305" y2="20" stroke="#E2E8F0" strokeWidth="1" />
                  <line x1="28" y1="60" x2="305" y2="60" stroke="#E2E8F0" strokeWidth="1" />
                  <line x1="28" y1="100" x2="305" y2="100" stroke="#E2E8F0" strokeWidth="1" />

                  <line
                    x1="28"
                    y1="30"
                    x2="305"
                    y2="30"
                    stroke="#F43F5E"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />

                  <text x="18" y="24" textAnchor="end" fontSize="10" fill="#94A3B8" fontWeight="600">80</text>
                  <text x="18" y="64" textAnchor="end" fontSize="10" fill="#94A3B8" fontWeight="600">60</text>
                  <text x="18" y="104" textAnchor="end" fontSize="10" fill="#94A3B8" fontWeight="600">40</text>

                  {(() => {
                    const points = TREND_DATA.map((d, i) => {
                      const x = 35 + i * 44;
                      const y = 100 - ((d.score - 40) / 40) * 80;
                      return { x, y, ...d };
                    });
                    const pathD = points
                      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
                      .join(' ');

                    return (
                      <>
                        <path
                          d={pathD}
                          fill="none"
                          stroke="#0D9488"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />
                        {points.map((p, idx) => {
                          const dotColor =
                            p.score >= 75 ? '#0D9488' : p.score >= 60 ? '#D97706' : '#E11D48';
                          return (
                            <g key={idx}>
                              <circle
                                cx={p.x}
                                cy={p.y}
                                r={idx === points.length - 1 ? 5.5 : 4.5}
                                fill={dotColor}
                                stroke="#FFFFFF"
                                strokeWidth="2"
                              />
                              <text
                                x={p.x}
                                y="124"
                                textAnchor="middle"
                                fontSize="10"
                                fill={idx === points.length - 1 ? '#0F2942' : '#64748B'}
                                fontWeight={idx === points.length - 1 ? '800' : '600'}
                              >
                                {p.day}
                              </text>
                            </g>
                          );
                        })}
                      </>
                    );
                  })()}
                </svg>
              </div>

              <div className="bg-slate-50 border border-slate-200/70 rounded-xl px-3.5 py-2.5 flex items-center justify-between">
                <span className="text-xs font-semibold text-slate-600">Hari ini</span>
                <span className="text-xs font-extrabold text-amber-600">
                  Skor 74/100 (Waspada)
                </span>
              </div>
            </section>

            {/* MODUL BARU: MISI PERLINDUNGAN GIGI */}
            <section className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200/70 space-y-4">
              <div className="flex items-center justify-between">
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#0F2942]">
                  MISI PERLINDUNGAN GIGI
                </h2>
                <span className="bg-emerald-100 text-emerald-800 text-[11px] font-extrabold px-2.5 py-1 rounded-full">
                  {completedMissionsCount}/3 Selesai
                </span>
              </div>

              <div className="space-y-1.5">
                <div className="flex items-center justify-between text-xs">
                  <span className="font-semibold text-slate-700">
                    Konsistensi Skor Aman (≥ 75)
                  </span>
                  <span className="font-extrabold text-[#0D9488]">
                    {weeklyDaysCompleted}/7 Hari
                  </span>
                </div>
                <div className="w-full h-2.5 bg-slate-200/80 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-[#0D9488] rounded-full transition-all duration-300"
                    style={{ width: `${(weeklyDaysCompleted / 7) * 100}%` }}
                  ></div>
                </div>
              </div>

              <div className="space-y-2.5 pt-1">
                {missions.map((mission) => (
                  <div
                    key={mission.id}
                    onClick={() => handleToggleMission(mission.id)}
                    className={`p-3 rounded-xl border transition-all flex items-center justify-between gap-3 cursor-pointer ${
                      mission.completed
                        ? 'bg-slate-50/70 border-slate-200/70'
                        : 'bg-white border-teal-200 shadow-sm hover:border-teal-400'
                    }`}
                  >
                    <div className="flex items-start gap-2.5">
                      {mission.completed ? (
                        <div className="w-5 h-5 rounded-full bg-emerald-600 text-white flex items-center justify-center flex-shrink-0 mt-0.5">
                          <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round">
                            <polyline points="20 6 9 17 4 12" />
                          </svg>
                        </div>
                      ) : (
                        <div className="w-5 h-5 rounded-full border-2 border-slate-300 bg-white flex-shrink-0 mt-0.5"></div>
                      )}

                      <p
                        className={`text-xs leading-relaxed ${
                          mission.completed
                            ? 'text-slate-400 font-medium'
                            : 'text-slate-800 font-semibold'
                        }`}
                      >
                        {mission.text}
                      </p>
                    </div>

                    {!mission.completed && (
                      <button
                        type="button"
                        onClick={(e) => {
                          e.stopPropagation();
                          handleToggleMission(mission.id);
                        }}
                        className="bg-teal-50 hover:bg-teal-100 text-[#0D9488] border border-teal-300 text-[11px] font-bold px-2.5 py-1 rounded-lg flex-shrink-0 transition-colors"
                      >
                        Tandai
                      </button>
                    )}
                  </div>
                ))}
              </div>

              <div className="bg-emerald-50/90 border border-emerald-200/80 rounded-xl p-3 flex items-center gap-2.5">
                <svg className="w-4 h-4 text-emerald-700 flex-shrink-0" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />
                </svg>
                <p className="text-xs font-medium text-emerald-900">
                  {remainingMissionsCount > 0
                    ? `Selesaikan ${remainingMissionsCount} misi lagi untuk menjaga perlindungan optimal hari ini.`
                    : 'Luar biasa! Seluruh misi perlindungan gigi hari ini telah selesai.'}
                </p>
              </div>
            </section>
          </>
        )}

        {/* ==================== TAB 4: PROFIL ==================== */}
        {activeTab === 'profil' && (
          <>
            {/* 1. Header Profil & Upload Foto */}
            <section className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200/70 space-y-4">
              <div className="flex items-center gap-3.5">
                <div className="relative flex-shrink-0">
                  <input
                    ref={photoInputRef}
                    type="file"
                    accept="image/*"
                    onChange={handleProfilePhotoUpload}
                    className="hidden"
                  />
                  {profilePhoto ? (
                    <img
                      src={profilePhoto}
                      alt="Foto Profil"
                      className="w-16 h-16 rounded-full object-cover border-2 border-[#0D9488]"
                    />
                  ) : (
                    <div className="w-16 h-16 rounded-full bg-[#0F2942] text-white flex items-center justify-center text-xl font-extrabold tracking-wide">
                      {getInitials(userName)}
                    </div>
                  )}
                  <button
                    type="button"
                    onClick={() => photoInputRef.current && photoInputRef.current.click()}
                    title="Ganti Foto Profil"
                    aria-label="Ganti Foto Profil"
                    className="absolute -bottom-0.5 -right-0.5 w-7 h-7 rounded-full bg-[#0D9488] hover:bg-teal-700 text-white border-2 border-white flex items-center justify-center shadow-sm transition-colors"
                  >
                    <svg className="w-3.5 h-3.5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                      <path d="M23 19a2 2 0 0 1-2 2H3a2 2 0 0 1-2-2V8a2 2 0 0 1 2-2h4l2-3h6l2 3h4a2 2 0 0 1 2 2z" />
                      <circle cx="12" cy="13" r="4" />
                    </svg>
                  </button>
                </div>

                <div>
                  <h1 className="text-lg font-extrabold text-[#0F2942] leading-tight">
                    {userName}
                  </h1>
                  <p className="text-xs text-slate-500 mt-0.5">
                    Profil Utama SPUNTECT • Tersimpan Offline
                  </p>
                  <button
                    type="button"
                    onClick={() => photoInputRef.current && photoInputRef.current.click()}
                    className="text-[11px] font-bold text-[#0D9488] mt-1 hover:underline"
                  >
                    Ganti Foto Profil
                  </button>
                </div>
              </div>

              <form onSubmit={handleSaveName} className="space-y-1.5">
                <label className="block text-[10px] font-bold uppercase tracking-wider text-slate-500">
                  UBAH NAMA PENGGUNA
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="text"
                    value={draftName}
                    onChange={(e) => setDraftName(e.target.value)}
                    placeholder="Masukkan nama pengguna"
                    className="flex-1 bg-slate-50 border border-slate-200 rounded-xl px-3.5 py-2.5 text-sm font-semibold text-slate-800 focus:outline-none focus:border-[#0D9488] focus:bg-white"
                  />
                  <button
                    type="submit"
                    className="bg-[#0D9488] hover:bg-teal-700 text-white font-bold text-xs px-4 py-2.5 rounded-xl flex items-center gap-1.5 shadow-sm transition-colors"
                  >
                    <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                      <polyline points="17 21 17 13 7 13 7 21" />
                      <polyline points="7 3 7 8 15 8" />
                    </svg>
                    <span>Simpan</span>
                  </button>
                </div>
              </form>
            </section>

            {/* 2. Kartu ORANG TERDEKAT & KELUARGA */}
            <section className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200/70 space-y-3">
              <div className="flex items-start justify-between gap-2">
                <div>
                  <div className="flex items-center gap-1.5">
                    <svg className="w-4 h-4 text-[#0D9488]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                      <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                      <circle cx="9" cy="7" r="4" />
                      <path d="M23 21v-2a4 4 0 0 0-3-3.87" />
                      <path d="M16 3.13a4 4 0 0 1 0 7.75" />
                    </svg>
                    <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#0F2942]">
                      ORANG TERDEKAT & KELUARGA
                    </h2>
                  </div>
                  <p className="text-xs text-slate-500 mt-1 leading-relaxed">
                    Tambahkan anggota keluarga atau orang terdekat untuk berbagi ringkasan kesehatan gigi
                  </p>
                </div>

                <button
                  type="button"
                  onClick={() => setShowAddContactModal(true)}
                  title="Tambah Orang Terdekat"
                  className="w-8 h-8 rounded-full bg-[#0D9488] hover:bg-teal-700 text-white flex items-center justify-center flex-shrink-0 shadow-sm transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5">
                    <line x1="12" y1="5" x2="12" y2="19" />
                    <line x1="5" y1="12" x2="19" y2="12" />
                  </svg>
                </button>
              </div>

              {contacts.length === 0 ? (
                <div className="bg-slate-50 border border-slate-200/70 rounded-xl p-3 text-center text-xs text-slate-500">
                  Belum ada kontak terdaftar. Tekan tombol + di atas untuk menambahkan.
                </div>
              ) : (
                <div className="space-y-2">
                  {contacts.map((contact) => (
                    <div
                      key={contact.id}
                      className="bg-slate-50/80 border border-slate-200/80 rounded-xl p-3 flex items-center justify-between gap-2.5"
                    >
                      <div className="flex items-center gap-2.5">
                        <div className="w-9 h-9 rounded-full bg-teal-100 text-teal-800 font-extrabold text-xs flex items-center justify-center flex-shrink-0">
                          {getInitials(contact.nama)}
                        </div>
                        <div>
                          <p className="text-xs font-bold text-[#0F2942]">{contact.nama}</p>
                          <p className="text-[11px] text-slate-500">{contact.hubungan}</p>
                        </div>
                      </div>

                      <button
                        type="button"
                        onClick={() => handleDeleteContact(contact.id)}
                        title="Hapus Kontak"
                        className="p-1.5 text-slate-400 hover:text-rose-600 rounded-lg transition-colors"
                      >
                        <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                          <polyline points="3 6 5 6 21 6" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6m3 0V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                      </button>
                    </div>
                  ))}
                </div>
              )}
            </section>

            {/* 3. Kartu PENGATURAN PENGINGAT PINTAR */}
            <section className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200/70 space-y-3.5">
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-[#0D9488]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#0F2942]">
                  PENGATURAN PENGINGAT PINTAR
                </h2>
              </div>

              <div className="space-y-3 divide-y divide-slate-100">
                <div className="flex items-center justify-between gap-3 pt-1">
                  <div>
                    <p className="text-xs font-bold text-[#0F2942]">
                      Peringatan Otomatis Saat pH Asam
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                      Beri notifikasi saat tingkat keasaman mulut melewati batas aman
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={reminders.acidAlert}
                    onClick={() =>
                      setReminders((r) => ({ ...r, acidAlert: !r.acidAlert }))
                    }
                    className={`w-11 h-6 rounded-full transition-colors p-0.5 flex-shrink-0 ${
                      reminders.acidAlert ? 'bg-[#0D9488]' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                        reminders.acidAlert ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 pt-3">
                  <div>
                    <p className="text-xs font-bold text-[#0F2942]">
                      Pengingat Kumur Air Putih
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                      Ingatkan untuk membilas mulut setelah selesai sesi makan
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={reminders.rinseReminder}
                    onClick={() =>
                      setReminders((r) => ({ ...r, rinseReminder: !r.rinseReminder }))
                    }
                    className={`w-11 h-6 rounded-full transition-colors p-0.5 flex-shrink-0 ${
                      reminders.rinseReminder ? 'bg-[#0D9488]' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                        reminders.rinseReminder ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>

                <div className="flex items-center justify-between gap-3 pt-3">
                  <div>
                    <p className="text-xs font-bold text-[#0F2942]">
                      Ringkasan Mingguan ke Orang Terdekat
                    </p>
                    <p className="text-[11px] text-slate-500 mt-0.5 leading-snug">
                      Bagikan laporan skor perlindungan tiap minggu
                    </p>
                  </div>
                  <button
                    type="button"
                    role="switch"
                    aria-checked={reminders.weeklySummary}
                    onClick={() =>
                      setReminders((r) => ({ ...r, weeklySummary: !r.weeklySummary }))
                    }
                    className={`w-11 h-6 rounded-full transition-colors p-0.5 flex-shrink-0 ${
                      reminders.weeklySummary ? 'bg-[#0D9488]' : 'bg-slate-300'
                    }`}
                  >
                    <span
                      className={`block w-5 h-5 rounded-full bg-white shadow-sm transition-transform ${
                        reminders.weeklySummary ? 'translate-x-5' : 'translate-x-0'
                      }`}
                    />
                  </button>
                </div>
              </div>
            </section>

            {/* 4. Kartu STATUS PERANGKAT SENDOK */}
            <section className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200/70 space-y-3">
              <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#0F2942]">
                STATUS PERANGKAT SENDOK
              </h2>

              <div className="space-y-2">
                <div className="flex items-center justify-between bg-slate-50 rounded-xl px-3 py-2.5 border border-slate-100">
                  <span className="text-xs font-semibold text-slate-600">Sensor pH Utama</span>
                  <span className="text-xs font-bold text-teal-700 flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-teal-500"></span>
                    Terhubung & Siap
                  </span>
                </div>

                <div className="flex items-center justify-between bg-slate-50 rounded-xl px-3 py-2.5 border border-slate-100">
                  <span className="text-xs font-semibold text-slate-600">Status Baterai Sendok</span>
                  <span className="text-xs font-extrabold text-[#0F2942]">88%</span>
                </div>
              </div>

              {sensorCalibrationMsg && (
                <p className="text-[11px] font-semibold text-teal-700 bg-teal-50 border border-teal-200 rounded-lg px-3 py-1.5 text-center">
                  {sensorCalibrationMsg}
                </p>
              )}

              <button
                type="button"
                onClick={handleTestSensor}
                className="w-full py-2.5 px-4 rounded-xl border-2 border-[#0D9488] text-[#0D9488] hover:bg-teal-50 font-bold text-xs flex items-center justify-center gap-2 transition-colors"
              >
                <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <polyline points="23 4 23 10 17 10" />
                  <polyline points="1 20 1 14 7 14" />
                  <path d="M3.51 9a9 9 0 0 1 14.85-3.36L23 10M1 14l4.64 4.36A9 9 0 0 0 20.49 15" />
                </svg>
                <span>Uji Koneksi & Bilas Sensor</span>
              </button>
            </section>

            {/* 5. Kartu Paling Bawah PRIVASI & DATA */}
            <section className="space-y-2">
              <div className="flex items-center justify-between px-0.5">
                <h2 className="text-sm font-extrabold text-[#0F2942]">Privasi & Data</h2>
                <span className="text-xs font-semibold text-slate-500">
                  Tersimpan di perangkat
                </span>
              </div>

              <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200/70 space-y-3.5">
                <p className="text-xs text-slate-600 leading-relaxed">
                  Data riwayat pH dan profil hanya disimpan secara lokal di perangkat ini dan tidak dikirim ke server mana pun. Gunakan kunci layar perangkat untuk menjaga privasimu.
                </p>

                <button
                  type="button"
                  onClick={() => setShowDeleteModal(true)}
                  className="w-full py-2.5 px-4 rounded-xl border-2 border-rose-500 text-rose-600 hover:bg-rose-50 font-bold text-xs transition-colors"
                >
                  Hapus Semua Data
                </button>
              </div>
            </section>
          </>
        )}
      </main>

      {/* BOTTOM NAVIGATION (4 Outline Menu Icons) */}
      <nav className="fixed bottom-0 left-1/2 -translate-x-1/2 w-full max-w-md bg-white/95 backdrop-blur-md border-t border-slate-200/90 px-4 py-2 z-30">
        <div className="grid grid-cols-4 gap-1">
          {[
            {
              id: 'beranda',
              label: 'Beranda',
              icon: (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
                  <polyline points="9 22 9 12 15 12 15 22" />
                </svg>
              )
            },
            {
              id: 'live',
              label: 'Sesi Live',
              icon: (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />
                </svg>
              )
            },
            {
              id: 'tren',
              label: 'Tren',
              icon: (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <polyline points="23 6 13.5 15.5 8.5 10.5 1 18" />
                  <polyline points="17 6 23 6 23 12" />
                </svg>
              )
            },
            {
              id: 'profil',
              label: 'Profil',
              icon: (
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                  <circle cx="12" cy="7" r="4" />
                </svg>
              )
            }
          ].map((nav) => {
            const isActive = activeTab === nav.id;
            return (
              <button
                key={nav.id}
                type="button"
                onClick={() => setActiveTab(nav.id)}
                className={`flex flex-col items-center justify-center py-1.5 rounded-xl transition-colors ${
                  isActive
                    ? 'text-[#0D9488] font-bold bg-teal-50/70'
                    : 'text-slate-500 font-medium hover:text-slate-800'
                }`}
              >
                {nav.icon}
                <span className="text-[11px] mt-1">{nav.label}</span>
              </button>
            );
          })}
        </div>
      </nav>

      {/* MODAL: DETAIL KURVA LOG PAPARAN */}
      {selectedLogModal && (
        <div
          onClick={() => setSelectedLogModal(null)}
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-xl space-y-4"
          >
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-bold uppercase tracking-wider text-teal-700">
                  KURVA PEMULIHAN SALIVA
                </span>
                <h3 className="text-base font-extrabold text-[#0F2942]">
                  {selectedLogModal.kategori} • {selectedLogModal.waktu}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLogModal(null)}
                className="text-slate-400 hover:text-slate-700 p-1"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-slate-50 rounded-xl p-2 border border-slate-200/70">
                <p className="text-[10px] text-slate-400 font-bold">pH Terdeteksi</p>
                <p className="text-sm font-extrabold text-amber-600 mt-0.5">
                  {selectedLogModal.phTerdeteksi}
                </p>
              </div>
              <div className="bg-slate-50 rounded-xl p-2 border border-slate-200/70">
                <p className="text-[10px] text-slate-400 font-bold">Durasi Pulih</p>
                <p className="text-sm font-extrabold text-[#0F2942] mt-0.5">
                  {selectedLogModal.pulih}
                </p>
              </div>
              <div className="bg-teal-50 rounded-xl p-2 border border-teal-200/70">
                <p className="text-[10px] text-teal-700 font-bold">Skor Sesi</p>
                <p className="text-sm font-extrabold text-teal-700 mt-0.5">
                  {selectedLogModal.skor}/100
                </p>
              </div>
            </div>

            <div className="space-y-1.5">
              <p className="text-[11px] font-bold text-slate-500">
                Perubahan pH Saliva (Sebelum hingga 30 Menit Pascakonsumsi)
              </p>
              <div className="grid grid-cols-5 gap-1.5">
                {selectedLogModal.kurva.map((pt, i) => (
                  <div key={i} className="bg-slate-50 border border-slate-200 rounded-lg p-2 text-center">
                    <p className="text-[9px] font-semibold text-slate-400">{pt.label}</p>
                    <p
                      className={`text-xs font-extrabold mt-0.5 ${
                        pt.ph < 5.5 ? 'text-amber-600' : 'text-teal-700'
                      }`}
                    >
                      {pt.ph}
                    </p>
                  </div>
                ))}
              </div>
            </div>

            <button
              type="button"
              onClick={() => setSelectedLogModal(null)}
              className="w-full py-2.5 rounded-xl bg-[#0D9488] text-white font-bold text-xs"
            >
              Tutup Ringkasan
            </button>
          </div>
        </div>
      )}

      {/* MODAL: TAMBAH ORANG TERDEKAT */}
      {showAddContactModal && (
        <div
          onClick={() => setShowAddContactModal(false)}
          className="fixed inset-0 z-50 bg-slate-900/50 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <form
            onClick={(e) => e.stopPropagation()}
            onSubmit={handleAddContact}
            className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-xl space-y-4"
          >
            <div className="flex items-center justify-between">
              <h3 className="text-sm font-extrabold text-[#0F2942]">
                Tambah Orang Terdekat
              </h3>
              <button
                type="button"
                onClick={() => setShowAddContactModal(false)}
                className="text-slate-400 hover:text-slate-700"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            <div className="space-y-3">
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Nama Lengkap
                </label>
                <input
                  type="text"
                  required
                  value={newContactName}
                  onChange={(e) => setNewContactName(e.target.value)}
                  placeholder="Contoh: Siti Aminah"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:border-[#0D9488]"
                />
              </div>
              <div>
                <label className="block text-[11px] font-bold text-slate-600 mb-1">
                  Hubungan
                </label>
                <input
                  type="text"
                  required
                  value={newContactRelation}
                  onChange={(e) => setNewContactRelation(e.target.value)}
                  placeholder="Contoh: Ibu / Keluarga / Pasangan"
                  className="w-full bg-slate-50 border border-slate-200 rounded-xl px-3 py-2 text-xs font-semibold focus:outline-none focus:border-[#0D9488]"
                />
              </div>
            </div>

            <div className="flex items-center gap-2 pt-1">
              <button
                type="button"
                onClick={() => setShowAddContactModal(false)}
                className="flex-1 py-2.5 rounded-xl bg-slate-100 text-slate-700 font-bold text-xs"
              >
                Batal
              </button>
              <button
                type="submit"
                className="flex-1 py-2.5 rounded-xl bg-[#0D9488] text-white font-bold text-xs"
              >
                Simpan Kontak
              </button>
            </div>
          </form>
        </div>
      )}

      {/* MODAL KONFIRMASI: HAPUS SEMUA DATA */}
      {showDeleteModal && (
        <div
          onClick={() => setShowDeleteModal(false)}
          className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-2xl max-w-sm w-full p-5 shadow-2xl space-y-4 text-center"
          >
            <div className="w-12 h-12 rounded-full bg-rose-100 text-rose-600 flex items-center justify-center mx-auto">
              <svg className="w-6 h-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                <path d="M10.29 3.86L1.82 18a2 2 0 0 0 1.71 3h16.94a2 2 0 0 0 1.71-3L13.71 3.86a2 2 0 0 0-3.42 0z" />
                <line x1="12" y1="9" x2="12" y2="13" />
                <line x1="12" y1="17" x2="12.01" y2="17" />
              </svg>
            </div>

            <div className="space-y-1.5">
              <h3 className="text-base font-extrabold text-[#0F2942]">
                Yakin ingin menghapus semua data?
              </h3>
              <p className="text-xs text-slate-600 leading-relaxed">
                Yakin ingin menghapus semua data? Seluruh riwayat skor pH dan profil akan terhapus permanen dan tidak dapat dikembalikan.
              </p>
            </div>

            <div className="flex items-center gap-2.5 pt-1">
              <button
                type="button"
                onClick={() => setShowDeleteModal(false)}
                className="flex-1 py-2.5 px-3 rounded-xl bg-slate-200 hover:bg-slate-300 text-slate-800 font-bold text-xs transition-colors"
              >
                Batal
              </button>
              <button
                type="button"
                onClick={handleConfirmDeleteAll}
                className="flex-1 py-2.5 px-3 rounded-xl bg-rose-600 hover:bg-rose-700 text-white font-bold text-xs transition-colors"
              >
                Ya, Hapus Data
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
