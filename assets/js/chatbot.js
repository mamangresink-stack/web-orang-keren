/**
 * CHATBOT.JS — Modul 10: Animated AI Chatbot Floating Widget (Versi Statis GitHub Pages)
 * Menjawab seluruh pertanyaan jurusan & informasi sekolah langsung di browser (tanpa PHP, tanpa nominal SPP, tanpa emoji)
 */

document.addEventListener('DOMContentLoaded', () => {
    const toggleBtn = document.getElementById('chatbotToggleBtn');
    const closeBtn = document.getElementById('chatbotCloseBtn');
    const chatWin = document.getElementById('chatbotWindow');
    const chatForm = document.getElementById('chatbotForm');
    const chatInput = document.getElementById('chatbotInput');
    const chatMessages = document.getElementById('chatbotMessages');
    const quickChips = document.querySelectorAll('.quick-reply-chip');

    if (!toggleBtn || !chatWin) return;

    const formatBotMarkdown = (text) => {
        return text
            .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
            .replace(/\*(.*?)\*/g, '<em>$1</em>')
            .replace(/\n/g, '<br>');
    };

    const appendMessage = (text, sender = 'bot') => {
        const bubble = document.createElement('div');
        bubble.className = `chat-bubble ${sender}`;
        if (sender === 'bot') {
            bubble.innerHTML = formatBotMarkdown(text);
        } else {
            bubble.textContent = text;
        }
        chatMessages.appendChild(bubble);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const showTypingIndicator = () => {
        const typing = document.createElement('div');
        typing.className = 'typing-indicator';
        typing.id = 'botTypingIndicator';
        typing.innerHTML = '<span class="typing-dot"></span><span class="typing-dot"></span><span class="typing-dot"></span>';
        chatMessages.appendChild(typing);
        chatMessages.scrollTop = chatMessages.scrollHeight;
    };

    const removeTypingIndicator = () => {
        const el = document.getElementById('botTypingIndicator');
        if (el) el.remove();
    };

    const getStaticBotReply = (pesan) => {
        const q = (pesan || '').toLowerCase().trim();
        if (!q) {
            return 'Halo! Saya Asisten Virtual **SMK Bina Kusuma Nanga Pinoh**. Silakan pilih topik di bawah atau tanyakan seputar **4 Jurusan**, **Syarat Pendaftaran**, **Prospek Kerja**, **Fasilitas Laboratorium**, **Daftar Guru**, **Prestasi**, atau **Jadwal Akademik**.';
        }

        const kataBiaya = ['spp', 'biaya', 'bayar', 'harga', 'uang gedung', 'uang pangkal', 'tarif', 'nominal', 'cicilan', 'iuran'];
        if (kataBiaya.some((k) => q.includes(k))) {
            return "Mohon maaf, sesuai kebijakan resmi **SMK Bina Kusuma Nanga Pinoh**, rincian administrasi keuangan tidak dipublikasikan melalui layanan chatbot.\n\nBapak/Ibu atau calon siswa dapat langsung berkonsultasi mengenai informasi pendaftaran dan keringanan melalui:\n• **Bagian Tata Usaha / Bendahara Sekolah (Ibu Dwi Novita Lestari)** di Jl. Pendidikan No. 103, Desa Paal, Nanga Pinoh\n• **Telepon/WA Resmi:** (0568) 21034 / 0812-5600-3010\n• **Jam Layanan:** Senin – Sabtu (07.00 – 14.30 WIB).";
        }

        if (q.includes('nip') || q.includes('pelanggaran') || q.includes('kasus')) {
            return 'Demi menjaga privasi data kepegawaian dan ketertiban internal sekolah, informasi tersebut tidak ditampilkan di portal publik. Silakan tanyakan seputar **Program Keahlian (Jurusan)**, **Prestasi**, **Fasilitas**, atau **Pengumuman Akademik**.';
        }

        if (q.includes('syarat') || q.includes('cara daftar') || q.includes('pendaftaran') || q.includes('ppdb') || q.includes('siswa baru') || q.includes('mendaftar')) {
            return "**Syarat & Cara Pendaftaran Siswa Baru (PPDB) SMK Bina Kusuma Nanga Pinoh:**\n• Fotokopi Ijazah / SKL SMP/MTs sederajat.\n• Fotokopi Kartu Keluarga (KK) dan Akta Kelahiran.\n• Pas foto terbaru ukuran 3x4.\n• Mengisi formulir pendaftaran dan memilih salah satu dari **4 Jurusan** (TKJ, Asisten Keperawatan, Manajemen Perkantoran, atau Akuntansi).\n\nBagi calon siswa dari luar Nanga Pinoh (seperti **Kec. Serawai, Ambalau, atau Kalimantan Tengah**), konsultasi awal dapat dilakukan melalui telepon/WA resmi di **(0568) 21034 / 0812-5600-3010** sebelum datang ke sekolah.";
        }
        if (q.includes('prospek') || q.includes('kerja') || q.includes('lulusan') || q.includes('karir') || q.includes('kuliah')) {
            return "**Prospek Kerja & Karir Lulusan 4 Jurusan SMK Bina Kusuma:**\n1. **TKJ:** Teknisi Jaringan & Server, IT Support Perusahaan/Instansi, Administrator Mikrotik, Wirausaha IT.\n2. **Asisten Keperawatan:** Asisten Tenaga Kesehatan di Rumah Sakit, Puskesmas, Klinik, Caregiver Profesional, atau lanjut kuliah Kesehatan/Keperawatan.\n3. **Manajemen Perkantoran:** Staf Administrasi Kantor Pemerintah/Swasta, Sekretaris, Front Office, Arsiparis Digital.\n4. **Akuntansi:** Staf Keuangan & Pembukuan, Kasir/Teller Perbankan, Staf Pajak, Pengelola Keuangan Koperasi/UMKM.";
        }
        if (q.includes('akuntansi') || q.includes('akl')) {
            return "**Keunggulan Jurusan Akuntansi (AKL) SMK Bina Kusuma:**\n• Mempelajari siklus akuntansi jasa, dagang, penyusunan laporan keuangan, spreadsheet, komputer akuntansi, dan dasar perpajakan.\n• Dibimbing langsung oleh Guru Produktif Akuntansi **Ibu Ida Fransiska Utami, S.Ak**.\n• Melatih ketelitian, integritas, dan kesiapan kerja di bidang finansial maupun instansi.";
        }
        if (q.includes('perkantoran') || q.includes('manajemen perkantoran')) {
            return "**Keunggulan Jurusan Manajemen Perkantoran (MP) SMK Bina Kusuma:**\n• Fokus pada tata kelola administrasi perkantoran modern, surat-menyurat bisnis, kearsipan digital, dan *excellent service* (pelayanan prima).\n• Dibimbing oleh Guru Produktif **Ibu Nurmelasari, S.Pd** dan **Ibu Agustika Ratnasari, S.Pd**.\n• Sangat dibutuhkan di berbagai instansi pemerintahan maupun perusahaan swasta.";
        }
        if (q.includes('keperawatan') || q.includes('kesehatan') || q.includes('perawat') || q.includes('medis')) {
            return "**Keunggulan Jurusan Asisten Keperawatan SMK Bina Kusuma:**\n• Memiliki **Laboratorium Asisten Keperawatan** khusus dengan bed pasien dan alat pemeriksaan tanda-tanda vital.\n• Dibimbing oleh tenaga pendidik profesional berlatar belakang kesehatan: **Bapak Welson Mandala, S.Kep., M.Kes** dan **Ibu Dahlia Asmarani, A.Md.Kep**.\n• Membekali lulusan dengan keterampilan pelayanan kesehatan dasar sesuai standar asisten tenaga kesehatan.";
        }
        if (q.includes('tkj') || q.includes('komputer') || q.includes('jaringan')) {
            return "**Keunggulan Jurusan Teknik Komputer dan Jaringan (TKJ) SMK Bina Kusuma:**\n• Praktik intensif di **Laboratorium Komputer** meliputi perakitan PC, instalasi sistem operasi, konfigurasi jaringan LAN/WAN & Mikrotik, serta *troubleshooting*.\n• Dibimbing oleh Guru Produktif TKJ **Ibu Fransiska Erni, S.Pd**.\n• Membekali siswa keterampilan teknis IT yang siap pakai di dunia kerja.";
        }
        if (q.includes('kartu pelajar') || q.includes('akun siswa') || q.includes('portal siswa') || q.includes('login') || q.includes('qr')) {
            return "**Cara Mengakses Portal Siswa & Kartu Pelajar Digital Ber-QR Code:**\n1. Klik tombol **Portal Login** di pojok kanan atas website.\n2. Gunakan akun siswa terdaftar (atau tombol **Isi Demo Siswa** untuk pratinjau).\n3. Di **Portal Internal Siswa**, Anda dapat melihat pengumuman internal serta mencetak **Kartu Pelajar Digital** yang sudah dilengkapi **QR Code resmi sekolah**.";
        }
        if (q.includes('kepala sekolah') || q.includes('kepsek') || q.includes('bu ila') || q.includes('margaretha') || q.includes('guru') || q.includes('yayasan') || q.includes('struktur')) {
            return "**Pimpinan & Dewan Guru SMK Bina Kusuma Nanga Pinoh:**\n• **Ketua Yayasan Pendidikan Bina Kusuma:** Ibu Maria Saliman\n• **Kepala Sekolah:** Ibu Margaretha Priscillia, S.Kom (Bu Ila)\n• **Waka Kurikulum:** Ibu Afifah Kurnia Sandhy, S.Pd\n• **Bendahara Sekolah:** Ibu Dwi Novita Lestari\n• Didukung total **18 Guru & Tenaga Kependidikan** berdedikasi. Daftar lengkap beserta foto dan mata pelajaran dapat dilihat di menu **Akademik → Direktori 18 Dewan Guru**.";
        }
        if (q.includes('visi') || q.includes('misi') || q.includes('slogan') || q.includes('sejarah')) {
            return "**Slogan Resmi:** *\"Mendidik dengan Hati, Membangun Prestasi. Mari Bergabung bersama kami\"*\n\n**Visi Sekolah (Ditetapkan Oktober 2026):**\nTerwujudnya Lulusan SMK Bina Kusuma Nanga Pinoh yang Beriman, Berkarakter, Terampil, Mandiri, dan Unggul di Bidang Keahliannya sesuai Perkembangan Zaman.\n\nAnda dapat membaca sejarah lengkap sekolah dan bagan struktur organisasi interaktif di halaman **Profil**.";
        }
        if (q.includes('fasilitas') || q.includes('lab') || q.includes('perpustakaan') || q.includes('ruang')) {
            return "**Fasilitas & Laboratorium SMK Bina Kusuma Nanga Pinoh:**\n• **Laboratorium Asisten Keperawatan**\n• **Laboratorium Komputer & Jaringan (TKJ)**\n• **Perpustakaan Sekolah**\n• **Ruang Dewan Guru & Etalase Piala Prestasi**\n• **Lapangan Olahraga & Upacara**\n• **Gedung Utama di Pusat Kota Nanga Pinoh**\n\nAnda dapat melihat foto ruangan secara layar penuh melalui fitur **Galeri Virtual** di halaman **Fasilitas**.";
        }
        if (q.includes('prestasi') || q.includes('piala') || q.includes('juara') || q.includes('ekskul') || q.includes('ekstrakurikuler') || q.includes('kegiatan')) {
            return "**Prestasi & Kegiatan Ekstrakurikuler Siswa SMK Bina Kusuma:**\n• Sekolah rutin mengadakan **2–3 kegiatan bulanan** (praktik laboratorium, Tes Kemampuan Akademik/TKA, olahraga pelajar, Pramuka, dan kegiatan kesiswaan/OSIS).\n• Siswa telah meraih berbagai **piala kejuaraan tingkat Kabupaten Melawi** di bidang keterampilan kesehatan, jaringan komputer, dan turnamen bola voli/olahraga pelajar (dibimbing guru PJOK Bapak Thomas Alias, S.Pd).\n• Seluruh dokumentasi piala dapat dilihat di halaman **Prestasi**.";
        }
        if (q.includes('ujian') || q.includes('uas') || q.includes('tka') || q.includes('rapor') || q.includes('libur') || q.includes('jadwal') || q.includes('pengumuman') || q.includes('kalender')) {
            return "**Informasi Jadwal Ujian, Pembagian Rapor & Kalender Akademik:**\nSeluruh pengumuman akademik resmi ditayangkan secara terpusat di halaman **Beranda** dan menu **Berita**.\n\nSetiap pengumuman dilengkapi **penghitung waktu masa tayang** serta tombol **Unduh Lampiran Resmi (PDF)** sehingga orang tua di Nanga Pinoh, Serawai, Ambalau, maupun Kalteng dapat langsung mengunduh jadwal ujian dan surat edaran rapor lewat HP.";
        }
        if (q.includes('alamat') || q.includes('lokasi') || q.includes('kontak') || q.includes('telepon') || q.includes('wa') || q.includes('jam') || q.includes('medsos') || q.includes('instagram') || q.includes('tiktok') || q.includes('npsn') || q.includes('akreditasi')) {
            return "**Identitas, Alamat, Jam Layanan & Media Sosial Resmi:**\n• **Nama Sekolah:** SMK Bina Kusuma Nanga Pinoh (Terakreditasi • **NPSN: 30104896**)\n• **Alamat:** Jl. Pendidikan No. 103, Desa Paal, Kec. Nanga Pinoh, Kab. Melawi, Kalimantan Barat\n• **Telepon / WA:** (0568) 21034 / 0812-5600-3010\n• **Jam Layanan:** Senin – Sabtu (07.00 – 14.30 WIB)\n• **Instagram Resmi:** @smkbinakusuma_01\n• **TikTok & YouTube:** Tersedia di halaman **Kontak** dan **Galeri**.";
        }
        if (q.includes('jurusan') || q.includes('program keahlian') || q.includes('prodi') || q.includes('apa saja') || q.includes('tersedia')) {
            return "SMK Bina Kusuma Nanga Pinoh memiliki **4 Program Keahlian (Jurusan) Unggulan** yang telah terakreditasi:\n1. **Teknik Komputer dan Jaringan (TKJ)**\n2. **Asisten Keperawatan**\n3. **Manajemen Perkantoran**\n4. **Akuntansi**\n\nSeluruh jurusan dilengkapi ruang praktik dan dibimbing langsung oleh guru produktif berpengalaman.";
        }

        return "Terima kasih atas pertanyaannya! Di **SMK Bina Kusuma Nanga Pinoh** (NPSN: 30104896), saya dapat membantu menjawab seputar:\n• **4 Jurusan Unggulan:** TKJ, Asisten Keperawatan, Manajemen Perkantoran, & Akuntansi\n• **Syarat & Cara Pendaftaran Siswa Baru (PPDB)**\n• **Prospek Kerja Lulusan & Fasilitas Laboratorium**\n• **Jadwal Ujian, Pembagian Rapor, Prestasi & Daftar 18 Guru**\n\nSilakan klik salah satu tombol topik di bawah untuk melihat jawabannya secara instan.";
    };

    const sendQuestion = (questionText) => {
        if (!questionText.trim()) return;
        appendMessage(questionText, 'user');
        if (chatInput) chatInput.value = '';
        showTypingIndicator();

        const reply = getStaticBotReply(questionText);
        setTimeout(() => {
            removeTypingIndicator();
            appendMessage(reply, 'bot');
        }, 480);
    };

    toggleBtn.addEventListener('click', () => {
        chatWin.classList.toggle('open');
        if (chatWin.classList.contains('open') && chatInput) {
            chatInput.focus();
        }
    });

    if (closeBtn) {
        closeBtn.addEventListener('click', () => chatWin.classList.remove('open'));
    }

    if (chatForm) {
        chatForm.addEventListener('submit', (e) => {
            e.preventDefault();
            sendQuestion(chatInput.value);
        });
    }

    quickChips.forEach((chip) => {
        chip.addEventListener('click', () => {
            const q = chip.getAttribute('data-question') || chip.textContent;
            sendQuestion(q);
        });
    });
});
