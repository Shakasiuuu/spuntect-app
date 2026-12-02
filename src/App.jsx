import React, { useState, useEffect } from 'react';
import {
  Home,
  Activity,
  TrendingUp,
  User,
  Bluetooth,
  Check,
  CheckCircle2,
  RefreshCw,
  Info,
  Droplets,
  AlertTriangle,
  Utensils,
  Coffee,
  Save,
  Clock,
  ChevronRight,
  Sliders,
  Users,
  Plus,
  Trash2,
  Play,
  RotateCcw,
  Terminal
} from 'lucide-react';

const NAVY = '#0F172A';
const TEAL = '#0D9488';
const EMERALD = '#16A34A';
const AMBER = '#D97706';
const ROSE = '#E11D48';

const STORAGE_KEY = 'spuntect_clinical_pwa_v2';

const MEAL_TYPES = ['Sarapan', 'Makan Siang', 'Makan Malam', 'Camilan'];

const FOOD_PRESETS = [
  {
    id: 'jus',
    nama: 'Jus Jeruk Kemasan',
    kategori: 'Minuman Asam',
    ph: 3.4,
    lbl: 'Asam Tinggi',
    skor: 62,
    st: 'Waspada',
    recoveryMin: 28,
    cur: [4.9, 5.1, 5.4, 6.1],
    rec: 'pH saliva sempat turun di bawah ambang kritis 5.5. Tunda menyikat gigi minimal 30 menit agar email gigi tidak terabrasi, dan berkumurlah dengan air putih.'
  },
  {
    id: 'kopi',
    nama: 'Kopi Susu Gula Aren',
    kategori: 'Minuman Manis & Asam',
    ph: 5.1,
    lbl: 'Asam Sedang',
    skor: 74,
    st: 'Waspada',
    recoveryMin: 18,
    cur: [5.3, 5.6, 6.2, 6.6],
    rec: 'Paparan asam ringan disertai gula. Tunggu sekitar 15–20 menit sebelum menyikat gigi dan bilas mulut dengan air mineral setelah konsumsi.'
  },
  {
    id: 'soda',
    nama: 'Minuman Bersoda / Karbonasi',
    kategori: 'Asam Kuat',
    ph: 2.9,
    lbl: 'Risiko Erosi',
    skor: 46,
    st: 'Perlu Perhatian',
    recoveryMin: 35,
    cur: [4.6, 4.8, 5.2, 5.8],
    rec: 'Paparan asam kuat memperlambat pemulihan buffer saliva. Hindari menyikat gigi selama 30–40 menit dan segera netralkan dengan air putih.'
  },
  {
    id: 'makan',
    nama: 'Nasi, Lauk & Sayur Seimbang',
    kategori: 'Makanan Utama',
    ph: 6.4,
    lbl: 'Mendekati Netral',
    skor: 88,
    st: 'Aman',
    recoveryMin: 8,
    cur: [6.4, 6.6, 6.8, 6.8],
    rec: 'Aktivitas mengunyah merangsang aliran saliva optimal sehingga pH rongga mulut cepat kembali stabil. Pertahankan pola makan teratur.'
  },
  {
    id: 'air',
    nama: 'Air Mineral',
    kategori: 'Netral',
    ph: 7.0,
    lbl: 'Netral Optimal',
    skor: 95,
    st: 'Aman',
    recoveryMin: 3,
    cur: [6.8, 6.8, 6.9, 6.9],
    rec: 'pH saliva tetap stabil di zona aman (> 5.5). Kamu dapat menyikat gigi sesuai jadwal rutin harian.'
  }
];

const MIN_POINTS = [0, 5, 15, 30];
const DEFAULT_TREND = [58, 52, 64, 49, 71, 84, 74];
const DAYS_LABEL = ['6 hari lalu', '5 hari lalu', '4 hari lalu', '3 hari lalu', '2 hari lalu', 'Kemarin', 'Hari ini'];

const DEFAULT_SESSIONS = [
  {
    id: 101,
    dayGroup: 'Hari ini',
    time: '07.30',
    mealType: 'Sarapan',
    title: 'Kopi Susu Gula Aren',
    foodPh: 5.1,
    baselinePh: 6.8,
    skor: 74,
    recoveryMin: 18,
    cur: [5.3, 5.6, 6.2, 6.6]
  },
  {
    id: 102,
    dayGroup: 'Kemarin',
    time: '19.15',
    mealType: 'Makan Malam',
    title: 'Nasi, Lauk & Sayur Seimbang',
    foodPh: 6.4,
    baselinePh: 6.8,
    skor: 88,
    recoveryMin: 8,
    cur: [6.4, 6.6, 6.8, 6.8]
  },
  {
    id: 103,
    dayGroup: 'Kemarin',
    time: '14.10',
    mealType: 'Camilan',
    title: 'Jus Jeruk Kemasan',
    foodPh: 3.4,
    baselinePh: 6.7,
    skor: 62,
    recoveryMin: 28,
    cur: [4.9, 5.1, 5.4, 6.1]
  }
];

const DEFAULT_CARE_CIRCLE = [
  { id: 1, name: 'drg. Rina Maharani, Sp.KG', role: 'Dokter Gigi Pendamping • RSGM', initials: 'RM' },
  { id: 2, name: 'Siti Aminah', role: 'Keluarga • Pemantau Harian', initials: 'SA' }
];

function getStatusMeta(score) {
  if (score >= 80) {
    return {
      label: 'Aman',
      color: EMERALD,
      bgSoft: 'bg-emerald-50',
      borderSoft: 'border-emerald-200',
      textSoft: 'text-emerald-800',
      badgeBg: 'bg-emerald-100 text-emerald-800'
    };
  }
  if (score >= 55) {
    return {
      label: 'Waspada',
      color: AMBER,
      bgSoft: 'bg-amber-50',
      borderSoft: 'border-amber-200',
      textSoft: 'text-amber-900',
      badgeBg: 'bg-amber-100 text-amber-800'
    };
  }
  return {
    label: 'Perlu Perhatian',
    color: ROSE,
    bgSoft: 'bg-rose-50',
    borderSoft: 'border-rose-200',
    textSoft: 'text-rose-900',
    badgeBg: 'bg-rose-100 text-rose-800'
  };
}

function getGreeting() {
  const h = new Date().getHours();
  if (h < 11) return 'Selamat pagi';
  if (h < 15) return 'Selamat siang';
  if (h < 18) return 'Selamat sore';
  return 'Selamat malam';
}

function buildCustomFood(phVal) {
  const ph = Number(phVal);
  if (ph < 4.2) {
    return {
      id: 'custom',
      nama: `Sampel Kustom (pH ${ph.toFixed(1)})`,
      kategori: 'Paparan Asam Tinggi',
      ph,
      lbl: 'Asam Tinggi',
      skor: 52,
      st: 'Perlu Perhatian',
      recoveryMin: 32,
      cur: [4.7, 5.0, 5.4, 6.0],
      rec: `Makanan/minuman memiliki keasaman tinggi (pH ${ph.toFixed(1)}). Tunda menyikat gigi selama 30 menit dan segera berkumur air putih.`
    };
  }
  if (ph < 5.8) {
    return {
      id: 'custom',
      nama: `Sampel Kustom (pH ${ph.toFixed(1)})`,
      kategori: 'Paparan Asam Sedang',
      ph,
      lbl: 'Asam Sedang',
      skor: 70,
      st: 'Waspada',
      recoveryMin: 20,
      cur: [5.3, 5.6, 6.1, 6.6],
      rec: `Keasaman sedang terdeteksi (pH ${ph.toFixed(1)}). Beri jeda 15–20 menit sebelum menyikat gigi agar buffer saliva bekerja optimal.`
    };
  }
  return {
    id: 'custom',
    nama: `Sampel Kustom (pH ${ph.toFixed(1)})`,
    kategori: 'Netral / Basa Ringan',
    ph,
    lbl: 'Aman / Netral',
    skor: 90,
    st: 'Aman',
    recoveryMin: 6,
    cur: [6.6, 6.7, 6.8, 6.8],
    rec: `Karakteristik makanan berada pada rentang aman (pH ${ph.toFixed(1)}). Keseimbangan mineral email gigi tetap terjaga.`
  };
}

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        userName: parsed.userName || 'Ahmad',
        trendScores:
          Array.isArray(parsed.trendScores) && parsed.trendScores.length === 7
            ? parsed.trendScores
            : DEFAULT_TREND,
        sessions: Array.isArray(parsed.sessions) && parsed.sessions.length > 0 ? parsed.sessions : DEFAULT_SESSIONS,
        lastCalibrated: parsed.lastCalibrated || 'Hari ini 06.45',
        criticalPhThreshold: typeof parsed.criticalPhThreshold === 'number' ? parsed.criticalPhThreshold : 5.5,
        brushDelayTarget: typeof parsed.brushDelayTarget === 'number' ? parsed.brushDelayTarget : 30,
        careCircle: Array.isArray(parsed.careCircle) ? parsed.careCircle : DEFAULT_CARE_CIRCLE
      };
    }
  } catch {
    // Fallback offline aman
  }
  return {
    userName: 'Ahmad',
    trendScores: DEFAULT_TREND,
    sessions: DEFAULT_SESSIONS,
    lastCalibrated: 'Hari ini 06.45',
    criticalPhThreshold: 5.5,
    brushDelayTarget: 30,
    careCircle: DEFAULT_CARE_CIRCLE
  };
}

function RecoveryCurveChart({ pts, criticalPh = 5.5, baselinePh = 6.8 }) {
  const [selectedIdx, setSelectedIdx] = useState(null);
  const x = (m) => 44 + (m / 30) * 236;
  const y = (v) => 18 + ((7.5 - v) / 3.2) * 132;
  const polylinePoints = pts.map((v, i) => `${x(MIN_POINTS[i])},${y(v)}`).join(' ');
  const areaPoints = `${x(0)},${y(4.3)} ${polylinePoints} ${x(30)},${y(4.3)}`;

  return (
    <svg viewBox="0 0 300 198" className="w-full select-none" role="img" aria-label="Kurva pemulihan pH saliva">
      <defs>
        <linearGradient id="salivaGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={TEAL} stopOpacity="0.22" />
          <stop offset="100%" stopColor={TEAL} stopOpacity="0.01" />
        </linearGradient>
      </defs>

      {/* Zona Bahaya Demineralisasi di bawah criticalPh */}
      <rect
        x="40"
        y={y(criticalPh)}
        width="250"
        height={Math.max(0, y(4.3) - y(criticalPh))}
        fill="#FFE4E6"
        opacity="0.55"
      />

      {[4.5, 5.5, 6.5, 7.5].map((v) => (
        <g key={v}>
          <line x1="40" x2="290" y1={y(v)} y2={y(v)} stroke="#E2E8F0" strokeWidth="1" />
          <text x="33" y={y(v) + 3} fontSize="8.5" textAnchor="end" fill="#64748B" fontFamily="monospace">
            {v.toFixed(1)}
          </text>
        </g>
      ))}

      {/* Garis Ambang Kritis */}
      <line
        x1="40"
        x2="290"
        y1={y(criticalPh)}
        y2={y(criticalPh)}
        stroke={ROSE}
        strokeDasharray="4 3"
        strokeWidth="1.4"
      />
      <text x="288" y={y(criticalPh) + 11} fontSize="8" textAnchor="end" fill={ROSE} fontWeight="600">
        {`Ambang Kritis pH ${criticalPh.toFixed(1)}`}
      </text>

      {/* Garis Baseline */}
      <line
        x1="40"
        x2="290"
        y1={y(baselinePh)}
        y2={y(baselinePh)}
        stroke={TEAL}
        strokeDasharray="2 3"
        strokeWidth="1.2"
      />
      <text x="44" y={y(baselinePh) - 5} fontSize="8" fill={TEAL} fontWeight="600">
        {`Baseline Saliva (${baselinePh.toFixed(1)})`}
      </text>

      <polygon points={areaPoints} fill="url(#salivaGrad)" />
      <polyline points={polylinePoints} fill="none" stroke={TEAL} strokeWidth="2.8" strokeLinejoin="round" />

      {pts.map((v, i) => {
        const isBelow = v < criticalPh;
        const active = selectedIdx === i;
        return (
          <g key={i} onClick={() => setSelectedIdx(i)} style={{ cursor: 'pointer' }}>
            <circle cx={x(MIN_POINTS[i])} cy={y(v)} r="13" fill="transparent" />
            <circle
              cx={x(MIN_POINTS[i])}
              cy={y(v)}
              r={active ? 6.5 : 4.5}
              fill={isBelow ? ROSE : TEAL}
              stroke="#FFFFFF"
              strokeWidth="2"
            />
            <text
              x={x(MIN_POINTS[i])}
              y="182"
              fontSize="8.5"
              textAnchor="middle"
              fill={active ? NAVY : '#64748B'}
              fontWeight={active ? '700' : '500'}
            >
              {`Mnt ${MIN_POINTS[i]}`}
            </text>
          </g>
        );
      })}

      {selectedIdx !== null && (
        <g>
          <rect
            x={Math.min(Math.max(x(MIN_POINTS[selectedIdx]) - 30, 42), 228)}
            y={Math.max(y(pts[selectedIdx]) - 30, 4)}
            width="60"
            height="20"
            rx="6"
            fill={NAVY}
          />
          <text
            x={Math.min(Math.max(x(MIN_POINTS[selectedIdx]), 72), 258)}
            y={Math.max(y(pts[selectedIdx]) - 16, 18)}
            fontSize="9.5"
            textAnchor="middle"
            fill="#FFFFFF"
            fontFamily="monospace"
            fontWeight="700"
          >
            {`pH ${pts[selectedIdx].toFixed(2)}`}
          </text>
        </g>
      )}
    </svg>
  );
}

/* ============================================================================
   TAB 1: BERANDA (TODAY OVERVIEW & QUICK LAUNCH)
   ============================================================================ */
function BerandaTab({
  userName,
  sessions,
  selectedMealType,
  onSelectMealType,
  onStartLiveSession,
  criticalPhThreshold
}) {
  const [expandedSessionId, setExpandedSessionId] = useState(null);
  const latest = sessions[0];
  const latestMeta = getStatusMeta(latest ? latest.skor : 85);

  return (
    <div className="space-y-4">
      {/* Header Dashboard Klinis */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
        <div className="flex items-start justify-between gap-2">
          <div>
            <div className="text-[11px] font-bold tracking-wider uppercase text-teal-700">
              RINGKASAN KESEHATAN ORAL
            </div>
            <h1 className="text-xl font-extrabold text-slate-900 mt-0.5">
              {getGreeting()}, {userName}.
            </h1>
            <p className="text-xs text-slate-500 mt-0.5">
              {sessions.filter((s) => s.dayGroup === 'Hari ini').length} sesi konsumsi tercatat hari ini • Pemantauan aktif
            </p>
          </div>
          <div className="text-right shrink-0">
            <div className="text-[10px] font-semibold uppercase tracking-wide text-slate-400">Skor Terakhir</div>
            <div className="font-mono text-2xl font-extrabold" style={{ color: latestMeta.color }}>
              {latest ? latest.skor : 88}
              <span className="text-xs font-normal text-slate-400">/100</span>
            </div>
          </div>
        </div>

        {/* Banner Insight Klinis Otomatis (Adaptasi gaya screenshot) */}
        {latest && (
          <div className={`mt-3.5 rounded-xl p-3 border ${latestMeta.bgSoft} ${latestMeta.borderSoft}`}>
            <div className="flex items-center justify-between">
              <span className={`text-[11px] font-bold uppercase tracking-wide flex items-center gap-1.5 ${latestMeta.textSoft}`}>
                <Info size={14} />
                Status Sesi Terakhir: {latestMeta.label}
              </span>
              <span className="font-mono text-[11px] font-bold text-slate-600">
                pH {latest.foodPh.toFixed(1)}
              </span>
            </div>
            <p className={`text-xs leading-relaxed mt-1 ${latestMeta.textSoft}`}>
              {latest.skor < 80
                ? `Konsumsi "${latest.title}" menurunkan pH rongga mulut dan membutuhkan ${latest.recoveryMin} menit untuk pulih. Disarankan berkumur air putih.`
                : `Konsumsi "${latest.title}" menjaga keseimbangan saliva dengan pemulihan cepat (${latest.recoveryMin} menit).`}
            </p>
          </div>
        )}
      </div>

      {/* Kartu Mulai Sesi Makan Baru */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-2.5">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Pilih Waktu Konsumsi
          </span>
          <span className="text-[11px] font-semibold text-teal-700">Dual-Sensor Siap</span>
        </div>

        <div className="grid grid-cols-4 gap-1.5 bg-slate-100 p-1 rounded-xl">
          {MEAL_TYPES.map((type) => {
            const active = selectedMealType === type;
            return (
              <button
                key={type}
                onClick={() => onSelectMealType(type)}
                className={`py-2 px-1 rounded-lg text-[11px] font-bold transition ${
                  active
                    ? 'bg-white text-slate-900 shadow-sm'
                    : 'text-slate-500 hover:text-slate-800'
                }`}
              >
                {type}
              </button>
            );
          })}
        </div>

        <button
          onClick={onStartLiveSession}
          className="mt-3 w-full rounded-xl py-3 px-4 text-sm font-bold text-white flex items-center justify-center gap-2 shadow-sm transition active:scale-[0.99]"
          style={{ background: NAVY }}
        >
          <Play size={16} fill="currentColor" />
          Mulai Sesi {selectedMealType} (Live)
        </button>
      </div>

      {/* Daftar Riwayat Sesi Hari Ini & Kemarin */}
      <div>
        <div className="flex items-center justify-between mb-2 px-0.5">
          <h2 className="text-xs font-bold uppercase tracking-wider text-slate-500">
            Log Paparan Dietari (Hari Ini & Kemarin)
          </h2>
          <span className="text-[11px] text-slate-400">Ketuk kartu untuk kurva</span>
        </div>

        <div className="space-y-2.5">
          {sessions.slice(0, 5).map((item) => {
            const meta = getStatusMeta(item.skor);
            const isExpanded = expandedSessionId === item.id;
            return (
              <div
                key={item.id}
                onClick={() => setExpandedSessionId(isExpanded ? null : item.id)}
                className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-sm cursor-pointer transition hover:border-slate-300"
              >
                <div className="flex items-center justify-between gap-2">
                  <div className="flex items-center gap-2.5 min-w-0">
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center font-mono text-sm font-extrabold text-white shrink-0"
                      style={{ background: meta.color }}
                    >
                      {item.skor}
                    </div>
                    <div className="min-w-0">
                      <div className="flex items-center gap-1.5">
                        <span className="font-bold text-sm text-slate-900 truncate">{item.mealType}</span>
                        <span className="text-[11px] text-slate-400">
                          {item.dayGroup} {item.time}
                        </span>
                      </div>
                      <div className="text-xs text-slate-600 truncate mt-0.5">{item.title}</div>
                      <div className="font-mono text-[11px] text-slate-500 mt-0.5">
                        pH Makanan: <b>{item.foodPh.toFixed(1)}</b> • Pulih: <b>{item.recoveryMin} mnt</b>
                      </div>
                    </div>
                  </div>

                  <div className="text-right shrink-0 flex flex-col items-end gap-1">
                    <span className={`text-[10px] font-bold px-2 py-0.5 rounded-full ${meta.badgeBg}`}>
                      {meta.label}
                    </span>
                    <ChevronRight
                      size={15}
                      className={`text-slate-400 transition-transform ${isExpanded ? 'rotate-90' : ''}`}
                    />
                  </div>
                </div>

                {isExpanded && item.cur && (
                  <div className="mt-3 pt-3 border-t border-slate-100" onClick={(e) => e.stopPropagation()}>
                    <div className="text-[11px] font-semibold text-slate-500 mb-1">
                      Rekaman Kurva Pemulihan Saliva ({item.dayGroup} {item.time})
                    </div>
                    <RecoveryCurveChart
                      pts={item.cur}
                      criticalPh={criticalPhThreshold}
                      baselinePh={item.baselinePh || 6.8}
                    />
                  </div>
                )}
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   TAB 2: SESI LIVE (REAL-TIME DUAL-SENSOR TELEMETRY & 3-STEP SIMULATOR)
   ============================================================================ */
function SesiLiveTab({
  mealType,
  criticalPhThreshold,
  brushDelayTarget,
  onRecordSession
}) {
  const [baselinePh, setBaselinePh] = useState(null);
  const [isMeasuringBase, setIsMeasuringBase] = useState(false);
  const [selectedFoodId, setSelectedFoodId] = useState(null);
  const [customPh, setCustomPh] = useState(4.5);
  const [useCustomPh, setUseCustomPh] = useState(false);
  const [isCompleted, setIsCompleted] = useState(false);
  const [elapsedSec, setElapsedSec] = useState(0);
  const [timerActive, setTimerActive] = useState(false);
  const [eventsLog, setEventsLog] = useState([
    { time: '00:00', msg: 'ESP32-C3 Dual-AFE terkalibrasi (VREF 1.80V stabil).' }
  ]);

  const activeFood = useCustomPh
    ? buildCustomFood(customPh)
    : FOOD_PRESETS.find((f) => f.id === selectedFoodId) || null;

  useEffect(() => {
    if (!timerActive) return;
    const interval = setInterval(() => {
      setElapsedSec((prev) => prev + 1);
    }, 1000);
    return () => clearInterval(interval);
  }, [timerActive]);

  const formatTimer = (sec) => {
    const m = String(Math.floor(sec / 60)).padStart(2, '0');
    const s = String(sec % 60).padStart(2, '0');
    return `${m}:${s}`;
  };

  const appendLog = (msg) => {
    setEventsLog((prev) => [{ time: formatTimer(elapsedSec), msg }, ...prev].slice(0, 6));
  };

  const handleMeasureBaseline = () => {
    setIsMeasuringBase(true);
    setTimerActive(true);
    appendLog('Kanal Saliva Mikrofluida aktif: mengambil sampel baseline...');
    setTimeout(() => {
      setBaselinePh(6.8);
      setIsMeasuringBase(false);
      appendLog('Baseline Saliva tercatat: pH 6.80 (Kapasitas buffer normal).');
    }, 650);
  };

  const handleSelectFoodPreset = (id) => {
    setUseCustomPh(false);
    setSelectedFoodId(id);
    setIsCompleted(false);
    const item = FOOD_PRESETS.find((f) => f.id === id);
    if (item) {
      appendLog(`Kanal Makanan mendeteksi "${item.nama}" (pH ${item.ph.toFixed(1)}).`);
    }
  };

  const handleCompleteRecovery = () => {
    if (!activeFood) return;
    setIsCompleted(true);
    setTimerActive(false);
    appendLog(
      `Pemulihan 30 mnt selesai: Skor ${activeFood.skor}/100 (${activeFood.st}). Data disimpan.`
    );
    onRecordSession(activeFood, baselinePh || 6.8);
  };

  const handleResetSession = () => {
    setBaselinePh(null);
    setSelectedFoodId(null);
    setUseCustomPh(false);
    setIsCompleted(false);
    setTimerActive(false);
    setElapsedSec(0);
    setEventsLog([{ time: '00:00', msg: 'Sesi direset. Siap untuk pengukuran baru.' }]);
  };

  const statusMeta = activeFood ? getStatusMeta(activeFood.skor) : null;

  return (
    <div className="space-y-4">
      {/* Header Status Sesi Live (Gaya Screen 3 Referensi) */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between">
          <div>
            <div className="text-[10px] font-bold uppercase tracking-wider text-slate-400">
              {isCompleted ? 'SESI SELESAI & TERSIMPAN' : timerActive ? 'PEMANTAUAN BERLANGSUNG' : 'MENUNGGU SAMPEL AWAL'}
            </div>
            <div className="text-base font-extrabold text-slate-900 mt-0.5">
              Sesi {mealType}
            </div>
            <div className="text-[11px] font-medium text-teal-700 mt-0.5">
              ESP32-C3 BLE Telemetry • Dual-Channel Isolated
            </div>
          </div>

          <div className="text-right">
            <div className="inline-flex items-center gap-1.5 rounded-xl bg-slate-100 px-3 py-1.5 font-mono text-sm font-extrabold text-slate-800">
              <Clock size={14} className="text-teal-600" />
              {formatTimer(elapsedSec)}
            </div>
            <div className="text-[9px] font-bold uppercase tracking-wider text-slate-400 mt-1">
              REAL-TIME
            </div>
          </div>
        </div>

        {/* 3 Kartu Telemetri Utama (Mirip 3 Kotak Angka pada Screen 3) */}
        <div className="grid grid-cols-3 gap-2 mt-3.5">
          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2.5 text-center">
            <div className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
              BASELINE SALIVA
            </div>
            <div className="font-mono text-xl font-extrabold text-slate-900 mt-1">
              {baselinePh ? baselinePh.toFixed(1) : '--'}
            </div>
            <div className="text-[10px] font-medium text-slate-500 mt-0.5">
              {baselinePh ? 'pH Normal' : 'Belum diukur'}
            </div>
          </div>

          <div className="rounded-xl bg-slate-50 border border-slate-200/80 p-2.5 text-center">
            <div className="text-[9px] font-bold uppercase tracking-wider text-slate-400">
              pH MAKANAN
            </div>
            <div
              className="font-mono text-xl font-extrabold mt-1"
              style={{
                color: activeFood
                  ? activeFood.ph < criticalPhThreshold
                    ? ROSE
                    : EMERALD
                  : NAVY
              }}
            >
              {activeFood ? activeFood.ph.toFixed(1) : '--'}
            </div>
            <div className="text-[10px] font-medium text-slate-500 mt-0.5 truncate">
              {activeFood ? activeFood.lbl : 'Menunggu'}
            </div>
          </div>

          <div
            className={`rounded-xl border p-2.5 text-center ${
              isCompleted && statusMeta
                ? `${statusMeta.bgSoft} ${statusMeta.borderSoft}`
                : 'bg-emerald-50/60 border-emerald-200/70'
            }`}
          >
            <div className="text-[9px] font-bold uppercase tracking-wider text-slate-500">
              SKOR PAPARAN
            </div>
            <div
              className="font-mono text-xl font-extrabold mt-1"
              style={{ color: isCompleted && statusMeta ? statusMeta.color : TEAL }}
            >
              {isCompleted && activeFood ? activeFood.skor : '0.00'}
            </div>
            <div
              className="text-[10px] font-bold uppercase mt-0.5"
              style={{ color: isCompleted && statusMeta ? statusMeta.color : TEAL }}
            >
              {isCompleted && statusMeta ? statusMeta.label : 'SIAP'}
            </div>
          </div>
        </div>
      </div>

      {/* Panel Kontrol 3 Tahap Terpandu */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-4">
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-sm text-slate-900">Alur Pengukuran Terintegrasi</h2>
          {(baselinePh || activeFood) && (
            <button
              onClick={handleResetSession}
              className="text-xs font-semibold text-teal-700 flex items-center gap-1 hover:underline"
            >
              <RotateCcw size={13} />
              Reset Sesi
            </button>
          )}
        </div>

        {/* Tahap 1 */}
        <div>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-bold text-slate-800 flex items-center gap-2">
              <span
                className="w-5 h-5 rounded-full text-[11px] font-bold text-white flex items-center justify-center"
                style={{ background: TEAL }}
              >
                1
              </span>
              Before Eating — Baseline Saliva
            </span>
            {baselinePh && (
              <span className="text-[11px] font-bold text-emerald-700 flex items-center gap-1">
                <CheckCircle2 size={13} /> Tercatat
              </span>
            )}
          </div>
          <button
            onClick={handleMeasureBaseline}
            disabled={isMeasuringBase || Boolean(baselinePh)}
            className="w-full rounded-xl py-2.5 px-3 text-xs font-bold text-white disabled:opacity-60 transition"
            style={{ background: TEAL }}
          >
            {isMeasuringBase
              ? 'Membaca Kanal Mikrofluida Saliva...'
              : baselinePh
              ? `Baseline Saliva Terkunci: pH ${baselinePh.toFixed(1)}`
              : 'Ambil Sampel Saliva Awal'}
          </button>
        </div>

        {/* Tahap 2 */}
        <div className={baselinePh ? '' : 'opacity-45 pointer-events-none'}>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-bold text-slate-800 flex items-center gap-2">
              <span
                className="w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center text-white"
                style={{ background: baselinePh ? TEAL : '#94A3B8' }}
              >
                2
              </span>
              During Eating — Sensor Cekungan Sendok
            </span>
          </div>

          <div className="space-y-1.5">
            {FOOD_PRESETS.map((item) => {
              const selected = !useCustomPh && selectedFoodId === item.id;
              return (
                <button
                  key={item.id}
                  onClick={() => handleSelectFoodPreset(item.id)}
                  className={`w-full text-left rounded-xl border px-3 py-2 text-xs flex items-center justify-between transition ${
                    selected
                      ? 'border-teal-600 bg-teal-50/80 font-semibold'
                      : 'border-slate-200 bg-white hover:bg-slate-50'
                  }`}
                >
                  <span className="flex items-center gap-2 text-slate-800 truncate pr-2">
                    {item.id === 'air' ? (
                      <Droplets size={14} className="text-teal-600 shrink-0" />
                    ) : item.id === 'makan' ? (
                      <Utensils size={14} className="text-teal-600 shrink-0" />
                    ) : (
                      <Coffee size={14} className="text-teal-600 shrink-0" />
                    )}
                    <span className="truncate">{item.nama}</span>
                  </span>
                  <span
                    className="font-mono text-[11px] font-bold shrink-0"
                    style={{
                      color:
                        item.ph < 4.5 ? ROSE : item.ph < criticalPhThreshold ? AMBER : EMERALD
                    }}
                  >
                    {`pH ${item.ph.toFixed(1)}`}
                  </span>
                </button>
              );
            })}

            {/* Opsi Uji pH Kustom */}
            <div
              className={`rounded-xl border p-2.5 transition ${
                useCustomPh ? 'border-teal-600 bg-teal-50/60' : 'border-slate-200 bg-slate-50/50'
              }`}
            >
              <div className="flex items-center justify-between text-xs">
                <button
                  type="button"
                  onClick={() => {
                    setUseCustomPh(true);
                    setSelectedFoodId(null);
                    setIsCompleted(false);
                    appendLog(`Mode pH kustom diaktifkan (pH ${Number(customPh).toFixed(1)}).`);
                  }}
                  className="font-semibold text-slate-700 hover:text-teal-700"
                >
                  Atau Simulasi pH Makanan Kustom:
                </button>
                <span className="font-mono font-extrabold text-teal-800">
                  pH {Number(customPh).toFixed(1)}
                </span>
              </div>
              <input
                type="range"
                min="2.5"
                max="7.5"
                step="0.1"
                value={customPh}
                onChange={(e) => {
                  setCustomPh(parseFloat(e.target.value));
                  setUseCustomPh(true);
                  setSelectedFoodId(null);
                  setIsCompleted(false);
                }}
                className="w-full mt-1.5 accent-teal-600 cursor-pointer"
              />
            </div>
          </div>
        </div>

        {/* Tahap 3 */}
        <div className={activeFood ? '' : 'opacity-45 pointer-events-none'}>
          <div className="flex items-center justify-between mb-1.5">
            <span className="text-xs font-bold text-slate-800 flex items-center gap-2">
              <span
                className="w-5 h-5 rounded-full text-[11px] font-bold flex items-center justify-center text-white"
                style={{ background: activeFood ? TEAL : '#94A3B8' }}
              >
                3
              </span>
              After Eating — Respons Pemulihan Saliva
            </span>
          </div>
          <button
            onClick={handleCompleteRecovery}
            className="w-full rounded-xl py-2.5 px-3 text-xs font-bold text-white transition shadow-sm"
            style={{ background: NAVY }}
          >
            Analisis Kurva Pemulihan (Interval 5, 15, 30 Menit)
          </button>
        </div>
      </div>

      {/* Hasil Kurva Pemulihan & Rekomendasi */}
      {isCompleted && activeFood && (
        <div className="space-y-3">
          <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
            <div className="flex items-center justify-between mb-1">
              <h3 className="text-xs font-bold uppercase tracking-wider text-slate-600">
                Kurva Pemulihan pH Saliva
              </h3>
              <span className="font-mono text-[11px] font-bold text-teal-700">
                Pulih ~{activeFood.recoveryMin} mnt
              </span>
            </div>
            <p className="text-[11px] text-slate-400 mb-2">
              Ketuk titik waktu (Menit 0–30) untuk memeriksa nilai pH terukur
            </p>
            <RecoveryCurveChart
              pts={activeFood.cur}
              criticalPh={criticalPhThreshold}
              baselinePh={baselinePh || 6.8}
            />
          </div>

          <div className="rounded-2xl p-4 text-white" style={{ background: NAVY }}>
            <div className="flex items-center justify-between mb-1.5">
              <span className="text-xs font-bold flex items-center gap-1.5 text-teal-300">
                <Info size={15} />
                Rekomendasi Preventif Personal
              </span>
              {activeFood.ph < criticalPhThreshold && (
                <span className="font-mono text-[10px] font-bold bg-rose-500/20 text-rose-200 px-2 py-0.5 rounded-full">
                  Jeda Sikat {brushDelayTarget} Mnt
                </span>
              )}
            </div>
            <p className="text-xs leading-relaxed text-slate-200">{activeFood.rec}</p>
          </div>
        </div>
      )}

      {/* Live Events & Hardware Log (Adaptasi bagian bawah Screen 3) */}
      <div className="bg-white rounded-2xl p-3.5 border border-slate-200 shadow-sm">
        <div className="flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-2">
          <Terminal size={12} className="text-teal-600" />
          Live Sensor & Hardware Log
        </div>
        <div className="space-y-1.5">
          {eventsLog.map((ev, idx) => (
            <div
              key={idx}
              className="flex items-start justify-between gap-2 text-[11px] border-b border-slate-100 last:border-0 pb-1 last:pb-0"
            >
              <span className="text-slate-600">{ev.msg}</span>
              <span className="font-mono text-[10px] text-slate-400 shrink-0">{ev.time}</span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   TAB 3: TREN & DIAGNOSTIK PARAMETER ORAL (GAYA SCREEN 2 REFERENSI)
   ============================================================================ */
function TrenTab({ trendScores, sessions }) {
  const [selectedDay, setSelectedDay] = useState(6);
  const x = (i) => 30 + i * 42;
  const y = (v) => 112 - ((v - 30) / 65) * 90;
  const delta = trendScores[6] - trendScores[3];

  const avgFoodPh = (
    sessions.reduce((acc, s) => acc + (s.foodPh || 6.0), 0) / Math.max(sessions.length, 1)
  ).toFixed(1);
  const avgRecovery = Math.round(
    sessions.reduce((acc, s) => acc + (s.recoveryMin || 15), 0) / Math.max(sessions.length, 1)
  );
  const criticalCount = sessions.filter((s) => (s.foodPh || 6.0) < 5.5).length;

  const diagnostics = [
    {
      label: 'RATA-RATA pH PAPARAN MAKANAN',
      current: `${avgFoodPh} pH`,
      prev: 'vs 4.9 pH minggu lalu',
      badge: Number(avgFoodPh) >= 5.5 ? '+0.5 pH' : 'Perlu Jaga',
      good: Number(avgFoodPh) >= 5.5
    },
    {
      label: 'WAKTU PEMULIHAN BUFFER SALIVA',
      current: `${avgRecovery} mnt`,
      prev: 'vs 26 mnt minggu lalu',
      badge: avgRecovery <= 22 ? `-${26 - avgRecovery} mnt` : '+2 mnt',
      good: avgRecovery <= 22
    },
    {
      label: 'PAPARAN DI BAWAH pH KRITIS (5.5)',
      current: `${criticalCount} sesi`,
      prev: 'vs 5 sesi minggu lalu',
      badge: criticalCount <= 3 ? `-${5 - criticalCount} sesi` : 'Meningkat',
      good: criticalCount <= 3
    },
    {
      label: 'KESTABILAN BASELINE SALIVA',
      current: '6.80 pH',
      prev: 'vs 6.75 pH minggu lalu',
      badge: 'Optimal',
      good: true
    }
  ];

  return (
    <div className="space-y-4">
      {/* Banner Evaluasi Tren */}
      <div className="rounded-2xl p-3.5 bg-amber-50 border border-amber-200">
        <div className="text-[11px] font-bold uppercase tracking-wider text-amber-800 flex items-center gap-1.5">
          <TrendingUp size={14} />
          EVALUASI POLA PAPARAN MINGGUAN
        </div>
        <p className="text-xs text-amber-900 leading-relaxed mt-1">
          {delta >= 0
            ? `Skor perlindungan gigi membaik +${delta} poin dibanding 3 hari lalu. Pertahankan kebiasaan berkumur air putih setelah konsumsi minuman asam.`
            : `Terjadi peningkatan frekuensi paparan asam dalam 3 hari terakhir (${delta} poin). Kurangi frekuensi minuman manis/asam di luar jam makan utama.`}
        </p>
      </div>

      {/* Grafik Tren Skor 7 Hari */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
            TREN SKOR PERLINDUNGAN (7 HARI)
          </span>
          <span className="text-[10px] font-bold text-rose-600 bg-rose-50 px-2 py-0.5 rounded-full">
            Target Aman ≥ 75
          </span>
        </div>

        <svg viewBox="0 0 300 142" className="w-full mt-2 select-none" role="img" aria-label="Grafik tren 7 hari">
          {[40, 60, 80].map((v) => (
            <g key={v}>
              <line x1="26" x2="292" y1={y(v)} y2={y(v)} stroke="#E2E8F0" />
              <text x="20" y={y(v) + 3} fontSize="8" textAnchor="end" fill="#64748B" fontFamily="monospace">
                {v}
              </text>
            </g>
          ))}
          <line x1="26" x2="292" y1={y(75)} y2={y(75)} stroke={ROSE} strokeDasharray="3 3" strokeWidth="1" />
          <polyline
            points={trendScores.map((v, i) => `${x(i)},${y(v)}`).join(' ')}
            fill="none"
            stroke={TEAL}
            strokeWidth="2.8"
            strokeLinejoin="round"
          />
          {trendScores.map((v, i) => {
            const meta = getStatusMeta(v);
            return (
              <g key={i} onClick={() => setSelectedDay(i)} style={{ cursor: 'pointer' }}>
                <circle cx={x(i)} cy={y(v)} r="12" fill="transparent" />
                <circle
                  cx={x(i)}
                  cy={y(v)}
                  r={selectedDay === i ? 6.5 : 4.5}
                  fill={meta.color}
                  stroke="#FFFFFF"
                  strokeWidth="2"
                />
                <text
                  x={x(i)}
                  y="134"
                  fontSize="8.5"
                  textAnchor="middle"
                  fill={selectedDay === i ? NAVY : '#64748B'}
                  fontWeight={selectedDay === i ? '700' : '500'}
                >
                  {i === 6 ? 'Hari ini' : `H-${6 - i}`}
                </text>
              </g>
            );
          })}
        </svg>

        <div className="mt-1 rounded-xl bg-slate-50 border border-slate-200/70 px-3 py-2 flex items-center justify-between text-xs">
          <span className="font-medium text-slate-600">{DAYS_LABEL[selectedDay]}</span>
          <span className="font-mono font-extrabold" style={{ color: getStatusMeta(trendScores[selectedDay]).color }}>
            Skor {trendScores[selectedDay]}/100 ({getStatusMeta(trendScores[selectedDay]).label})
          </span>
        </div>
      </div>

      {/* Tabel Diagnostik Parameter Oral (Gaya Screen 2 Bawah) */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-2">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600">
            DIAGNOSTIK PARAMETER ORAL
          </span>
          <span className="text-[10px] text-slate-400">Rata-rata 7 Hari</span>
        </div>

        <div className="divide-y divide-slate-100">
          {diagnostics.map((d) => (
            <div key={d.label} className="py-2.5 flex items-center justify-between gap-2">
              <div>
                <div className="text-[10px] font-bold tracking-wide text-slate-400">{d.label}</div>
                <div className="mt-0.5 flex items-baseline gap-1.5">
                  <span className="font-mono text-sm font-extrabold text-slate-900">{d.current}</span>
                  <span className="text-[11px] text-slate-400">{d.prev}</span>
                </div>
              </div>
              <span
                className={`font-mono text-[11px] font-bold px-2.5 py-1 rounded-lg shrink-0 ${
                  d.good ? 'bg-emerald-50 text-emerald-700' : 'bg-rose-50 text-rose-700'
                }`}
              >
                {d.badge}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ============================================================================
   TAB 4: PROFIL, CARE CIRCLE & KONTROL AMBANG PERINGATAN (GAYA SCREEN 4)
   ============================================================================ */
function ProfilTab({
  userName,
  onUpdateUserName,
  lastCalibrated,
  onCalibrationComplete,
  criticalPhThreshold,
  onUpdateCriticalPh,
  brushDelayTarget,
  onUpdateBrushDelay,
  careCircle,
  onAddCareMember,
  onRemoveCareMember
}) {
  const [nameInput, setNameInput] = useState(userName);
  const [savedNotice, setSavedNotice] = useState(false);
  const [calStep, setCalStep] = useState(0);
  const [showAddMember, setShowAddMember] = useState(false);
  const [newMemberName, setNewMemberName] = useState('');
  const [newMemberRole, setNewMemberRole] = useState('');

  const calLabels = [
    'Membilas elektroda makanan & saluran saliva...',
    'Kalibrasi larutan penyangga pH 7.0...',
    'Kalibrasi larutan penyangga pH 4.0...',
    'Kalibrasi Selesai'
  ];

  useEffect(() => {
    setNameInput(userName);
  }, [userName]);

  useEffect(() => {
    if (calStep > 0 && calStep < 3) {
      const t = setTimeout(() => setCalStep(calStep + 1), 850);
      return () => clearTimeout(t);
    }
    if (calStep === 3) {
      const now = new Date();
      const hh = String(now.getHours()).padStart(2, '0');
      const mm = String(now.getMinutes()).padStart(2, '0');
      onCalibrationComplete(`Hari ini ${hh}.${mm}`);
    }
  }, [calStep, onCalibrationComplete]);

  const handleSaveProfile = (e) => {
    e.preventDefault();
    const cleaned = nameInput.trim();
    if (!cleaned) return;
    onUpdateUserName(cleaned);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  const handleAddMemberSubmit = (e) => {
    e.preventDefault();
    if (!newMemberName.trim()) return;
    onAddCareMember(newMemberName.trim(), newMemberRole.trim() || 'Keluarga / Pendamping');
    setNewMemberName('');
    setNewMemberRole('');
    setShowAddMember(false);
  };

  const isCalibrating = calStep > 0 && calStep < 3;

  return (
    <div className="space-y-4">
      {/* Identitas Pengguna */}
      <form onSubmit={handleSaveProfile} className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
        <div className="flex items-center gap-3 mb-3">
          <div
            className="w-12 h-12 rounded-2xl flex items-center justify-center font-extrabold text-white text-lg shrink-0"
            style={{ background: NAVY }}
          >
            {userName.slice(0, 2).toUpperCase()}
          </div>
          <div className="min-w-0 flex-1">
            <div className="font-extrabold text-base text-slate-900 truncate">{userName}</div>
            <div className="text-[11px] text-slate-500">
              Profil Utama SPUNTECT • Tersimpan Offline
            </div>
          </div>
        </div>

        <label htmlFor="profile-name" className="block text-[11px] font-bold uppercase tracking-wider text-slate-500 mb-1.5">
          Ubah Nama Pengguna
        </label>
        <div className="flex gap-2">
          <input
            id="profile-name"
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            maxLength={32}
            className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-xs font-medium focus:outline-none focus:border-teal-600"
          />
          <button
            type="submit"
            className="rounded-xl px-3.5 py-2 text-xs font-bold text-white flex items-center gap-1.5 shrink-0"
            style={{ background: TEAL }}
          >
            <Save size={14} />
            Simpan
          </button>
        </div>
        {savedNotice && (
          <div className="mt-2 text-[11px] font-semibold text-emerald-700 flex items-center gap-1">
            <Check size={13} /> Nama pengguna berhasil disimpan di perangkat.
          </div>
        )}
      </form>

      {/* Lingkar Pendamping & Dokter Gigi (Care Circle Network - Gaya Screen 4) */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
        <div className="flex items-center justify-between mb-1">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
            <Users size={14} className="text-teal-600" />
            LINGKAR PENDAMPING & KLINIS
          </span>
          <button
            type="button"
            onClick={() => setShowAddMember(!showAddMember)}
            className="w-7 h-7 rounded-full flex items-center justify-center text-white"
            style={{ background: TEAL }}
            title="Tambah Pendamping"
          >
            <Plus size={15} />
          </button>
        </div>
        <p className="text-[11px] text-slate-400 mb-3">
          Pihak keluarga atau dokter gigi yang dapat meninjau ringkasan paparan dietari
        </p>

        {showAddMember && (
          <form onSubmit={handleAddMemberSubmit} className="mb-3 p-3 rounded-xl bg-slate-50 border border-slate-200 space-y-2">
            <input
              type="text"
              placeholder="Nama (misal: drg. Budi / Ibu)"
              value={newMemberName}
              onChange={(e) => setNewMemberName(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
            />
            <input
              type="text"
              placeholder="Peran (misal: Dokter Gigi / Orang Tua)"
              value={newMemberRole}
              onChange={(e) => setNewMemberRole(e.target.value)}
              className="w-full rounded-lg border border-slate-300 px-2.5 py-1.5 text-xs"
            />
            <button
              type="submit"
              className="w-full rounded-lg py-1.5 text-xs font-bold text-white"
              style={{ background: NAVY }}
            >
              Tambahkan ke Daftar
            </button>
          </form>
        )}

        <div className="space-y-2">
          {careCircle.map((member) => (
            <div
              key={member.id}
              className="flex items-center justify-between gap-2 p-2.5 rounded-xl bg-slate-50 border border-slate-200/70"
            >
              <div className="flex items-center gap-2.5 min-w-0">
                <div className="w-8 h-8 rounded-full bg-teal-100 text-teal-800 font-bold text-xs flex items-center justify-center shrink-0">
                  {member.initials}
                </div>
                <div className="min-w-0">
                  <div className="text-xs font-bold text-slate-900 truncate">{member.name}</div>
                  <div className="text-[10px] text-slate-500 truncate">{member.role}</div>
                </div>
              </div>
              <button
                type="button"
                onClick={() => onRemoveCareMember(member.id)}
                className="text-slate-400 hover:text-rose-600 p-1"
                title="Hapus"
              >
                <Trash2 size={14} />
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Pengaturan Ambang Peringatan Personal (Gaya Screen 4 Bawah) */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm space-y-3.5">
        <div className="flex items-center justify-between">
          <span className="text-xs font-bold uppercase tracking-wider text-slate-600 flex items-center gap-1.5">
            <Sliders size={14} className="text-teal-600" />
            AMBANG PERINGATAN PERSONAL
          </span>
          <span className="text-[10px] font-bold text-emerald-700 bg-emerald-50 px-2 py-0.5 rounded-full">
            Auto-Simpan
          </span>
        </div>

        <div>
          <div className="flex justify-between text-xs mb-1">
            <span className="font-semibold text-slate-800">Batas Kritis pH Demineralisasi</span>
            <span className="font-mono font-bold text-amber-700">≤ {criticalPhThreshold.toFixed(1)} pH</span>
          </div>
          <input
            type="range"
            min="5.0"
            max="6.0"
            step="0.1"
            value={criticalPhThreshold}
            onChange={(e) => onUpdateCriticalPh(parseFloat(e.target.value))}
            className="w-full accent-teal-600 cursor-pointer"
          />
          <p className="text-[10px] text-slate-400 mt-0.5">
            Memicu peringatan waspada saat pH saliva turun di bawah nilai ambang email gigi.
          </p>
        </div>

        <div className="pt-2 border-t border-slate-100">
          <div className="flex justify-between text-xs mb-1">
            <span className="font-semibold text-slate-800">Target Jeda Sikat Gigi Pascamakan Asam</span>
            <span className="font-mono font-bold text-teal-700">{brushDelayTarget} menit</span>
          </div>
          <input
            type="range"
            min="15"
            max="45"
            step="5"
            value={brushDelayTarget}
            onChange={(e) => onUpdateBrushDelay(parseInt(e.target.value, 10))}
            className="w-full accent-teal-600 cursor-pointer"
          />
          <p className="text-[10px] text-slate-400 mt-0.5">
            Durasi tunggu agar saliva menetralkan asam sebelum menyikat gigi.
          </p>
        </div>
      </div>

      {/* Kalibrasi Dual-Sensor */}
      <div className="bg-white rounded-2xl p-4 border border-slate-200 shadow-sm">
        <div className="font-bold text-xs uppercase tracking-wider text-slate-600 mb-2">
          Kalibrasi & Higienitas Dual-Sensor
        </div>
        <div className="divide-y divide-slate-100 text-xs">
          <div className="py-2 flex items-center justify-between">
            <div>
              <div className="font-semibold text-slate-900">Food pH Electrode (J3)</div>
              <div className="text-[10px] text-slate-500">Area Cekungan Sendok • Terisolasi</div>
            </div>
            <span className="font-bold text-emerald-700 flex items-center gap-1">
              <Check size={14} /> {isCalibrating ? 'Proses' : 'Siap'}
            </span>
          </div>
          <div className="py-2 flex items-center justify-between">
            <div>
              <div className="font-semibold text-slate-900">Saliva pH Module (J4)</div>
              <div className="text-[10px] text-slate-500">Saluran Mikrofluida Terpisah</div>
            </div>
            <span className="font-bold text-emerald-700 flex items-center gap-1">
              <Check size={14} /> {isCalibrating ? 'Proses' : 'Siap'}
            </span>
          </div>
        </div>

        <div className="text-[10px] text-slate-400 mt-2">Kalibrasi terakhir: {lastCalibrated}</div>

        {calStep > 0 && (
          <div className="mt-2">
            <div className="h-1.5 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-1.5 rounded-full transition-all duration-500"
                style={{ width: `${(calStep / 3) * 100}%`, background: TEAL }}
              />
            </div>
            <div className="text-[11px] font-semibold text-teal-700 mt-1">{calLabels[calStep - 1]}</div>
          </div>
        )}

        <button
          type="button"
          disabled={isCalibrating}
          onClick={() => setCalStep(1)}
          className="mt-3 w-full rounded-xl py-2.5 text-xs font-bold text-white flex items-center justify-center gap-1.5 disabled:opacity-60"
          style={{ background: TEAL }}
        >
          <RefreshCw size={14} className={isCalibrating ? 'animate-spin' : ''} />
          Uji Bilas & Kalibrasi Dual-Sensor
        </button>
      </div>

      {/* Disclaimer Klinis */}
      <div className="rounded-2xl p-3.5 bg-amber-50/90 border border-amber-200">
        <div className="flex items-center gap-1.5 font-bold text-xs text-amber-900 mb-1">
          <AlertTriangle size={14} />
          Disclaimer Klinis & Batasan Alat
        </div>
        <p className="text-[11px] leading-relaxed text-amber-900/90">
          SPUNTECT berfungsi sebagai sistem pemantauan paparan dietari dan edukasi preventif kesehatan gigi. Perangkat ini bukan alat diagnosis karies atau erosi gigi serta tidak menggantikan pemeriksaan klinis oleh dokter gigi.
        </p>
      </div>
    </div>
  );
}

/* ============================================================================
   MAIN APP SHELL (PERSISTENT TOP STATUS PILL + 4-TAB NAVIGATION)
   ============================================================================ */
export default function App() {
  const [activeTab, setActiveTab] = useState(0);
  const [spoonConnected, setSpoonConnected] = useState(true);
  const [selectedMealType, setSelectedMealType] = useState('Sarapan');
  const [appData, setAppData] = useState(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
    } catch {
      // Abaikan jika penyimpanan penuh
    }
  }, [appData]);

  const handleRecordSession = (foodItem, baselinePh) => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');

    setAppData((prev) => {
      const updatedTrend = [...prev.trendScores];
      updatedTrend[6] = foodItem.skor;
      const newSession = {
        id: Date.now(),
        dayGroup: 'Hari ini',
        time: `${hh}.${mm}`,
        mealType: selectedMealType,
        title: foodItem.nama,
        foodPh: foodItem.ph,
        baselinePh,
        skor: foodItem.skor,
        recoveryMin: foodItem.recoveryMin,
        cur: foodItem.cur
      };
      return {
        ...prev,
        trendScores: updatedTrend,
        sessions: [newSession, ...prev.sessions].slice(0, 25)
      };
    });
  };

  const navItems = [
    { label: 'Beranda', Icon: Home },
    { label: 'Sesi Live', Icon: Activity },
    { label: 'Tren', Icon: TrendingUp },
    { label: 'Profil', Icon: User }
  ];

  return (
    <div
      className="max-w-md mx-auto h-full flex flex-col shadow-2xl border-x border-slate-200"
      style={{ background: '#F1F5F9', color: NAVY, maxHeight: 920 }}
    >
      {/* Top Bar dengan Pill Status Koneksi Perangkat (Gaya Screenshot Referensi) */}
      <header className="bg-white/95 backdrop-blur border-b border-slate-200 px-4 py-2.5 flex items-center justify-between shrink-0">
        <div className="flex items-center gap-1.5">
          <span className="w-2.5 h-2.5 rounded-full" style={{ background: TEAL }} />
          <span className="font-extrabold tracking-tight text-sm text-slate-900">SPUNTECT</span>
        </div>

        <button
          onClick={() => setSpoonConnected((prev) => !prev)}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[10px] font-bold border transition ${
            spoonConnected
              ? 'bg-emerald-50 border-emerald-200 text-emerald-800'
              : 'bg-slate-100 border-slate-300 text-slate-600'
          }`}
          title="Ketuk untuk mengubah status koneksi sendok"
        >
          <Bluetooth size={11} className={spoonConnected ? 'text-emerald-600' : 'text-slate-400'} />
          {spoonConnected ? 'SPUNTECT BLE • 88%' : 'KETUK HUBUNGKAN SENDOK'}
        </button>
      </header>

      {/* Konten Utama */}
      <main className="flex-1 overflow-y-auto p-4">
        {activeTab === 0 && (
          <BerandaTab
            userName={appData.userName}
            sessions={appData.sessions}
            selectedMealType={selectedMealType}
            onSelectMealType={setSelectedMealType}
            onStartLiveSession={() => setActiveTab(1)}
            criticalPhThreshold={appData.criticalPhThreshold}
          />
        )}

        {activeTab === 1 && (
          <SesiLiveTab
            mealType={selectedMealType}
            criticalPhThreshold={appData.criticalPhThreshold}
            brushDelayTarget={appData.brushDelayTarget}
            onRecordSession={handleRecordSession}
          />
        )}

        {activeTab === 2 && (
          <TrenTab trendScores={appData.trendScores} sessions={appData.sessions} />
        )}

        {activeTab === 3 && (
          <ProfilTab
            userName={appData.userName}
            onUpdateUserName={(name) => setAppData((p) => ({ ...p, userName: name }))}
            lastCalibrated={appData.lastCalibrated}
            onCalibrationComplete={(label) => setAppData((p) => ({ ...p, lastCalibrated: label }))}
            criticalPhThreshold={appData.criticalPhThreshold}
            onUpdateCriticalPh={(val) => setAppData((p) => ({ ...p, criticalPhThreshold: val }))}
            brushDelayTarget={appData.brushDelayTarget}
            onUpdateBrushDelay={(val) => setAppData((p) => ({ ...p, brushDelayTarget: val }))}
            careCircle={appData.careCircle}
            onAddCareMember={(name, role) =>
              setAppData((p) => ({
                ...p,
                careCircle: [
                  ...p.careCircle,
                  {
                    id: Date.now(),
                    name,
                    role,
                    initials: name
                      .split(' ')
                      .map((w) => w[0])
                      .join('')
                      .slice(0, 2)
                      .toUpperCase()
                  }
                ]
              }))
            }
            onRemoveCareMember={(id) =>
              setAppData((p) => ({
                ...p,
                careCircle: p.careCircle.filter((m) => m.id !== id)
              }))
            }
          />
        )}
      </main>

      {/* Navigasi Bawah 4 Tab */}
      <nav
        className="flex border-t border-slate-200 bg-white shrink-0"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        {navItems.map(({ label, Icon }, i) => {
          const active = activeTab === i;
          return (
            <button
              key={label}
              onClick={() => setActiveTab(i)}
              className="flex-1 py-2.5 flex flex-col items-center gap-0.5 text-[11px] font-bold transition"
              style={{ color: active ? TEAL : '#94A3B8' }}
            >
              <Icon size={20} strokeWidth={active ? 2.4 : 2} />
              {label}
            </button>
          );
        })}
      </nav>
    </div>
  );
}
