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
            `Masukkan Username: <code class="bg-slate-100 text-amber-700 px-1.5 py-0.5 rounded font-mono text-xs">UNPAM_TE</code> dan Password: <code class="bg-slate-100 text-amber-700 px-1.5 py-0.5 rounded font-mono text-xs">1234</code> untuk masuk ke halaman kontrol.`,
            `Panel fisik dan smartphone dapat digunakan bersamaan secara <em>real-time</em>.`,
            `Ketuk lingkaran ST-1 s/d ST-6 untuk menggerakkan meja langsung menuju pos tersebut sambil tetap berhenti jeda (<code class="bg-slate-100 text-amber-700 px-1.5 py-0.5 rounded font-mono text-xs">DELAY</code>) di tiap pos perantara.`
        ]
    }
];

const DATA_KOMPONEN = [
    {
        kategori: "A. Kendali & Catu Daya",
        items: [
            {
                nama: "ESP32 DevKit V1 (30-Pin)",
                deskripsi: "Mikrokontroler utama dual-core pemroses logika gerak, sensor, LCD, dan web host Wi-Fi lokal; dilengkapi tombol EN dan BOOT.",
                foto: "01_ESP32_DevKit_V1.png"
            },
            {
                nama: "ESP32 Expansion Shield (30-Pin)",
                deskripsi: "Papan ekspansi dengan header 3-pin (S-V-G) dan header I2C terpisah (D22, D21, VCC, GND), jack daya DC6.5-16V, port USB5V, regulator 1117C 5.0, kapasitor 47µF/35V, dioda SS24, PWR-LED, serta jumper pilihan 3.3V/5V.",
                foto: "02_Expansion_Shield.png"
            },
            {
                nama: "Adaptor / PSU 12V DC",
                deskripsi: "Catu daya utama untuk motor stepper dan sensor magnetik (min. 2A–3A, Common GND).",
                foto: "03_PSU_12V_DC.png"
            },
            {
                nama: "Modul Step-Down DC-DC LM2596S",
                deskripsi: "Buck converter yang dapat diatur untuk menurunkan tegangan 12V menjadi 5,0V DC stabil bagi papan ekspansi dan modul 5V.",
                foto: "04_Step_Down_LM2596S.png"
            }
        ]
    },
    {
        kategori: "B. Aktuator, Driver & Sensor",
        items: [
            {
                nama: "Driver Motor Stepper TMC2208 V2.0 + Heatsink",
                deskripsi: "Modul pengendali motor stepper ultra-senyap dengan heatsink pendingin dan mode microstepping 1/16.",
                foto: "05_Driver_TMC2208_V2.png"
            },
            {
                nama: "Motor Stepper NEMA 17 (17HS4023)",
                deskripsi: "Aktuator presisi dengan sudut langkah dasar 1,8° (200 step/putaran).",
                foto: "06_Motor_NEMA_17.png"
            },
            {
                nama: "Sensor Hall Effect NJK-5002C + 1 Magnet Neodymium",
                deskripsi: "Sensor proximity magnetik non-kontak (NPN NO, suplai 6–36V DC; coklat +, biru GND, hitam OUT) yang mendeteksi magnet di bawah ST-1 sebagai titik nol mutlak 0°.",
                foto: "07_Sensor_NJK_5002C.png"
            }
        ]
    },
    {
        kategori: "C. Antarmuka (HMI) & Output",
        items: [
            {
                nama: "LCD 16x2 & Modul I2C (PCF8574)",
                deskripsi: "Penampil teks, angka, dan status mesin secara real-time melalui 2 jalur serial I2C (SDA & SCL).",
                foto: "08_LCD_16x2_I2C.png"
            },
            {
                nama: "Modul Rotary Encoder KY-040",
                deskripsi: "Sensor putar digital 360° dengan tombol tekan terintegrasi (CLK, DT, SW, +, GND) untuk navigasi menu dan pengubahan nilai parameter.",
                foto: "09_Encoder_KY_040.png"
            },
            {
                nama: "Push Button Industri TAB XB7 (3x)",
                deskripsi: "Tombol tekan panel manual warna Hijau (Start), Kuning (Index/Home), dan Merah (Stop/Pause).",
                foto: "10_Push_Button_XB7.png"
            },
            {
                nama: "Modul Buzzer Aktif",
                deskripsi: "Indikator suara (low level trigger, pin GND, I/O, VCC) untuk konfirmasi tiba di station dan selesai homing.",
                foto: "11_Buzzer_Aktif.png"
            }
        ]
    },
    {
        kategori: "D. Proteksi & Mekanikal",
        items: [
            {
                nama: "Elco 100µF/35V & Dioda 1N4148",
                deskripsi: "Elco dipasang paralel pada jalur VM-GND driver untuk meredam lonjakan tegangan; dioda dipasang seri pada jalur OUT sensor untuk mengamankan pin logika 3,3V ESP32.",
                foto: "13_Elco_100µF35V_&_Dioda_1N4148.png"
            },
            {
                nama: "Mekanik Meja Putar & Transmisi GT2",
                deskripsi: "Piringan akrilik warna hitam 6-station (60°/pos), poros utama dan bearing KP08 untuk putaran stabil tanpa oleng, serta pulley 20T & 60T dengan timing belt GT2 (reduksi 1:3) tanpa slip.",
                foto: "12_Pulley_Belt_GT2.png"
            }
        ]
    }
];

// Cukup 1 Video Tutorial
const DATA_VIDEO = [
    {
        judul: "Tutorial Lengkap Rotary Indexing Trainer",
        durasi: "05:29",
        deskripsi: "Panduan lengkap pengoperasian panel fisik, proses homing, serta kontrol via smartphone.",
        embedUrl: "https://www.youtube.com/embed/M5jG0sdCx9A?si=feqosM0V5UqHkTBT"
    }
];

// Data Anggota Penyusun Trainer (5 Orang - sesuai foto)

const DATA_ANGGOTA = [
    {
        no: 1,
        nama: "IMAM MURAD",
        peran: "Anggota Tim",
        id: "241010100583",
        foto: "imam.jpeg"
    },
    {
        no: 2,
        nama: "MOHAMAD IQBAL SOLIKHIN",
        peran: "Anggota Tim",
        id: "241010100424",
        foto: "iqbal.jpeg"
    },
    {
        no: 3,
        nama: "KHAIRUL ANWAR",
        peran: "Anggota Tim",
        id: "241010100361",
        foto: "khairul.jpeg"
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
        nama: "ANGGI PRASETYO",
        peran: "Anggota Tim",
        id: "241010100611",
        foto: "anggi.jpeg"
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
        spesifikasi: 'Komponen yang Digunakan',
        video: 'Video Tutorial',
        anggota: 'Informasi Tim Pembuat'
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
                </div>
              
                <!-- Card: Peringatan Keselamatan & Operasional -->
                <div class="bg-amber-50 rounded-xl border border-amber-200 p-5 shadow-sm mb-6">
                    <div class="flex items-center gap-2.5 mb-3">
                        <div class="p-2 bg-amber-100 text-amber-700 rounded-lg">
                            <i data-lucide="alert-triangle" class="w-5 h-5"></i>
                        </div>
                        <div>
                            <h3 class="text-sm font-bold text-amber-900">Peringatan Keselamatan &amp; Operasional</h3>
                            <p class="text-xs text-amber-700">Wajib diperhatikan sebelum mengoperasikan alat</p>
                        </div>
                    </div>
                    <ul class="space-y-2 text-xs sm:text-sm text-amber-950 leading-relaxed">
                        <li class="flex items-start gap-2">
                            <i data-lucide="shield-alert" class="w-4 h-4 text-amber-600 mt-0.5 shrink-0"></i>
                            <span>Operasikan alat secara tertib sesuai prosedur pada <strong>Panduan Operasional</strong> dan petunjuk praktikum.</span>
                        </li>
                        <li class="flex items-start gap-2">
                            <i data-lucide="shield-alert" class="w-4 h-4 text-amber-600 mt-0.5 shrink-0"></i>
                            <span>Tangani perangkat dengan hati-hati; <strong>dilarang membanting, menginjak, memukul</strong> atau memberikan benturan keras.</span>
                        </li>
                        <li class="flex items-start gap-2">
                            <i data-lucide="shield-alert" class="w-4 h-4 text-amber-600 mt-0.5 shrink-0"></i>
                            <span>Hindari memberikan beban melebihi batas kapasitas maksimal meja putar, yaitu <strong>1 kg</strong>.</span>
                        </li>
                        <li class="flex items-start gap-2">
                            <i data-lucide="shield-alert" class="w-4 h-4 text-amber-600 mt-0.5 shrink-0"></i>
                            <span>Jangan diputar paksa rotary board atau ditahan saat sedang beroperasi.</span>
                        </li>
                        <li class="flex items-start gap-2">
                            <i data-lucide="shield-alert" class="w-4 h-4 text-amber-600 mt-0.5 shrink-0"></i>
                            <span>Jangan <strong>mengganti</strong> username dan password browser untuk masuk ke halaman kontrol.</span>
                        </li>
                        <li class="flex items-start gap-2">
                            <i data-lucide="shield-alert" class="w-4 h-4 text-amber-600 mt-0.5 shrink-0"></i>
                            <span><strong>Segera hentikan pengoperasian</strong> apabila ditemukan suara tidak normal, getaran berlebihan, bau terbakar, atau panas berlebih.</span>
                        </li>
                    </ul>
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
                            <span class="text-sm font-medium text-slate-500">Komponen yang Digunakan</span>
                            <div class="p-2 bg-emerald-50 text-emerald-600 rounded-lg"><i data-lucide="cpu" class="w-5 h-5"></i></div>
                        </div>
                        <p class="text-2xl font-bold text-slate-800 mt-3">13 Item</p>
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
                            <span class="text-sm font-medium text-slate-500">Informasi Tim Pembuat</span>
                            <div class="p-2 bg-indigo-50 text-indigo-600 rounded-lg"><i data-lucide="users" class="w-5 h-5"></i></div>
                        </div>
                        <p class="text-2xl font-bold text-slate-800 mt-3">${DATA_ANGGOTA.length} Orang</p>
                    </div>
                </div>
                <!-- Card: Detail Alat & Kegunaan -->
                <div class="bg-white rounded-xl border border-slate-200 p-6 shadow-sm">
                    <div class="flex items-center gap-2.5 mb-3">
                        <div class="p-2 bg-blue-50 text-blue-600 rounded-lg">
                            <i data-lucide="info" class="w-5 h-5"></i>
                        </div>
                        <h3 class="text-base font-bold text-slate-800">Detail Alat & Kegunaan</h3>
                    </div>
                    <p class="text-sm text-slate-700 leading-relaxed">
                        <strong>Deskripsi Umum:</strong> Perangkat peraga (<em>trainer kit</em>) berbasis mikrokontroler yang menyimulasikan meja putar indeks (<em>rotary indexing table</em>) pada lini produksi otomasi industri. Menggunakan piringan akrilik warna hitam yang terbagi menjadi 6 pos kerja (<strong>ST-1 s/d ST-6</strong>) berjarak seragam <strong>60°</strong> (360° ÷ 6) dan digerakkan motor stepper melalui transmisi <em>pulley-belt</em> GT2 rasio <strong>1:3</strong>. Sistem memiliki dua antarmuka <em>real-time</em>: panel konsol fisik (LCD 16x2 I2C, Rotary Encoder, 3 Push Button) dan Web-Based HMI lokal via Wi-Fi ESP32 tanpa internet.
                    </p>

                    <!-- Card: Unduh Kode Pemrograman ESP32 (.zip) -->
                    <div class="max-w-5xl mx-auto bg-white rounded-xl border border-slate-200 p-6 shadow-sm mt-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
                        <div class="flex items-start gap-3.5">
                            <div class="p-3 bg-indigo-50 text-indigo-600 rounded-xl shrink-0">
                                <i data-lucide="file-archive" class="w-6 h-6"></i>
                            </div>
                            <div>
                                <h3 class="text-base font-bold text-slate-800">Kode Pemrograman ESP32</h3>
                                <p class="text-xs sm:text-sm text-slate-600 mt-1 leading-relaxed">
                                    Unduh arsip <strong>.zip</strong> berisi source code firmware mikrokontroler ESP32 (Arduino IDE / PlatformIO) untuk proyek <em>Rotary Indexing Trainer</em>.
                                </p>
                            </div>
                        </div>
                        <a href="Code_Rotary_Indexing_Trainer.zip" download class="inline-flex items-center justify-center gap-2 px-5 py-2.5 bg-indigo-600 hover:bg-indigo-700 text-white text-sm font-semibold rounded-lg shadow-sm transition-colors shrink-0">
                            <i data-lucide="download" class="w-4 h-4"></i>
                            <span>Unduh ZIP</span>
                        </a>
                    </div>

                 <!-- Diagram Blok Sistem (Menyatu di dalam Card Detail Alat) -->
                <div class="mt-6 pt-5 border-t border-slate-100">
                    <div class="flex items-center gap-2.5 mb-3">
                        <div class="p-2 bg-indigo-50 text-indigo-600 rounded-lg">
                            <i data-lucide="workflow" class="w-5 h-5"></i>
                        </div>
                        <div>
                            <h3 class="text-base font-bold text-slate-800">Diagram Blok Sistem</h3>
                            <p class="text-xs text-slate-500">Alur input, kontroler ESP32, output, mekanik, dan umpan balik sensor homing</p>
                        </div>
                    </div>
                    <div class="overflow-hidden">
                        <img src="diagramblok.jpeg" alt="Diagram Blok Proses Rotary Indexing Trainer 6-Station" class="w-full h-auto object-contain">
                    </div>
                </div>
                    
                <!-- Fungsi & Tujuan Pembelajaran -->
                <div class="mt-5 pt-5 border-t border-slate-100">
                    <h4 class="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
                        <i data-lucide="target" class="w-4 h-4 text-emerald-600"></i>
                        Fungsi &amp; Tujuan Pembelajaran
                    </h4>
                    <ul class="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                        <li class="flex items-start gap-2.5">
                            <i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-500 mt-0.5 shrink-0"></i>
                            <span>Simulasi lini produksi melingkar dari pemuatan (<strong>ST-1</strong>), inspeksi sensor (<strong>ST-2</strong>), perakitan/pengepresan (<strong>ST-3</strong>), hingga pengeluaran barang (<strong>ST-6</strong>).</span>
                        </li>
                        <li class="flex items-start gap-2.5">
                            <i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-500 mt-0.5 shrink-0"></i>
                            <span>Kontrol posisi presisi (<em>motion control</em>) melalui konversi pulsa digital ke sudut putar dengan <em>microstepping</em>.</span>
                        </li>
                        <li class="flex items-start gap-2.5">
                            <i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-500 mt-0.5 shrink-0"></i>
                            <span>Transmisi mekanik &amp; rasio reduksi <em>pulley</em> dan <em>timing belt</em> untuk meningkatkan torsi serta meredam getaran (<em>backlash</em>).</span>
                        </li>
                        <li class="flex items-start gap-2.5">
                            <i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-500 mt-0.5 shrink-0"></i>
                            <span>Sistem kalibrasi (<em>homing</em>) pencarian titik referensi awal <strong>0°</strong> secara non-kontak.</span>
                        </li>
                        <li class="flex items-start gap-2.5">
                            <i data-lucide="check-circle-2" class="w-4 h-4 text-emerald-500 mt-0.5 shrink-0"></i>
                            <span>Perancangan HMI, logika operasi, &amp; keamanan akses melalui panel fisik dan <em>web host</em> lokal terproteksi <em>login</em>.</span>
                        </li>
                    </ul>
                </div>
               
                <!-- Capaian Kompetensi Praktikum -->
                <div class="mt-5 pt-5 border-t border-slate-100">
                    <h4 class="text-sm font-bold text-slate-800 mb-3 flex items-center gap-2">
                        <i data-lucide="award" class="w-4 h-4 text-blue-600"></i>
                        Capaian Kompetensi Praktikum
                    </h4>
                    <ul class="space-y-2.5 text-sm text-slate-700 leading-relaxed">
                        <li class="flex items-start gap-2.5">
                            <i data-lucide="check-circle-2" class="w-4 h-4 text-blue-500 mt-0.5 shrink-0"></i>
                            <span>Pengawatan sistem kontrol motor stepper dan sensor bertegangan logika <strong>3,3V</strong> secara aman.</span>
                        </li>
                        <li class="flex items-start gap-2.5">
                            <i data-lucide="check-circle-2" class="w-4 h-4 text-blue-500 mt-0.5 shrink-0"></i>
                            <span>Kalibrasi pembatas arus (<strong>Vref</strong>) driver stepper sesuai spesifikasi motor NEMA 17.</span>
                        </li>
                        <li class="flex items-start gap-2.5">
                            <i data-lucide="check-circle-2" class="w-4 h-4 text-blue-500 mt-0.5 shrink-0"></i>
                            <span>Pemrograman <em>Finite State Machine</em> (<code class="bg-slate-100 text-blue-700 px-1.5 py-0.5 rounded font-mono text-xs">IDLE</code>, <code class="bg-slate-100 text-blue-700 px-1.5 py-0.5 rounded font-mono text-xs">HOMING</code>, <code class="bg-slate-100 text-blue-700 px-1.5 py-0.5 rounded font-mono text-xs">RUNNING</code>, <code class="bg-slate-100 text-blue-700 px-1.5 py-0.5 rounded font-mono text-xs">DELAY</code>, <code class="bg-slate-100 text-blue-700 px-1.5 py-0.5 rounded font-mono text-xs">PAUSED</code>).</span>
                        </li>
                        <li class="flex items-start gap-2.5">
                            <i data-lucide="check-circle-2" class="w-4 h-4 text-blue-500 mt-0.5 shrink-0"></i>
                            <span>Pembacaan sinyal kuadratur <em>Rotary Encoder</em>, komunikasi serial I2C LCD, penyimpanan NVS, dan perancangan Web Server / Web Host pada ESP32.</span>
                        </li>
                    </ul>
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
        const filteredGroups = DATA_KOMPONEN.map(grup => ({
            kategori: grup.kategori,
            items: grup.items.filter(item =>
                item.nama.toLowerCase().includes(searchQuery) ||
                item.deskripsi.toLowerCase().includes(searchQuery) ||
                grup.kategori.toLowerCase().includes(searchQuery)
            )
        })).filter(grup => grup.items.length > 0);

        container.innerHTML = `
            <div class="max-w-5xl mx-auto space-y-8">
                ${filteredGroups.map(grup => `
                    <section class="space-y-4">
                        <h3 class="text-base font-bold text-slate-800 border-b border-slate-200 pb-2 flex items-center gap-2">
                            <i data-lucide="cpu" class="w-5 h-5 text-blue-600"></i>
                            ${grup.kategori}
                        </h3>
                        <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
                            ${grup.items.map(item => `
                                <div class="bg-white rounded-xl border border-slate-200 overflow-hidden shadow-sm hover:border-blue-400 transition-all flex flex-col">
                                    <!-- Slot Foto Komponen -->
                                    <div class="aspect-video bg-slate-100 border-b border-slate-200 flex items-center justify-center overflow-hidden">
                                        ${item.foto
                                            ? `<img src="${item.foto}" alt="Foto ${item.nama}" class="w-full h-full object-cover">`
                                            : `<div class="text-center p-4 text-slate-400">
                                                   <i data-lucide="image" class="w-8 h-8 mx-auto mb-1 stroke-[1.5]"></i>
                                                   <span class="text-xs font-medium block">Slot Foto</span>
                                               </div>`
                                        }
                                    </div>
                                    <!-- Detail Komponen -->
                                    <div class="p-4 flex-1 flex flex-col">
                                        <h4 class="font-bold text-slate-800 text-sm leading-snug">${item.nama}</h4>
                                        <p class="text-xs text-slate-600 mt-2 leading-relaxed flex-1">${item.deskripsi}</p>
                                    </div>
                                </div>
                            `).join('')}
                        </div>
                    </section>
                `).join('') || '<p class="text-slate-500 text-sm">Tidak ada komponen yang cocok dengan pencarian.</p>'}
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

                <!-- Card: Dosen Pengampu (Tanpa Foto) -->
                <div class="bg-white rounded-xl border border-slate-200 p-5 shadow-sm flex items-center gap-4">
                    <div class="p-3 bg-blue-50 text-blue-600 rounded-xl shrink-0">
                        <i data-lucide="graduation-cap" class="w-6 h-6"></i>
                    </div>
                    <div>
                        <span class="text-xs font-semibold uppercase tracking-wider text-blue-600">Dosen Pengampu</span>
                        <h4 class="text-base font-bold text-slate-800 mt-0.5">Luki Utomo S.T., M.T.</h4>
                    </div>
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