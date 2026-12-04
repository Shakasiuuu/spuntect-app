import React, { useState, useRef, useEffect } from 'react';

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
      { label: 'Awal', ph: 6.8, ket: 'Saliva normal sebelum makan' },
      { label: '0 mnt', ph: 5.1, ket: 'Paparan asam terdeteksi (di bawah pH 5.5)' },
      { label: '5 mnt', ph: 5.4, ket: 'Fase penyangga saliva mulai bekerja' },
      { label: '15 mnt', ph: 6.1, ket: 'pH kembali ke zona aman email gigi' },
      { label: '30 mnt', ph: 6.7, ket: 'Pemulihan optimal tercapai' }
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
      { label: 'Awal', ph: 6.85, ket: 'Saliva normal sebelum makan' },
      { label: '0 mnt', ph: 6.4, ket: 'Asupan netral, aman bagi email gigi' },
      { label: '5 mnt', ph: 6.6, ket: 'Stabilitas pH terjaga baik' },
      { label: '15 mnt', ph: 6.8, ket: 'Kembali mendekati baseline awal' },
      { label: '30 mnt', ph: 6.85, ket: 'Kondisi rongga mulut optimal' }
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
      { label: 'Awal', ph: 6.75, ket: 'Saliva normal sebelum makan' },
      { label: '0 mnt', ph: 3.4, ket: 'Keasaman tinggi terdeteksi di cekungan' },
      { label: '5 mnt', ph: 4.3, ket: 'Masih dalam zona demineralisasi' },
      { label: '15 mnt', ph: 5.2, ket: 'Mendekati batas aman setelah berkumur' },
      { label: '30 mnt', ph: 6.5, ket: 'pH pulih ke zona aman' }
    ]
  }
];

const INITIAL_CONTACTS = [
  { id: 1, nama: 'Siti Aminah', hubungan: 'Ibu / Keluarga' },
  { id: 2, nama: 'Budi Santoso', hubungan: 'Pasangan' }
];

const TREND_DATASETS = {
  '7H': [
    { day: 'H-6', date: '28 Nov', score: 58, avgPh: '4.8', sessions: 3 },
    { day: 'H-5', date: '29 Nov', score: 53, avgPh: '4.6', sessions: 4 },
    { day: 'H-4', date: '30 Nov', score: 64, avgPh: '5.1', sessions: 3 },
    { day: 'H-3', date: '01 Des', score: 49, avgPh: '4.4', sessions: 4 },
    { day: 'H-2', date: '02 Des', score: 71, avgPh: '5.4', sessions: 3 },
    { day: 'H-1', date: '03 Des', score: 83, avgPh: '6.1', sessions: 2 },
    { day: 'Hari ini', date: '04 Des', score: 74, avgPh: '5.1', sessions: 3 }
  ],
  '14H': [
    { day: 'H-13', date: '21 Nov', score: 60, avgPh: '4.9', sessions: 3 },
    { day: 'H-11', date: '23 Nov', score: 65, avgPh: '5.2', sessions: 3 },
    { day: 'H-9', date: '25 Nov', score: 62, avgPh: '5.0', sessions: 4 },
    { day: 'H-7', date: '27 Nov', score: 69, avgPh: '5.4', sessions: 3 },
    { day: 'H-5', date: '29 Nov', score: 53, avgPh: '4.6', sessions: 4 },
    { day: 'H-3', date: '01 Des', score: 49, avgPh: '4.4', sessions: 4 },
    { day: 'H-1', date: '03 Des', score: 83, avgPh: '6.1', sessions: 2 },
    { day: 'Hari ini', date: '04 Des', score: 74, avgPh: '5.1', sessions: 3 }
  ],
  '30H': [
    { day: 'Mg 1', date: '05–11 Nov', score: 56, avgPh: '4.7', sessions: 21 },
    { day: 'Mg 2', date: '12–18 Nov', score: 63, avgPh: '5.1', sessions: 19 },
    { day: 'Mg 3', date: '19–25 Nov', score: 68, avgPh: '5.3', sessions: 20 },
    { day: 'Mg 4', date: '26 Nov–02 Des', score: 72, avgPh: '5.6', sessions: 18 },
    { day: 'Saat Ini', date: '03–04 Des', score: 78, avgPh: '5.8', sessions: 5 }
  ]
};

function getRealtimeGreeting() {
  const hour = new Date().getHours();
  if (hour >= 4 && hour < 11) return 'Selamat pagi';
  if (hour >= 11 && hour < 15) return 'Selamat siang';
  if (hour >= 15 && hour < 18) return 'Selamat sore';
  return 'Selamat malam';
}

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

function OralShieldHero3D({ score, phValue, isPreviewSafe, onTogglePreview }) {
  const effectiveSafe = isPreviewSafe !== null ? isPreviewSafe : score >= 75;
  const displayScore = isPreviewSafe !== null ? (isPreviewSafe ? 88 : 74) : score;
  const displayPh = isPreviewSafe !== null ? (isPreviewSafe ? '6.6' : '5.1') : phValue;

  const radius = 44;
  const circumference = 2 * Math.PI * radius;
  const progress = Math.min(Math.max(displayScore, 0), 100);
  const strokeDashoffset = circumference - (progress / 100) * circumference;

  return (
    <div
      onClick={onTogglePreview}
      title="Ketuk untuk simulasi tameng pelindung pH Aman vs Waspada"
      className={`rounded-2xl p-3.5 border transition-all duration-500 cursor-pointer select-none relative overflow-hidden ${
        effectiveSafe
          ? 'bg-gradient-to-br from-emerald-50/90 via-teal-50/70 to-white border-teal-200/90 shadow-sm'
          : 'bg-gradient-to-br from-amber-50/90 via-orange-50/60 to-white border-amber-200/90 shadow-sm'
      }`}
    >
      <div className="flex items-center justify-between gap-3">
        {/* Left: 3D Radial Gauge + Glossy 3D Tooth Shield */}
        <div className="relative w-28 h-28 flex items-center justify-center flex-shrink-0">
          {/* Outer 3D Ambient Glow */}
          <div
            className={`absolute inset-2 rounded-full blur-md transition-colors duration-500 ${
              effectiveSafe ? 'bg-teal-400/30' : 'bg-amber-400/35'
            }`}
          />

          <svg viewBox="0 0 112 112" className="w-28 h-28 relative z-10 overflow-visible">
            <defs>
              {/* 3D Gauge Ring Gradient */}
              <linearGradient id="shieldRingGrad" x1="0%" y1="0%" x2="100%" y2="100%">
                <stop offset="0%" stopColor={effectiveSafe ? '#2DD4BF' : '#FBBF24'} />
                <stop offset="55%" stopColor={effectiveSafe ? '#0D9488' : '#F59E0B'} />
                <stop offset="100%" stopColor={effectiveSafe ? '#0F766E' : '#D97706'} />
              </linearGradient>

              {/* 3D Protective Dome Shield Gradient */}
              <radialGradient id="domeShieldGrad" cx="35%" cy="30%" r="65%">
                <stop offset="0%" stopColor="#FFFFFF" stopOpacity="0.9" />
                <stop offset="45%" stopColor={effectiveSafe ? '#99F6E4' : '#FDE68A'} stopOpacity="0.55" />
                <stop offset="100%" stopColor={effectiveSafe ? '#0D9488' : '#D97706'} stopOpacity="0.35" />
              </radialGradient>

              {/* 3D Glossy Tooth Enamel Gradient */}
              <linearGradient id="tooth3DGrad" x1="20%" y1="10%" x2="85%" y2="90%">
                <stop offset="0%" stopColor="#FFFFFF" />
                <stop offset="65%" stopColor="#F1F5F9" />
                <stop offset="100%" stopColor="#CBD5E1" />
              </linearGradient>

              <filter id="soft3DShadow" x="-20%" y="-20%" width="140%" height="140%">
                <feDropShadow
                  dx="0"
                  dy="4"
                  stdDeviation="3"
                  floodColor={effectiveSafe ? '#0F766E' : '#B45309'}
                  floodOpacity="0.28"
                />
              </filter>
            </defs>

            {/* Track Circle */}
            <circle
              cx="56"
              cy="56"
              r={radius}
              fill="url(#domeShieldGrad)"
              stroke={effectiveSafe ? '#CCFBF1' : '#FEF3C7'}
              strokeWidth="8"
            />

            {/* 3D Progress Ring */}
            <circle
              cx="56"
              cy="56"
              r={radius}
              fill="none"
              stroke="url(#shieldRingGrad)"
              strokeWidth="8.5"
              strokeLinecap="round"
              strokeDasharray={circumference}
              strokeDashoffset={strokeDashoffset}
              transform="rotate(-90 56 56)"
              style={{ transition: 'stroke-dashoffset 0.6s cubic-bezier(0.22, 1, 0.36, 1)' }}
            />

            {/* 3D Protective Shield Aura Ring */}
            <circle
              cx="56"
              cy="56"
              r="34"
              fill="none"
              stroke={effectiveSafe ? '#14B8A6' : '#F59E0B'}
              strokeWidth="1.5"
              strokeDasharray="3 3"
              opacity="0.7"
            />

            {/* 3D Glossy Tooth Sculpture */}
            <g filter="url(#soft3DShadow)">
              <path
                d="M41 36C33.5 36 30 42.5 31 50.5C32 58 35 63.5 36.8 71C38.2 77 40.5 80.5 44 80.5C47.5 80.5 49.5 74 51.2 67.5C52.6 62.5 54 61 56 61C58 61 59.4 62.5 60.8 67.5C62.5 74 64.5 80.5 68 80.5C71.5 80.5 73.8 77 75.2 71C77 63.5 80 58 81 50.5C82 42.5 78.5 36 71 36C65.5 36 60.8 39 56 39C51.2 39 46.5 36 41 36Z"
                fill="url(#tooth3DGrad)"
                stroke={effectiveSafe ? '#0F766E' : '#B45309'}
                strokeWidth="1.8"
                strokeLinejoin="round"
              />
              {/* 3D Specular Highlight on Tooth */}
              <path
                d="M36.5 43C36 46 36.5 49.5 37.5 52"
                stroke="#FFFFFF"
                strokeWidth="2.6"
                strokeLinecap="round"
                opacity="0.95"
              />
              {/* Cute Friendly Eyes & Smile */}
              <circle cx="49.5" cy="49" r="1.6" fill="#0F2942" />
              <circle cx="62.5" cy="49" r="1.6" fill="#0F2942" />
              <path
                d="M52.5 53.5C54 55.2 58 55.2 59.5 53.5"
                stroke={effectiveSafe ? '#0D9488' : '#D97706'}
                strokeWidth="2"
                strokeLinecap="round"
              />
            </g>

            {/* Floating 3D Shield Badge on Bottom Right of Gauge */}
            <g transform="translate(74, 72)">
              <circle
                cx="13"
                cy="13"
                r="13"
                fill={effectiveSafe ? '#0D9488' : '#F59E0B'}
                stroke="#FFFFFF"
                strokeWidth="2.5"
              />
              {effectiveSafe ? (
                <path
                  d="M8.5 13.2L11.5 16.2L17.8 9.8"
                  stroke="#FFFFFF"
                  strokeWidth="2.3"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              ) : (
                <path
                  d="M13 8.2V13.8M13 17.2H13.01"
                  stroke="#FFFFFF"
                  strokeWidth="2.4"
                  strokeLinecap="round"
                />
              )}
            </g>
          </svg>
        </div>

        {/* Right: Instant Visual Readout */}
        <div className="flex-1 space-y-1.5">
          <div className="flex items-center justify-between">
            <span className="text-[10px] font-extrabold uppercase tracking-wider text-slate-500">
              TAMENG PROTEKSI ORAL
            </span>
            <span
              className={`text-[10px] font-extrabold px-2 py-0.5 rounded-full ${
                effectiveSafe
                  ? 'bg-teal-600 text-white'
                  : 'bg-amber-500 text-white'
              }`}
            >
              {effectiveSafe ? 'ZONA AMAN' : 'WASPADA ASAM'}
            </span>
          </div>

          <div className="flex items-baseline gap-2">
            <span
              className={`text-3xl font-extrabold tracking-tight ${
                effectiveSafe ? 'text-teal-700' : 'text-amber-600'
              }`}
            >
              {displayScore}
              <span className="text-xs font-bold text-slate-400">/100</span>
            </span>
            <span className="text-xs font-extrabold text-[#0F2942] bg-white/90 border border-slate-200 px-2 py-0.5 rounded-lg">
              pH {displayPh}
            </span>
          </div>

          <p className="text-[11px] text-slate-600 leading-snug">
            {effectiveSafe
              ? 'Lapisan pelindung email optimal. pH rongga mulut berada pada rentang netral.'
              : 'Tameng pelindung melemah sementara akibat paparan asam di bawah pH 5.5.'}
          </p>

          <p className="text-[10px] font-semibold text-teal-700/80 pt-0.5">
            Ketuk visual 3D untuk pratinjau kondisi tameng
          </p>
        </div>
      </div>
    </div>
  );
}

export default function App() {
  const [activeTab, setActiveTab] = useState('beranda');
  const [customLogo, setCustomLogo] = useState(null);
  const logoInputRef = useRef(null);

  // Real-time Greeting State
  const [greeting, setGreeting] = useState(getRealtimeGreeting());

  // 3D Hero Shield Preview State (null = auto from latest log, true = Safe preview, false = Warning preview)
  const [heroShieldPreview, setHeroShieldPreview] = useState(null);

  // Profil & User State
  const [userName, setUserName] = useState('Ahmad');
  const [draftName, setDraftName] = useState('Ahmad');
  const [profilePhoto, setProfilePhoto] = useState(null);
  const photoInputRef = useRef(null);
  const [saveToast, setSaveToast] = useState('');

  // Logs & Interactive Recovery Curve Modal State
  const [logs, setLogs] = useState(INITIAL_LOGS);
  const [selectedLogModal, setSelectedLogModal] = useState(null);
  const [activeCurvePointIdx, setActiveCurvePointIdx] = useState(1);

  // Sesi Live Automated Sensor State
  const [livePhase, setLivePhase] = useState('detected'); // 'waiting' | 'detected'
  const [sensorCalibrationMsg, setSensorCalibrationMsg] = useState('');

  // Tren - Interactive Range & Point Selection State
  const [trendRange, setTrendRange] = useState('7H'); // '7H' | '14H' | '30H'
  const [selectedTrendIdx, setSelectedTrendIdx] = useState(6);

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

  // Profil - Smart Notifications Toggles
  const [reminders, setReminders] = useState({
    acidAlert: true,
    rinseReminder: true,
    weeklySummary: false
  });

  // Profil - Delete Confirmation Modal
  const [showDeleteModal, setShowDeleteModal] = useState(false);

  useEffect(() => {
    const interval = setInterval(() => {
      setGreeting(getRealtimeGreeting());
    }, 60000);
    return () => clearInterval(interval);
  }, []);

  const currentTrendPoints = TREND_DATASETS[trendRange] || TREND_DATASETS['7H'];
  const safeSelectedTrendIdx =
    selectedTrendIdx < currentTrendPoints.length
      ? selectedTrendIdx
      : currentTrendPoints.length - 1;
  const activeTrendPoint = currentTrendPoints[safeSelectedTrendIdx];

  const handleSelectTrendRange = (rangeKey) => {
    setTrendRange(rangeKey);
    const nextArr = TREND_DATASETS[rangeKey];
    setSelectedTrendIdx(nextArr.length - 1);
  };

  const openLogCurveModal = (item) => {
    setSelectedLogModal(item);
    setActiveCurvePointIdx(1); // Highlight peak exposure point by default
  };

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

  const latestScore = logs.length > 0 ? logs[0].skor : 74;
  const latestPh = logs.length > 0 ? logs[0].phTerdeteksi : '5.1';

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
            {/* Ringkasan Kesehatan Oral Card + 3D Data Hero */}
            <section className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200/70 space-y-3.5">
              <div>
                <p className="text-[10px] font-bold tracking-wider uppercase text-teal-700">
                  RINGKASAN KESEHATAN ORAL
                </p>
                <h1 className="text-[20px] font-extrabold text-[#0F2942] mt-0.5 leading-snug">
                  {greeting}, {userName}.
                </h1>
                <p className="text-xs text-slate-500 mt-0.5">
                  {logs.length} sesi konsumsi tercatat • Pemantauan otomatis aktif
                </p>
              </div>

              {/* 3D Data Hero: Visualisasi Interaktif Tameng pH Rongga Mulut */}
              <OralShieldHero3D
                score={latestScore}
                phValue={latestPh}
                isPreviewSafe={heroShieldPreview}
                onTogglePreview={() =>
                  setHeroShieldPreview((prev) =>
                    prev === null ? true : prev === true ? false : null
                  )
                }
              />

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
                <span className="text-[11px] font-medium text-teal-700">
                  Ketuk kartu untuk grafik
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
                        onClick={() => openLogCurveModal(item)}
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
                <span>EVALUASI POLA PAPARAN BERKALA</span>
              </div>
              <p className="text-xs text-amber-950/90 leading-relaxed">
                Skor perlindungan gigi membaik <strong className="font-bold">+25 poin</strong> dibanding 3 hari lalu. Pertahankan kebiasaan berkumur air putih setelah konsumsi makanan atau minuman asam.
              </p>
            </section>

            {/* Tren Skor Perlindungan (Interaktif & Multi-Rentang Waktu) */}
            <section className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200/70 space-y-3">
              <div className="flex items-center justify-between gap-2">
                <div>
                  <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#0F2942]">
                    TREN SKOR PERLINDUNGAN
                  </h2>
                  <p className="text-[10px] text-slate-400 mt-0.5">
                    Ketuk titik pada grafik untuk detail harian
                  </p>
                </div>
                <span className="text-[10px] font-bold bg-rose-50 text-rose-600 border border-rose-200 px-2.5 py-0.5 rounded-full flex-shrink-0">
                  Target Aman ≥ 75
                </span>
              </div>

              {/* Filter Rentang Waktu: 7 Hari, 14 Hari, 30 Hari */}
              <div className="flex items-center justify-between bg-slate-100 p-1 rounded-xl">
                {[
                  { id: '7H', label: '7 Hari' },
                  { id: '14H', label: '14 Hari' },
                  { id: '30H', label: '30 Hari' }
                ].map((tab) => {
                  const active = trendRange === tab.id;
                  return (
                    <button
                      key={tab.id}
                      type="button"
                      onClick={() => handleSelectTrendRange(tab.id)}
                      className={`flex-1 py-1.5 text-[11px] font-bold rounded-lg transition-all ${
                        active
                          ? 'bg-white text-[#0D9488] shadow-xs'
                          : 'text-slate-500 hover:text-slate-800'
                      }`}
                    >
                      {tab.label}
                    </button>
                  );
                })}
              </div>

              {/* Interactive SVG Area + Line Chart */}
              <div className="pt-2">
                <svg viewBox="0 0 320 150" className="w-full h-40 overflow-visible">
                  <defs>
                    <linearGradient id="trendAreaGrad" x1="0" y1="0" x2="0" y2="1">
                      <stop offset="0%" stopColor="#0D9488" stopOpacity="0.24" />
                      <stop offset="100%" stopColor="#0D9488" stopOpacity="0.0" />
                    </linearGradient>
                  </defs>

                  {/* Horizontal Grid Lines */}
                  <line x1="28" y1="22" x2="305" y2="22" stroke="#E2E8F0" strokeWidth="1" />
                  <line x1="28" y1="62" x2="305" y2="62" stroke="#E2E8F0" strokeWidth="1" />
                  <line x1="28" y1="102" x2="305" y2="102" stroke="#E2E8F0" strokeWidth="1" />

                  {/* Target Aman Line at 75 */}
                  <line
                    x1="28"
                    y1="32"
                    x2="305"
                    y2="32"
                    stroke="#F43F5E"
                    strokeWidth="1.5"
                    strokeDasharray="4 4"
                  />

                  {/* Y-Axis Labels */}
                  <text x="18" y="26" textAnchor="end" fontSize="10" fill="#94A3B8" fontWeight="600">80</text>
                  <text x="18" y="66" textAnchor="end" fontSize="10" fill="#94A3B8" fontWeight="600">60</text>
                  <text x="18" y="106" textAnchor="end" fontSize="10" fill="#94A3B8" fontWeight="600">40</text>

                  {(() => {
                    const count = currentTrendPoints.length;
                    const startX = 38;
                    const endX = 296;
                    const stepX = count > 1 ? (endX - startX) / (count - 1) : 0;

                    const points = currentTrendPoints.map((d, i) => {
                      const x = startX + i * stepX;
                      const clampedScore = Math.max(40, Math.min(90, d.score));
                      const y = 102 - ((clampedScore - 40) / 40) * 80;
                      return { x, y, ...d };
                    });

                    const pathD = points
                      .map((p, i) => `${i === 0 ? 'M' : 'L'} ${p.x} ${p.y}`)
                      .join(' ');
                    const areaD = `${pathD} L ${points[points.length - 1].x} 102 L ${points[0].x} 102 Z`;

                    const activePt = points[safeSelectedTrendIdx];

                    return (
                      <>
                        {/* Soft Gradient Area Under Curve */}
                        <path d={areaD} fill="url(#trendAreaGrad)" />

                        {/* Vertical Guide Line for Selected Point */}
                        {activePt && (
                          <line
                            x1={activePt.x}
                            y1={activePt.y}
                            x2={activePt.x}
                            y2="106"
                            stroke="#0D9488"
                            strokeWidth="1.5"
                            strokeDasharray="2 2"
                          />
                        )}

                        {/* Smooth Connecting Line */}
                        <path
                          d={pathD}
                          fill="none"
                          stroke="#0D9488"
                          strokeWidth="3"
                          strokeLinecap="round"
                          strokeLinejoin="round"
                        />

                        {/* Interactive Clickable Points */}
                        {points.map((p, idx) => {
                          const isSelected = idx === safeSelectedTrendIdx;
                          const dotColor =
                            p.score >= 75 ? '#0D9488' : p.score >= 60 ? '#D97706' : '#E11D48';
                          return (
                            <g
                              key={idx}
                              onClick={() => setSelectedTrendIdx(idx)}
                              className="cursor-pointer"
                            >
                              {/* Invisible larger tap target */}
                              <circle cx={p.x} cy={p.y} r="14" fill="transparent" />

                              {isSelected && (
                                <circle
                                  cx={p.x}
                                  cy={p.y}
                                  r="10"
                                  fill={dotColor}
                                  fillOpacity="0.2"
                                />
                              )}

                              <circle
                                cx={p.x}
                                cy={p.y}
                                r={isSelected ? 6.5 : 4.5}
                                fill={dotColor}
                                stroke="#FFFFFF"
                                strokeWidth="2.2"
                              />

                              {/* Score pill floating above selected point */}
                              {isSelected && (
                                <g transform={`translate(${p.x}, ${Math.max(12, p.y - 14)})`}>
                                  <rect
                                    x="-15"
                                    y="-10"
                                    width="30"
                                    height="15"
                                    rx="5"
                                    fill="#0F2942"
                                  />
                                  <text
                                    x="0"
                                    y="0.5"
                                    textAnchor="middle"
                                    fontSize="9"
                                    fill="#FFFFFF"
                                    fontWeight="800"
                                  >
                                    {p.score}
                                  </text>
                                </g>
                              )}

                              <text
                                x={p.x}
                                y="128"
                                textAnchor="middle"
                                fontSize="9.5"
                                fill={isSelected ? '#0D9488' : '#64748B'}
                                fontWeight={isSelected ? '800' : '600'}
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

              {/* Interactive Selected Day Summary Box */}
              {activeTrendPoint && (
                <div className="bg-slate-50 border border-slate-200/80 rounded-xl p-3 space-y-1.5 transition-all">
                  <div className="flex items-center justify-between">
                    <div>
                      <span className="text-xs font-extrabold text-[#0F2942]">
                        {activeTrendPoint.day}
                      </span>
                      <span className="text-[11px] text-slate-400 ml-1.5">
                        ({activeTrendPoint.date})
                      </span>
                    </div>
                    <span
                      className={`text-xs font-extrabold ${
                        activeTrendPoint.score >= 75
                          ? 'text-teal-700'
                          : activeTrendPoint.score >= 60
                          ? 'text-amber-600'
                          : 'text-rose-600'
                      }`}
                    >
                      Skor {activeTrendPoint.score}/100 (
                      {activeTrendPoint.score >= 75
                        ? 'Aman'
                        : activeTrendPoint.score >= 60
                        ? 'Waspada'
                        : 'Perlu Jaga'}
                      )
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-[11px] text-slate-500 pt-1 border-t border-slate-200/70">
                    <span>
                      Rata-rata pH Paparan: <strong className="text-slate-700">{activeTrendPoint.avgPh}</strong>
                    </span>
                    <span>
                      Total Sesi: <strong className="text-slate-700">{activeTrendPoint.sessions}x</strong>
                    </span>
                  </div>
                </div>
              )}
            </section>

            {/* MODUL: MISI PERLINDUNGAN GIGI */}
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

            {/* 3. Kartu PENGATURAN NOTIFIKASI */}
            <section className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200/70 space-y-3.5">
              <div className="flex items-center gap-1.5">
                <svg className="w-4 h-4 text-[#0D9488]" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
                  <path d="M13.73 21a2 2 0 0 1-3.46 0" />
                </svg>
                <h2 className="text-xs font-extrabold uppercase tracking-wider text-[#0F2942]">
                  PENGATURAN NOTIFIKASI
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

      {/* MODAL: INTERACTIVE GRAPH KURVA PEMULIHAN SALIVA */}
      {selectedLogModal && (
        <div
          onClick={() => setSelectedLogModal(null)}
          className="fixed inset-0 z-50 bg-slate-900/55 backdrop-blur-sm flex items-center justify-center p-4"
        >
          <div
            onClick={(e) => e.stopPropagation()}
            className="bg-white rounded-3xl max-w-sm w-full p-5 shadow-2xl space-y-4"
          >
            {/* Modal Header */}
            <div className="flex items-start justify-between">
              <div>
                <span className="text-[10px] font-extrabold uppercase tracking-wider text-teal-700">
                  KURVA PEMULIHAN SALIVA
                </span>
                <h3 className="text-base font-extrabold text-[#0F2942] mt-0.5">
                  {selectedLogModal.kategori} • {selectedLogModal.waktu}
                </h3>
              </div>
              <button
                type="button"
                onClick={() => setSelectedLogModal(null)}
                className="text-slate-400 hover:text-slate-700 p-1 rounded-full hover:bg-slate-100"
              >
                <svg className="w-5 h-5" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
              </button>
            </div>

            {/* 3 Highlight Metrics */}
            <div className="grid grid-cols-3 gap-2 text-center">
              <div className="bg-slate-50 rounded-xl p-2.5 border border-slate-200/70">
                <p className="text-[10px] text-slate-400 font-bold">pH Terdeteksi</p>
                <p
                  className={`text-sm font-extrabold mt-0.5 ${
                    parseFloat(selectedLogModal.phTerdeteksi) < 5.5
                      ? 'text-amber-600'
                      : 'text-teal-700'
                  }`}
                >
                  {selectedLogModal.phTerdeteksi}
                </p>
              </div>
              <div className="bg-slate-50 rounded-xl p-2.5 border border-slate-200/70">
                <p className="text-[10px] text-slate-400 font-bold">Durasi Pulih</p>
                <p className="text-sm font-extrabold text-[#0F2942] mt-0.5">
                  {selectedLogModal.pulih}
                </p>
              </div>
              <div className="bg-teal-50/80 rounded-xl p-2.5 border border-teal-200/80">
                <p className="text-[10px] text-teal-700 font-bold">Skor Sesi</p>
                <p className="text-sm font-extrabold text-teal-700 mt-0.5">
                  {selectedLogModal.skor}/100
                </p>
              </div>
            </div>

            {/* Interactive SVG Recovery Curve Chart */}
            <div className="bg-slate-50/90 border border-slate-200/80 rounded-2xl p-3.5 space-y-2">
              <div className="flex items-center justify-between">
                <p className="text-[11px] font-bold text-slate-600">
                  Grafik Dinamika pH (Ketuk Titik)
                </p>
                <span className="text-[10px] font-bold text-rose-500">
                  Batas Kritis pH 5.5
                </span>
              </div>

              <svg viewBox="0 0 300 135" className="w-full h-36 overflow-visible">
                <defs>
                  <linearGradient id="recoveryCurveFill" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#0D9488" stopOpacity="0.28" />
                    <stop offset="100%" stopColor="#0D9488" stopOpacity="0.02" />
                  </linearGradient>
                </defs>

                {/* Horizontal Gridlines (pH 7.0, 5.5, 4.0) */}
                <line x1="28" y1="20" x2="288" y2="20" stroke="#E2E8F0" strokeWidth="1" />
                <line
                  x1="28"
                  y1="57.5"
                  x2="288"
                  y2="57.5"
                  stroke="#F43F5E"
                  strokeWidth="1.4"
                  strokeDasharray="4 3"
                />
                <line x1="28" y1="95" x2="288" y2="95" stroke="#E2E8F0" strokeWidth="1" />

                <text x="22" y="23" textAnchor="end" fontSize="9.5" fill="#94A3B8" fontWeight="700">7.0</text>
                <text x="22" y="60.5" textAnchor="end" fontSize="9.5" fill="#F43F5E" fontWeight="700">5.5</text>
                <text x="22" y="98" textAnchor="end" fontSize="9.5" fill="#94A3B8" fontWeight="700">4.0</text>

                {(() => {
                  const pts = selectedLogModal.kurva.map((item, idx) => {
                    const x = 40 + idx * 60;
                    const clampedPh = Math.max(3.2, Math.min(7.2, item.ph));
                    // Map pH 4.0 -> y=95, pH 7.0 -> y=20 (25px per 1.0 pH)
                    const y = 95 - (clampedPh - 4.0) * 25;
                    return { x, y, ...item };
                  });

                  // Smooth cubic bezier path
                  let smoothPath = `M ${pts[0].x} ${pts[0].y}`;
                  for (let i = 0; i < pts.length - 1; i++) {
                    const xc = (pts[i].x + pts[i + 1].x) / 2;
                    smoothPath += ` C ${xc} ${pts[i].y}, ${xc} ${pts[i + 1].y}, ${pts[i + 1].x} ${pts[i + 1].y}`;
                  }
                  const areaPath = `${smoothPath} L ${pts[pts.length - 1].x} 102 L ${pts[0].x} 102 Z`;

                  return (
                    <>
                      <path d={areaPath} fill="url(#recoveryCurveFill)" />
                      <path
                        d={smoothPath}
                        fill="none"
                        stroke="#0D9488"
                        strokeWidth="3"
                        strokeLinecap="round"
                      />

                      {pts.map((pt, i) => {
                        const isSelected = i === activeCurvePointIdx;
                        const isAcidic = pt.ph < 5.5;
                        const color = isAcidic ? '#D97706' : '#0D9488';

                        return (
                          <g
                            key={i}
                            onClick={() => setActiveCurvePointIdx(i)}
                            className="cursor-pointer"
                          >
                            <circle cx={pt.x} cy={pt.y} r="14" fill="transparent" />
                            {isSelected && (
                              <circle
                                cx={pt.x}
                                cy={pt.y}
                                r="10"
                                fill={color}
                                fillOpacity="0.22"
                              />
                            )}
                            <circle
                              cx={pt.x}
                              cy={pt.y}
                              r={isSelected ? 6 : 4.5}
                              fill={color}
                              stroke="#FFFFFF"
                              strokeWidth="2"
                            />
                            <text
                              x={pt.x}
                              y={pt.y - 10}
                              textAnchor="middle"
                              fontSize="9.5"
                              fill={isSelected ? '#0F2942' : color}
                              fontWeight="800"
                            >
                              {pt.ph}
                            </text>
                            <text
                              x={pt.x}
                              y="122"
                              textAnchor="middle"
                              fontSize="9.5"
                              fill={isSelected ? '#0D9488' : '#64748B'}
                              fontWeight={isSelected ? '800' : '600'}
                            >
                              {pt.label}
                            </text>
                          </g>
                        );
                      })}
                    </>
                  );
                })()}
              </svg>

              {/* Selected Point Explanation Card */}
              {selectedLogModal.kurva[activeCurvePointIdx] && (
                <div className="bg-white border border-slate-200/80 rounded-xl px-3 py-2 flex items-center justify-between gap-2">
                  <div>
                    <p className="text-[11px] font-extrabold text-[#0F2942]">
                      Fase {selectedLogModal.kurva[activeCurvePointIdx].label} • pH{' '}
                      {selectedLogModal.kurva[activeCurvePointIdx].ph}
                    </p>
                    <p className="text-[11px] text-slate-500">
                      {selectedLogModal.kurva[activeCurvePointIdx].ket}
                    </p>
                  </div>
                  <span
                    className={`text-[10px] font-bold px-2 py-0.5 rounded-full flex-shrink-0 ${
                      selectedLogModal.kurva[activeCurvePointIdx].ph < 5.5
                        ? 'bg-amber-100 text-amber-800'
                        : 'bg-teal-100 text-teal-800'
                    }`}
                  >
                    {selectedLogModal.kurva[activeCurvePointIdx].ph < 5.5 ? 'Asam' : 'Aman'}
                  </span>
                </div>
              )}
            </div>

            <button
              type="button"
              onClick={() => setSelectedLogModal(null)}
              className="w-full py-2.5 rounded-xl bg-[#0D9488] hover:bg-teal-700 text-white font-bold text-xs transition-colors"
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
