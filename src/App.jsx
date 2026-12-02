import React, { useState, useEffect } from 'react';
import {
  Home,
  Clock,
  User,
  Bluetooth,
  Check,
  RefreshCw,
  Shield,
  Info,
  Droplets,
  AlertTriangle,
  TrendingUp,
  Utensils,
  Coffee,
  Save
} from 'lucide-react';

const NAVY = '#0F172A';
const TEAL = '#0D9488';
const GR = '#16A34A';
const YE = '#EAB308';
const RD = '#DC2626';

const STORAGE_KEY = 'spuntect_offline_state_v1';

const FOODS = {
  jus: {
    nama: 'Jus Jeruk Kemasan',
    ph: 3.4,
    lbl: 'Asam Tinggi',
    skor: 62,
    st: 'Waspada',
    col: YE,
    recoveryMin: 28,
    cur: [4.9, 5.1, 5.4, 6.1],
    rec: 'Tunda menyikat gigi selama 30 menit karena pH saliva masih di bawah 5.5. Berkumurlah dengan air putih untuk membantu netralisasi asam.'
  },
  kopi: {
    nama: 'Kopi Susu Gula Aren',
    ph: 5.1,
    lbl: 'Asam Sedang',
    skor: 74,
    st: 'Waspada',
    col: YE,
    recoveryMin: 18,
    cur: [5.3, 5.6, 6.2, 6.6],
    rec: 'pH saliva sempat turun mendekati 5.5. Tunggu sekitar 15 menit sebelum menyikat gigi dan berkumurlah dengan air putih. Kelompokkan minuman manis pada waktu makan utama.'
  },
  air: {
    nama: 'Air Mineral',
    ph: 7.0,
    lbl: 'Netral',
    skor: 92,
    st: 'Aman',
    col: GR,
    recoveryMin: 5,
    cur: [6.8, 6.8, 6.9, 6.9],
    rec: 'pH saliva tetap stabil di atas 5.5. Kamu boleh menyikat gigi sesuai rutinitas. Pertahankan kebiasaan ini.'
  }
};

const MIN = [0, 5, 15, 30];
const DEFAULT_TREND = [55, 49, 52, 44, 45, 84, 62];
const DAYS_LABEL = ['6 hari lalu', '5 hari lalu', '4 hari lalu', '3 hari lalu', '2 hari lalu', 'Kemarin', 'Hari ini'];

const DEFAULT_SESSIONS = [
  { id: 1, time: 'Hari ini 07.30', title: 'Sarapan & Kopi', skor: 62, recoveryMin: 26 },
  { id: 2, time: 'Kemarin 19.15', title: 'Makan Malam', skor: 84, recoveryMin: 12 },
  { id: 3, time: '2 hari lalu 14.00', title: 'Minuman Bersoda', skor: 45, recoveryMin: 41 }
];

const getScoreColor = (s) => (s >= 80 ? GR : s >= 50 ? YE : RD);

function loadInitialState() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return {
        userName: parsed.userName || 'Ahmad',
        trendScores: Array.isArray(parsed.trendScores) && parsed.trendScores.length === 7 ? parsed.trendScores : DEFAULT_TREND,
        sessions: Array.isArray(parsed.sessions) ? parsed.sessions : DEFAULT_SESSIONS,
        lastCalibrated: parsed.lastCalibrated || '3 hari lalu'
      };
    }
  } catch {
    // Fallback jika localStorage diblokir
  }
  return {
    userName: 'Ahmad',
    trendScores: DEFAULT_TREND,
    sessions: DEFAULT_SESSIONS,
    lastCalibrated: '3 hari lalu'
  };
}

function Curve({ pts }) {
  const [tip, setTip] = useState(null);
  const x = (m) => 44 + (m / 30) * 236;
  const y = (v) => 16 + ((7.5 - v) / 3) * 130;
  const d = pts.map((v, i) => `${x(MIN[i])},${y(v)}`).join(' ');

  return (
    <svg viewBox="0 0 300 195" className="w-full" role="img" aria-label="Kurva pemulihan pH saliva">
      {[5, 6, 7].map((v) => (
        <g key={v}>
          <line x1="40" x2="290" y1={y(v)} y2={y(v)} stroke="#E2E8F0" />
          <text x="30" y={y(v) + 3} fontSize="9" textAnchor="end" fill="#64748B">
            {v}
          </text>
        </g>
      ))}
      <line x1="40" x2="290" y1={y(5.5)} y2={y(5.5)} stroke={RD} strokeDasharray="5 4" strokeWidth="1.5" />
      <text x="290" y={y(5.5) + 11} fontSize="8.5" textAnchor="end" fill={RD}>
        Ambang kritis 5.5
      </text>
      <line x1="40" x2="290" y1={y(6.8)} y2={y(6.8)} stroke={TEAL} strokeDasharray="2 3" />
      <text x="42" y={y(6.8) - 4} fontSize="8.5" fill={TEAL}>
        Baseline 6.8
      </text>
      <polyline points={d} fill="none" stroke={TEAL} strokeWidth="3" strokeLinejoin="round" />
      {pts.map((v, i) => (
        <g key={i} onClick={() => setTip(i)} style={{ cursor: 'pointer' }}>
          <circle cx={x(MIN[i])} cy={y(v)} r="12" fill="transparent" />
          <circle
            cx={x(MIN[i])}
            cy={y(v)}
            r={tip === i ? 6 : 4.5}
            fill={v < 5.5 ? RD : TEAL}
            stroke="#fff"
            strokeWidth="2"
          />
          <text x={x(MIN[i])} y="176" fontSize="9" textAnchor="middle" fill="#64748B">
            {`Menit ${MIN[i]}`}
          </text>
        </g>
      ))}
      {tip !== null && (
        <g>
          <rect
            x={Math.min(Math.max(x(MIN[tip]) - 28, 40), 232)}
            y={y(pts[tip]) - 30}
            width="56"
            height="20"
            rx="6"
            fill={NAVY}
          />
          <text
            x={Math.min(Math.max(x(MIN[tip]), 68), 260)}
            y={y(pts[tip]) - 16}
            fontSize="10"
            textAnchor="middle"
            fill="#fff"
          >
            {`pH ${pts[tip].toFixed(1)}`}
          </text>
        </g>
      )}
    </svg>
  );
}

function Beranda({ userName, onRecordSession }) {
  const [base, setBase] = useState(null);
  const [busy, setBusy] = useState(false);
  const [food, setFood] = useState(null);
  const [res, setRes] = useState(false);

  const f = food && FOODS[food];

  const handleUkurBaseline = () => {
    setBusy(true);
    setTimeout(() => {
      setBase(6.8);
      setBusy(false);
    }, 800);
  };

  const handleSimulateRecovery = () => {
    if (!food) return;
    setRes(true);
    onRecordSession(FOODS[food]);
  };

  const handleReset = () => {
    setBase(null);
    setFood(null);
    setRes(false);
  };

  const renderStepHeader = (num, title, active) => (
    <div className="flex items-center gap-2 mb-2">
      <span
        className={`w-6 h-6 rounded-full text-xs font-bold flex items-center justify-center ${
          active ? 'text-white' : 'bg-slate-200 text-slate-500'
        }`}
        style={{ background: active ? TEAL : undefined }}
      >
        {num}
      </span>
      <span className="font-semibold text-sm">{title}</span>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="rounded-2xl p-4 text-white" style={{ background: NAVY }}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2.5">
            <span className="w-9 h-9 rounded-xl flex items-center justify-center shrink-0" style={{ background: TEAL }}>
              <Shield size={19} className="text-white" />
            </span>
            <div>
              <div className="font-extrabold tracking-wide leading-none">SPUNTECT</div>
              <div className="text-[10px] text-slate-300 mt-1">
                Spoon for Predictive Nutrition and Tooth Protection
              </div>
            </div>
          </div>
          <Utensils size={18} className="text-teal-300 shrink-0" />
        </div>
        <div className="mt-3 text-lg font-bold">Halo, {userName}</div>
        <div
          className="mt-1.5 inline-flex items-center gap-1.5 text-[11px] font-semibold rounded-full px-3 py-1"
          style={{ background: 'rgba(22,163,74,.2)', color: '#86EFAC' }}
        >
          <Bluetooth size={12} />
          SPUNTECT v1.0 Terhubung • Baterai 88%
        </div>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
        <div className="flex justify-between items-center mb-3">
          <h2 className="font-bold text-slate-900">Simulator Sesi Konsumsi</h2>
          {(base || food) && (
            <button
              onClick={handleReset}
              className="text-xs font-semibold flex items-center gap-1"
              style={{ color: TEAL }}
            >
              <RefreshCw size={13} />
              Ulangi
            </button>
          )}
        </div>

        {renderStepHeader(1, 'Before Eating', true)}
        <button
          onClick={handleUkurBaseline}
          disabled={busy || Boolean(base)}
          className="w-full rounded-xl py-2.5 text-sm font-semibold text-white disabled:opacity-60 transition"
          style={{ background: TEAL }}
        >
          {busy ? 'Mengukur...' : '1. Ukur Baseline Saliva'}
        </button>
        {base && (
          <div className="mt-2 flex items-center gap-2 text-sm rounded-xl px-3 py-2 bg-green-50 text-green-800">
            <Check size={16} />
            <span>
              pH Saliva Awal: <b>{base.toFixed(1)}</b> (Normal)
            </span>
          </div>
        )}

        <div className={`mt-4 transition-opacity ${base ? '' : 'opacity-40 pointer-events-none'}`}>
          {renderStepHeader(2, 'During Eating', Boolean(base))}
          <div className="space-y-2">
            {Object.entries(FOODS).map(([key, item]) => (
              <button
                key={key}
                onClick={() => {
                  setFood(key);
                  setRes(false);
                }}
                className={`w-full text-left rounded-xl border px-3 py-2.5 text-sm flex items-center justify-between transition ${
                  food === key ? 'border-teal-600 bg-teal-50' : 'border-slate-200 bg-white hover:bg-slate-50'
                }`}
              >
                <span className="flex items-center gap-2 font-medium text-slate-800">
                  {key === 'air' ? (
                    <Droplets size={16} style={{ color: TEAL }} />
                  ) : (
                    <Coffee size={16} style={{ color: TEAL }} />
                  )}
                  {item.nama}
                </span>
                <span
                  className="text-[11px] font-semibold"
                  style={{ color: key === 'air' ? GR : key === 'kopi' ? '#CA8A04' : RD }}
                >
                  {`pH ${item.ph.toFixed(1)} • ${item.lbl}`}
                </span>
              </button>
            ))}
          </div>
        </div>

        <div className={`mt-4 transition-opacity ${food ? '' : 'opacity-40 pointer-events-none'}`}>
          {renderStepHeader(3, 'After Eating', Boolean(food))}
          <button
            onClick={handleSimulateRecovery}
            className="w-full rounded-xl py-2.5 text-sm font-semibold text-white transition"
            style={{ background: NAVY }}
          >
            3. Simulasi Pemulihan Saliva (30 Menit)
          </button>
        </div>
      </div>

      {res && f && (
        <div className="space-y-4">
          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
            <div className="text-xs font-semibold text-slate-500">SKOR PAPARAN DIETARI</div>
            <div className="flex items-end justify-between mt-1">
              <div>
                <span className="text-5xl font-extrabold" style={{ color: f.col }}>
                  {f.skor}
                </span>
                <span className="text-slate-400 font-medium">/100</span>
              </div>
              <span className="text-white text-xs font-bold rounded-full px-3 py-1 mb-1" style={{ background: f.col }}>
                {f.st}
              </span>
            </div>
            <div className="h-2 rounded-full bg-slate-100 mt-3 overflow-hidden">
              <div className="h-2 rounded-full transition-all duration-500" style={{ width: `${f.skor}%`, background: f.col }} />
            </div>
            <div className="text-[11px] text-slate-500 mt-2">{`${f.nama} (pH ${f.ph.toFixed(1)}) • Tersimpan ke Riwayat`}</div>
          </div>

          <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
            <h3 className="font-bold text-sm mb-1">Kurva Pemulihan pH Saliva</h3>
            <div className="text-[11px] text-slate-500 mb-1">Ketuk titik pada grafik untuk melihat nilai pH</div>
            <Curve key={food} pts={f.cur} />
          </div>

          <div className="rounded-2xl p-4 text-white" style={{ background: NAVY }}>
            <div className="flex items-center gap-2 font-bold text-sm mb-1" style={{ color: '#5EEAD4' }}>
              <Info size={16} />
              Rekomendasi Edukatif Preventif
            </div>
            <p className="text-sm leading-relaxed text-slate-200">{f.rec}</p>
          </div>
        </div>
      )}
    </div>
  );
}

function Riwayat({ trendScores, sessions }) {
  const [sel, setSel] = useState(6);
  const x = (i) => 30 + i * 42;
  const y = (v) => 110 - ((v - 30) / 60) * 90;
  const delta = trendScores[6] - trendScores[3];

  return (
    <div className="space-y-4">
      <div className="flex items-center justify-between">
        <h1 className="text-xl font-extrabold">Riwayat</h1>
        <span className="text-[11px] font-medium text-slate-500">Mode Offline Lokal</span>
      </div>

      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
        <div>
          <div className="font-bold text-sm">Tren Skor Paparan 7 Hari</div>
          <div
            className="flex items-center gap-1 text-sm font-semibold mt-1"
            style={{ color: delta >= 0 ? GR : RD }}
          >
            <TrendingUp size={16} />
            {delta >= 0
              ? `+${delta} poin membaik dari 3 hari lalu`
              : `${delta} poin dari 3 hari lalu`}
          </div>
        </div>

        <svg viewBox="0 0 300 140" className="w-full mt-2" role="img" aria-label="Tren skor 7 hari">
          {[40, 60, 80].map((v) => (
            <g key={v}>
              <line x1="26" x2="292" y1={y(v)} y2={y(v)} stroke="#E2E8F0" />
              <text x="20" y={y(v) + 3} fontSize="8" textAnchor="end" fill="#64748B">
                {v}
              </text>
            </g>
          ))}
          <polyline
            points={trendScores.map((v, i) => `${x(i)},${y(v)}`).join(' ')}
            fill="none"
            stroke={TEAL}
            strokeWidth="3"
            strokeLinejoin="round"
          />
          {trendScores.map((v, i) => (
            <g key={i} onClick={() => setSel(i)} style={{ cursor: 'pointer' }}>
              <circle cx={x(i)} cy={y(v)} r="12" fill="transparent" />
              <circle
                cx={x(i)}
                cy={y(v)}
                r={sel === i ? 7 : 5}
                fill={getScoreColor(v)}
                stroke="#fff"
                strokeWidth="2"
              />
              <text
                x={x(i)}
                y="132"
                fontSize="8.5"
                textAnchor="middle"
                fill={sel === i ? TEAL : '#64748B'}
                fontWeight={sel === i ? '700' : '400'}
              >
                {i === 6 ? 'Hari ini' : `H-${6 - i}`}
              </text>
            </g>
          ))}
        </svg>

        <div className="text-xs rounded-xl bg-slate-50 px-3 py-2 flex justify-between">
          <span>{DAYS_LABEL[sel]}</span>
          <b style={{ color: getScoreColor(trendScores[sel]) }}>Skor {trendScores[sel]}</b>
        </div>
      </div>

      <div className="font-bold text-sm">Sesi Makan ({sessions.length})</div>
      <div className="space-y-2.5">
        {sessions.map((s) => (
          <div
            key={s.id}
            className="bg-white rounded-2xl p-3 shadow-sm border border-slate-200 flex items-center gap-3"
          >
            <div
              className="w-12 h-12 rounded-xl text-white font-extrabold flex items-center justify-center shrink-0"
              style={{ background: getScoreColor(s.skor) }}
            >
              {s.skor}
            </div>
            <div className="flex-1 min-w-0">
              <div className="font-semibold text-sm truncate">{s.title}</div>
              <div className="text-[11px] text-slate-500">{s.time}</div>
            </div>
            <div className="text-right shrink-0">
              <div className="text-[10px] text-slate-500">Pemulihan pH</div>
              <div className="text-sm font-bold" style={{ color: NAVY }}>
                {s.recoveryMin} mnt
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Profil({ userName, onUpdateUserName, lastCalibrated, onCalibrationComplete }) {
  const [nameInput, setNameInput] = useState(userName);
  const [savedNotice, setSavedNotice] = useState(false);
  const [st, setSt] = useState(0);

  const labels = [
    'Bilas sensor dengan air...',
    'Kalibrasi larutan pH 7.0...',
    'Kalibrasi larutan pH 4.0...',
    'Selesai'
  ];

  useEffect(() => {
    setNameInput(userName);
  }, [userName]);

  useEffect(() => {
    if (st > 0 && st < 3) {
      const t = setTimeout(() => setSt(st + 1), 900);
      return () => clearTimeout(t);
    }
    if (st === 3) {
      onCalibrationComplete('Baru saja');
    }
  }, [st, onCalibrationComplete]);

  const handleSaveName = (e) => {
    e.preventDefault();
    const cleaned = nameInput.trim();
    if (!cleaned) return;
    onUpdateUserName(cleaned);
    setSavedNotice(true);
    setTimeout(() => setSavedNotice(false), 2000);
  };

  const run = st > 0 && st < 3;

  const renderSensorRow = (name, sub) => (
    <div className="flex items-center justify-between py-3 border-b border-slate-100 last:border-0">
      <div className="pr-2">
        <div className="text-sm font-semibold">{name}</div>
        <div className="text-[11px] text-slate-500">{sub}</div>
      </div>
      <span
        className="flex items-center gap-1 text-xs font-bold whitespace-nowrap"
        style={{ color: run ? '#CA8A04' : GR }}
      >
        {run ? 'Memproses' : <Check size={15} strokeWidth={3} />}
        {!run && 'Terkalibrasi'}
      </span>
    </div>
  );

  return (
    <div className="space-y-4">
      <div className="rounded-2xl p-4 flex items-center gap-3 text-white" style={{ background: NAVY }}>
        <div
          className="w-14 h-14 rounded-full flex items-center justify-center shrink-0"
          style={{ background: TEAL }}
        >
          <User size={28} className="text-white" />
        </div>
        <div className="min-w-0">
          <div className="font-bold text-lg truncate">{userName}</div>
          <div className="text-xs text-slate-300">Pengguna SPUNTECT • Data Tersimpan Offline</div>
        </div>
      </div>

      <form onSubmit={handleSaveName} className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
        <label htmlFor="spuntect-username" className="block font-bold text-sm mb-2">
          Nama Pengguna
        </label>
        <div className="flex gap-2">
          <input
            id="spuntect-username"
            type="text"
            value={nameInput}
            onChange={(e) => setNameInput(e.target.value)}
            placeholder="Masukkan nama pengguna"
            maxLength={32}
            className="flex-1 rounded-xl border border-slate-300 px-3 py-2 text-sm focus:outline-none focus:border-teal-600"
          />
          <button
            type="submit"
            className="rounded-xl px-4 py-2 text-sm font-semibold text-white flex items-center gap-1.5 shrink-0"
            style={{ background: TEAL }}
          >
            <Save size={15} />
            Simpan
          </button>
        </div>
        {savedNotice && (
          <div className="mt-2 text-xs font-semibold text-green-700 flex items-center gap-1">
            <Check size={14} />
            Nama pengguna berhasil disimpan ke perangkat.
          </div>
        )}
      </form>

      <div className="bg-white rounded-2xl p-4 shadow-sm border border-slate-200">
        <div className="font-bold mb-1">Status Kalibrasi Sensor</div>
        {renderSensorRow('Food pH Sensor', 'Cekungan Sendok')}
        {renderSensorRow('Saliva pH Module', 'Jalur Mikrofluida')}
        <div className="text-[11px] text-slate-500 mt-2">Kalibrasi terakhir: {lastCalibrated}</div>
        {st > 0 && (
          <div className="mt-2">
            <div className="h-2 rounded-full bg-slate-100 overflow-hidden">
              <div
                className="h-2 rounded-full transition-all duration-500"
                style={{ width: `${(st / 3) * 100}%`, background: TEAL }}
              />
            </div>
            <div className="text-xs mt-1 font-medium" style={{ color: TEAL }}>
              {labels[st - 1]}
            </div>
          </div>
        )}
        <button
          disabled={run}
          onClick={() => setSt(1)}
          className="mt-3 w-full rounded-xl py-2.5 text-sm font-semibold text-white flex items-center justify-center gap-2 disabled:opacity-60 transition"
          style={{ background: TEAL }}
        >
          <RefreshCw size={16} />
          Uji Bilas & Kalibrasi Ulang
        </button>
      </div>

      <div className="rounded-2xl p-4 border" style={{ background: '#FFFBEB', borderColor: '#FDE68A' }}>
        <div className="flex items-center gap-2 font-bold text-sm mb-1" style={{ color: '#92400E' }}>
          <AlertTriangle size={16} />
          Disclaimer Klinis
        </div>
        <p className="text-xs leading-relaxed text-amber-900">
          SPUNTECT adalah alat pemantauan paparan dietari dan edukasi preventif personal. SPUNTECT bukan alat diagnosis
          penyakit gigi dan mulut serta tidak menggantikan pemeriksaan oleh dokter gigi.
        </p>
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState(0);
  const [appData, setAppData] = useState(loadInitialState);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(appData));
    } catch {
      // Abaikan jika kuota penyimpanan penuh
    }
  }, [appData]);

  const handleRecordSession = (foodItem) => {
    const now = new Date();
    const hh = String(now.getHours()).padStart(2, '0');
    const mm = String(now.getMinutes()).padStart(2, '0');

    setAppData((prev) => {
      const updatedTrend = [...prev.trendScores];
      updatedTrend[6] = foodItem.skor;
      const newSession = {
        id: Date.now(),
        time: `Hari ini ${hh}.${mm}`,
        title: foodItem.nama,
        skor: foodItem.skor,
        recoveryMin: foodItem.recoveryMin
      };
      return {
        ...prev,
        trendScores: updatedTrend,
        sessions: [newSession, ...prev.sessions].slice(0, 20)
      };
    });
  };

  const handleUpdateUserName = (newName) => {
    setAppData((prev) => ({ ...prev, userName: newName }));
  };

  const handleCalibrationComplete = (label) => {
    setAppData((prev) => ({ ...prev, lastCalibrated: label }));
  };

  const tabs = [
    { label: 'Beranda', Icon: Home },
    { label: 'Riwayat', Icon: Clock },
    { label: 'Profil', Icon: User }
  ];

  return (
    <div
      className="max-w-md mx-auto h-full flex flex-col shadow-2xl"
      style={{ background: '#F8FAFC', color: NAVY, maxHeight: 900 }}
    >
      <div className="flex-1 overflow-y-auto p-4">
        {tab === 0 && (
          <Beranda userName={appData.userName} onRecordSession={handleRecordSession} />
        )}
        {tab === 1 && (
          <Riwayat trendScores={appData.trendScores} sessions={appData.sessions} />
        )}
        {tab === 2 && (
          <Profil
            userName={appData.userName}
            onUpdateUserName={handleUpdateUserName}
            lastCalibrated={appData.lastCalibrated}
            onCalibrationComplete={handleCalibrationComplete}
          />
        )}
      </div>

      <nav
        className="flex border-t border-slate-200 bg-white shrink-0"
        style={{ paddingBottom: 'env(safe-area-inset-bottom, 0px)' }}
      >
        {tabs.map(({ label, Icon }, i) => (
          <button
            key={label}
            onClick={() => setTab(i)}
            className="flex-1 py-2.5 flex flex-col items-center gap-0.5 text-[11px] font-semibold transition"
            style={{ color: tab === i ? TEAL : '#94A3B8' }}
          >
            <Icon size={22} strokeWidth={tab === i ? 2.4 : 2} />
            {label}
          </button>
        ))}
      </nav>
    </div>
  );
}
