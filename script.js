// script.js - Pengelolaan data materi & interaktivitas halaman

// ==========================================
// DATA MATERI ROTARY INDEXING TRAINER
// ==========================================

const DATA_PANDUAN = [
    {
        judul: "1. Prosedur Awal (Wajib Sebelum Operasi)",
        tipe: "ol",
        langkah: [
            `Nyalakan catu daya 12V DC dan pastikan layar LCD 16x2 menyala (<code class="bg-slate-100 text-amber-700 px-1.5 py-0.5 rounded font-mono text-xs">IDLE! POS:ST-1</code>).`,
            `Lakukan <strong>HOMING</strong> terlebih dahulu agar posisi 0° (ST-1) terkunci oleh sensor NJK-5002C (ditandai bunyi <em>beep 2x</em> dan tanda <code class="bg-slate-100 text-amber-700 px-1.5 py-0.5 rounded font-mono text-xs">!</code> hilang).`
        ]
    },
    {
        judul: "2. Fungsi Kontrol Panel Fisik",
        tipe: "ul",
        langkah: [
            `<strong>Tombol Hijau (START / RESUME):</strong> Memulai siklus <code class="bg-slate-100 text-amber-700 px-1.5 py-0.5 rounded font-mono text-xs">AUTO</code> atau menuju target <code class="bg-slate-100 text-amber-700 px-1.5 py-0.5 rounded font-mono text-xs">MODE</code> (jeda di setiap pos perantara), serta melanjutkan proses saat <code class="bg-slate-100 text-amber-700 px-1.5 py-0.5 rounded font-mono text-xs">PAUSED</code>.`,
            `<strong>Tombol Kuning (INDEXING / HOMING):</strong> Tekan singkat untuk maju +1 station (60°). Tekan &amp; tahan 1,5–2 detik untuk menjalankan <code class="bg-slate-100 text-amber-700 px-1.5 py-0.5 rounded font-mono text-xs">HOMING</code>.`,
            `<strong>Tombol Merah (STOP / PAUSE):</strong> Menjeda siklus (<em>Controlled Pause</em>); meja wajib menyelesaikan gerakan dan berhenti tepat di station tujuan berikutnya.`,
            `<strong>Rotary Encoder:</strong> Putar untuk memilih menu (<code class="bg-slate-100 text-amber-700 px-1.5 py-0.5 rounded font-mono text-xs">SPEED</code>, <code class="bg-slate-100 text-amber-700 px-1.5 py-0.5 rounded font-mono text-xs">DELAY</code>, <code class="bg-slate-100 text-amber-700 px-1.5 py-0.5 rounded font-mono text-xs">MODE</code>, <code class="bg-slate-100 text-amber-700 px-1.5 py-0.5 rounded font-mono text-xs">DIR</code>). Tekan knop (<code class="bg-slate-100 text-amber-700 px-1.5 py-0.5 rounded font-mono text-xs">SW</code>) untuk masuk/keluar mode ubah nilai sekaligus menyimpan ke memori ESP32.`
        ]
    },
    {
        judul: "3. Koneksi & Kontrol via Smartphone",
        tipe: "ul",
        langkah: [
            `Hubungkan Wi-Fi HP ke SSID: <code class="bg-slate-100 text-amber-700 px-1.5 py-0.5 rounded font-mono text-xs">ROTARY INDEXING TRAINER</code> (tanpa password).`,
            `Buka browser lalu akses <code class="bg-slate-100 text-amber-700 px-1.5 py-0.5 rounded font-mono text-xs">http://192.168.4.1</code> (atau <code class="bg-slate-100 text-amber-700 px-1.5 py-0.5 rounded font-mono text-xs">http://indexing.local</code>).`,
            `Panel fisik dan smartphone dapat digunakan bersamaan secara <em>real-time</em>.`,
            `Ketuk lingkaran ST-1 s/d ST-6 untuk menggerakkan meja langsung menuju pos tersebut sambil tetap berhenti jeda (<code class="bg-slate-100 text-amber-700 px-1.5 py-0.5 rounded font-mono text-xs">DELAY</code>) di tiap pos perantara.`
        ]
    }
];

const DATA_SPESIFIKASI = {
    teknis: [
        { label: "Kontroler", detail: "ESP32 DevKit V1 (30-pin) + Expansion Shield (Dual-Core: Core 1 Motor, Core 0 Web)." },
        { label: "Aktuator & Driver", detail: "Motor Stepper NEMA 17 (1,8°) + TMC2208 V2.0 (1/16 microstep)." },
        { label: "Transmisi", detail: "Pulley GT2 20T : 60T (rasio reduksi 1:3) & Timing Belt GT2." },
        { label: "Sensor & HMI", detail: "Hall Effect NJK-5002C (NPN NO, proteksi dioda 1N4148), LCD 16x2 I2C, Rotary Encoder KY-040, Buzzer Aktif, 3 Push Button TAB XB7, Step-Down LM2596S." }
    ],
    rumusKalibrasi: "(200 × 16 × 3) ÷ 6 = 1.600 pulsa / 60°",
    troubleshooting: [
        { masalah: "Layar LCD kosong", solusi: `Putar trimpot kontras modul I2C atau cek alamat <code class="bg-slate-100 text-amber-700 px-1.5 py-0.5 rounded font-mono text-xs">0x27</code> / <code class="bg-slate-100 text-amber-700 px-1.5 py-0.5 rounded font-mono text-xs">0x3F</code>.` },
        { masalah: "Arah CW/CCW terbalik", solusi: `Ubah <code class="bg-slate-100 text-amber-700 px-1.5 py-0.5 rounded font-mono text-xs">INVERT_MOTOR_DIR = true</code> di <code class="bg-slate-100 text-amber-700 px-1.5 py-0.5 rounded font-mono text-xs">Config.h</code>.` },
        { masalah: "Homing tidak berhenti tepat", solusi: `Geser posisi fisik sensor NJK-5002C agar sejajar magnet ST-1.` }
    ]
};

// Cukup 1 Video Tutorial
const DATA_VIDEO = [
    {
        judul: "Tutorial Lengkap Rotary Indexing Trainer",
        durasi: "10:00",
        deskripsi: "Panduan lengkap pengoperasian panel fisik, proses homing, serta kontrol via smartphone.",
        embedUrl: "https://www.youtube.com/embed/dQw4w9WgXcQ" // Ganti dengan link embed YouTube Anda
    }
];

// Data Anggota Penyusun Trainer (5 Orang - sesuai foto)
// Isi properti 'foto' dengan path file gambar lokal (misal: "assets/images/imam.jpg") atau URL foto.
const DATA_ANGGOTA = [
    {
        no: 1,
        nama: "IMAM MURAD",
        peran: "Anggota Tim",
        id: "241010100583",
        foto: ""
    },
    {
        no: 2,
        nama: "MOHAMAD IQBAL SOLIKIN",
        peran: "Anggota Tim",
        id: "241010100542",
        foto: ""
    },
    {
        no: 3,
        nama: "KHAIRUL ANWAR",
        peran: "Anggota Tim",
        id: "241010100361",
        foto: ""
    },
    {
        no: 4,
        nama: "FACHRY TANZIL",
        peran: "Anggota Tim",
        id: "241010100410",
        foto: "fachry.jpeg"
    },
    {
        no: 5,
        nama: "ANGGI PRASETIO",
        peran: "Anggota Tim",
        id: "241010100611",
        foto: ""
    }
];

// ==========================================
// LOGIKA NAVIGASI & RENDER HALAMAN
// ==========================================

let currentTab = 'beranda';

function toggleSidebar() {
    const sidebar = document.getElementById('sidebar');
    const overlay = document.getElementById('sidebar-overlay');
    sidebar.classList.toggle('-translate-x-full');
    overlay.classList.toggle('hidden');
}

function switchTab(tabName) {
    currentTab = tabName;
    
    // Update status aktif di sidebar
    document.querySelectorAll('.nav-btn').forEach(btn => {
        btn.classList.toggle('active', btn.dataset.tab === tabName);
    });

    // Update judul header
    const titles = {
        beranda: 'Beranda',
        panduan: 'Panduan Operasional',
        spesifikasi: 'Spesifikasi & Kalibrasi',
        video: 'Video Tutorial',
        anggota: 'Tim Penyusun'
    };
    document.getElementById('page-title').textContent = titles[tabName] || 'Dashboard';

    // Tutup sidebar otomatis di mobile setelah klik menu
    if (window.innerWidth < 1024) {
        const sidebar = document.getElementById('sidebar');
        if (!sidebar.classList.contains('-translate-x-full')) {
            toggleSidebar();
        }
    }

    renderContent(document.getElementById('global-search')?.value || '');
}

function handleSearch(query) {
    renderContent(query.toLowerCase());
}

function renderContent(searchQuery = '') {
    const container = document.getElementById('main-content');

    if (currentTab === 'beranda') {
        container.innerHTML = `
            <div class="max-w-5xl mx-auto space-y-6">
                <div class="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                    <span class="inline-block text-xs font-semibold px-2.5 py-1 rounded-full bg-blue-50 text-blue-700 mb-3">
                        Universitas Pamulang • Teknik Elektro
                    </span>
                    <h3 class="text-xl font-bold text-slate-800">Portal Dokumentasi Rotary Indexing Trainer</h3>
                    <p class="text-slate-600 mt-2 text-sm leading-relaxed">
                        Halaman ini dirancang untuk memudahkan mahasiswa dan dosen dalam mengakses panduan operasional, spesifikasi teknis &amp; rumus kalibrasi sudut, pemecahan masalah singkat, video tutorial, serta data tim penyusun secara terpusat.
                    </p>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
                    <div onclick="switchTab('panduan')" class="cursor-pointer bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-blue-400 transition-all">
                        <div class="flex items-center justify-between">
                            <span class="text-sm font-medium text-slate-500">Panduan Operasional</span>
                            <div class="p-2 bg-blue-50 text-blue-600 rounded-lg"><i data-lucide="book-open" class="w-5 h-5"></i></div>
                        </div>
                        <p class="text-2xl font-bold text-slate-800 mt-3">${DATA_PANDUAN.length} Bagian</p>
                    </div>
                    <div onclick="switchTab('spesifikasi')" class="cursor-pointer bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-blue-400 transition-all">
                        <div class="flex items-center justify-between">
                            <span class="text-sm font-medium text-slate-500">Spesifikasi & Kalibrasi</span>
                            <div class="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><i data-lucide="cpu" class="w-5 h-5"></i></div>
                        </div>
                        <p class="text-2xl font-bold text-slate-800 mt-3">6-Station</p>
                    </div>
                    <div onclick="switchTab('video')" class="cursor-pointer bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-blue-400 transition-all">
                        <div class="flex items-center justify-between">
                            <span class="text-sm font-medium text-slate-500">Video Tutorial</span>
                            <div class="p-2 bg-amber-50 text-amber-600 rounded-lg"><i data-lucide="play-circle" class="w-5 h-5"></i></div>
                        </div>
                        <p class="text-2xl font-bold text-slate-800 mt-3">${DATA_VIDEO.length} Video</p>
                    </div>
                    <div onclick="switchTab('anggota')" class="cursor-pointer bg-white rounded-xl border border-slate-200 p-5 shadow-sm hover:border-blue-400 transition-all">
                        <div class="flex items-center justify-between">
                            <span class="text-sm font-medium text-slate-500">Tim Penyusun</span>
                            <div class="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><i data-lucide="users" class="w-5 h-5"></i></div>
                        </div>
                        <p class="text-2xl font-bold text-slate-800 mt-3">${DATA_ANGGOTA.length} Orang</p>
                    </div>
                </div>
            </div>
        `;
    } else if (currentTab === 'panduan') {
        const filtered = DATA_PANDUAN.filter(p =>
            p.judul.toLowerCase().includes(searchQuery) ||
            p.langkah.some(l => l.toLowerCase().includes(searchQuery))
        );
        container.innerHTML = `
            <div class="max-w-4xl mx-auto space-y-5">
                ${filtered.map(p => `
                    <div class="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                        <h3 class="text-base font-bold text-blue-700 mb-3">${p.judul}</h3>
                        <${p.tipe} class="${p.tipe === 'ol' ? 'list-decimal' : 'list-disc'} pl-5 space-y-2.5 text-sm text-slate-700 leading-relaxed">
                            ${p.langkah.map(item => `<li>${item}</li>`).join('')}
                        </${p.tipe}>
                    </div>
                `).join('') || '<p class="text-slate-500 text-sm">Tidak ada panduan yang cocok dengan pencarian.</p>'}
            </div>
        `;
    } else if (currentTab === 'spesifikasi') {
        const filteredTeknis = DATA_SPESIFIKASI.teknis.filter(t =>
            t.label.toLowerCase().includes(searchQuery) || t.detail.toLowerCase().includes(searchQuery)
        );
        const filteredTroubleshoot = DATA_SPESIFIKASI.troubleshooting.filter(tr =>
            tr.masalah.toLowerCase().includes(searchQuery) || tr.solusi.toLowerCase().includes(searchQuery)
        );
        container.innerHTML = `
            <div class="max-w-4xl mx-auto space-y-6">
                <!-- Spesifikasi Teknis -->
                <div class="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                    <h3 class="text-base font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <i data-lucide="cpu" class="w-5 h-5 text-blue-600"></i>
                        Spesifikasi Teknis
                    </h3>
                    <ul class="space-y-3 text-sm text-slate-700">
                        ${filteredTeknis.map(t => `
                            <li class="flex flex-col sm:flex-row sm:gap-2 pb-3 border-b border-slate-100 last:border-0 last:pb-0">
                                <span class="font-semibold text-slate-900 sm:w-44 shrink-0">${t.label}</span>
                                <span>${t.detail}</span>
                            </li>
                        `).join('') || '<li class="text-slate-500">Tidak ada spesifikasi yang cocok.</li>'}
                    </ul>
                </div>

                <!-- Rumus Kalibrasi Sudut -->
                <div class="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                    <h3 class="text-base font-bold text-blue-700 mb-3 flex items-center gap-2">
                        <i data-lucide="calculator" class="w-5 h-5"></i>
                        Rumus Kalibrasi Sudut (6-Station)
                    </h3>
                    <div class="bg-slate-900 text-amber-400 font-mono text-sm sm:text-base px-5 py-4 rounded-lg inline-block">
                        ${DATA_SPESIFIKASI.rumusKalibrasi}
                    </div>
                </div>

                <!-- Pemecahan Masalah Singkat -->
                <div class="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                    <h3 class="text-base font-bold text-slate-800 mb-4 flex items-center gap-2">
                        <i data-lucide="wrench" class="w-5 h-5 text-amber-600"></i>
                        Pemecahan Masalah Singkat
                    </h3>
                    <ul class="list-disc pl-5 space-y-2.5 text-sm text-slate-700 leading-relaxed">
                        ${filteredTroubleshoot.map(tr => `
                            <li><strong>${tr.masalah}:</strong> ${tr.solusi}</li>
                        `).join('') || '<li class="text-slate-500 list-none -ml-5">Tidak ada poin yang cocok.</li>'}
                    </ul>
                </div>
            </div>
        `;
    } else if (currentTab === 'video') {
        const v = DATA_VIDEO[0];
        container.innerHTML = `
            <div class="max-w-4xl mx-auto">
                <div class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm">
                    <div class="aspect-video bg-slate-900">
                        <iframe class="w-full h-full" src="${v.embedUrl}" title="${v.judul}" frameborder="0" allowfullscreen></iframe>
                    </div>
                    <div class="p-6">
                        <div class="flex items-center justify-between gap-2">
                            <h3 class="font-bold text-slate-800 text-lg">${v.judul}</h3>
                            <span class="text-xs font-medium px-2.5 py-1 bg-slate-100 text-slate-600 rounded-full">${v.durasi}</span>
                        </div>
                        <p class="text-sm text-slate-600 mt-2">${v.deskripsi}</p>
                    </div>
                </div>
            </div>
        `;
    } else if (currentTab === 'anggota') {
        const filtered = DATA_ANGGOTA.filter(a =>
            a.nama.toLowerCase().includes(searchQuery) ||
            a.id.toLowerCase().includes(searchQuery)
        );
        container.innerHTML = `
            <div class="max-w-6xl mx-auto space-y-6">
                <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm">
                    <h3 class="text-base font-bold text-slate-800">Biodata Tim Pembuat — Universitas Pamulang</h3>
                    <p class="text-sm text-slate-600 mt-1">
                        Fakultas Teknik • Program Studi Teknik Elektro
                    </p>
                </div>

                <div class="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-5">
                    ${filtered.map(a => `
                        <div class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:border-blue-400 transition-all flex flex-col">
                            <!-- Slot Foto Profil (Rasio 4:5 / Portrait) -->
                            <div class="aspect-[4/5] bg-slate-100 border-b border-slate-200 flex items-center justify-center overflow-hidden relative">
                                ${a.foto
                                    ? `<img src="${a.foto}" alt="Foto ${a.nama}" class="w-full h-full object-cover">`
                                    : `<div class="text-center p-4 text-slate-400">
                                           <i data-lucide="user-round" class="w-10 h-10 mx-auto mb-2 stroke-[1.5]"></i>
                                           <span class="text-xs font-medium block">Slot Foto</span>
                                       </div>`
                                }
                            </div>
                            <!-- Informasi Anggota -->
                            <div class="p-4 flex-1 flex flex-col">
                                <h4 class="font-bold text-slate-800 text-sm leading-snug">${a.nama}</h4>
                                <p class="text-xs text-slate-500 font-mono mt-1.5">NIM: ${a.id}</p>
                            </div>
                        </div>
                    `).join('') || '<p class="text-slate-500 text-sm col-span-full">Tidak ada anggota yang cocok dengan pencarian.</p>'}
                </div>
            </div>
        `;
    }

    // Render ulang ikon Lucide
    if (window.lucide) {
        lucide.createIcons();
    }
}

// Jalankan saat halaman pertama kali dibuka
document.addEventListener('DOMContentLoaded', () => {
    switchTab('beranda');
});