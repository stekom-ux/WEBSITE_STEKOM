const mobileToggle = document.getElementById('mobileToggle');
const navMenu = document.getElementById('navMenu');

mobileToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    mobileToggle.innerHTML = navMenu.classList.contains('active') 
        ? '<i class="fas fa-times"></i>' 
        : '<i class="fas fa-bars"></i>';
});

// Close mobile menu when clicking on a link
document.querySelectorAll('.nav-menu a').forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        mobileToggle.innerHTML = '<i class="fas fa-bars"></i>';
    });
});

// Smooth scrolling for anchor links (kecuali untuk link eksternal)
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        // Cek apakah link adalah link internal (dimulai dengan #)
        if(this.getAttribute('href').startsWith('#')) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if(targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if(targetElement) {
                window.scrollTo({
                    top: targetElement.offsetTop - 80,
                    behavior: 'smooth'
                });
            }
        }
        // Jika link eksternal, biarkan browser menanganinya
    });
});

// Add active class to navigation links based on scroll position
window.addEventListener('scroll', () => {
    const sections = document.querySelectorAll('section');
    const navLinks = document.querySelectorAll('.nav-menu a');
    
    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if(scrollY >= (sectionTop - 100)) {
            current = section.getAttribute('id');
        }
    });
    
    navLinks.forEach(link => {
        link.classList.remove('active');
        if(link.getAttribute('href') === `#${current}`) {
            link.classList.add('active');
        }
    });
});

// Data Program Studi
const programData = {
    'manajemen': {
        title: 'S1 Manajemen (S.M.)',
        icon: '📊',
        description: 'Memimpin dan Mengelola Bisnis ke Arah Kesuksesan',
        fullDescription: 'Program studi Manajemen dirancang untuk menghasilkan lulusan yang mampu mengelola organisasi dan bisnis dengan efektif, kreatif, dan beretika.',
        mataKuliah: [
            'Manajemen Strategik',
            'Manajemen Keuangan',
            'Manajemen Pemasaran',
            'Manajemen Sumber Daya Manusia',
            'Manajemen Operasional',
            'Kewirausahaan',
            'Perilaku Organisasi',
            'Manajemen Perubahan'
        ],
        prospekKarir: 'Manajer, Konsultan Bisnis, Wirausaha, HRD, Marketing Manager, Business Analyst',
        durasi: '8 Semester (4 Tahun)',
        akreditasi: 'Akreditasi BAN-PT'
    },
    'akuntansi-pajak': {
        title: 'D4 Akuntansi Perpajakan',
        icon: '💰',
        description: 'Menjadi Ahli Pajak dan Strategi Keuangan Masa Depan',
        fullDescription: 'Program studi yang fokus pada pengembangan kompetensi di bidang akuntansi perpajakan untuk menghadapi tantangan sistem perpajakan modern.',
        mataKuliah: [
            'Akuntansi Pajak',
            'Perpajakan Internasional',
            'Audit Perpajakan',
            'Hukum Pajak',
            'Akuntansi Keuangan Menengah',
            'Perencanaan Pajak',
            'Sistem Informasi Perpajakan',
            'Pajak Daerah dan Retribusi'
        ],
        prospekKarir: 'Konsultan Pajak, Account Representative, Tax Manager, Auditor Pajak, Analis Perpajakan',
        durasi: '8 Semester (4 Tahun)',
        akreditasi: 'Akreditasi BAN-PT'
    },
    'akuntansi': {
        title: 'S1 Akuntansi',
        icon: '📈',
        description: 'Menjadi Ahli Keuangan yang Terpercaya',
        fullDescription: 'Program studi yang menghasilkan lulusan dengan kompetensi di bidang akuntansi, auditing, dan sistem informasi akuntansi.',
        mataKuliah: [
            'Akuntansi Keuangan',
            'Akuntansi Biaya',
            'Auditing',
            'Akuntansi Manajemen',
            'Sistem Informasi Akuntansi',
            'Akuntansi Perpajakan',
            'Akuntansi Sektor Publik',
            'Analisis Laporan Keuangan'
        ],
        prospekKarir: 'Akuntan Publik, Auditor Internal, Financial Analyst, Tax Consultant, Cost Accountant',
        durasi: '8 Semester (4 Tahun)',
        akreditasi: 'Akreditasi BAN-PT'
    },
    'bisnis': {
        title: 'S1 Bisnis (S.Bns.)',
        icon: '💼',
        description: 'Mengembangkan Ide Bisnis Menjadi Realita',
        fullDescription: 'Program studi yang mengembangkan kemampuan analitis dan strategis dalam pengambilan keputusan bisnis di era digital.',
        mataKuliah: [
            'Bisnis Digital',
            'Strategi Bisnis',
            'Pemasaran Digital',
            'Analisis Bisnis',
            'Kewirausahaan Digital',
            'Manajemen Rantai Pasok',
            'Business Intelligence',
            'Studi Kelayakan Bisnis'
        ],
        prospekKarir: 'Business Development, Entrepreneur, Digital Marketing Specialist, Business Consultant, Project Manager',
        durasi: '8 Semester (4 Tahun)',
        akreditasi: 'Akreditasi BAN-PT'
    },
    'hukum': {
        title: 'S1 Hukum (S.H.)',
        icon: '⚖️',
        description: 'Memahami dan Menerapkan Hukum dengan Adil',
        fullDescription: 'Program studi yang menghasilkan sarjana hukum dengan pemahaman mendalam tentang sistem hukum dan penerapannya.',
        mataKuliah: [
            'Hukum Perdata',
            'Hukum Pidana',
            'Hukum Tata Negara',
            'Hukum Administrasi Negara',
            'Hukum Internasional',
            'Hukum Bisnis',
            'Hukum Hak Asasi Manusia',
            'Teknik Perundang-undangan'
        ],
        prospekKarir: 'Pengacara, Notaris, Legal Consultant, Hakim, Jaksa, Corporate Lawyer',
        durasi: '8 Semester (4 Tahun)',
        akreditasi: 'Akreditasi BAN-PT'
    },
    'sipil': {
        title: 'S1 Teknik Sipil (S.T.)',
        icon: '🏗️',
        description: 'Membangun Infrastruktur Masa Depan',
        fullDescription: 'Program studi yang menghasilkan sarjana teknik sipil yang mampu merancang, membangun, dan memelihara infrastruktur.',
        mataKuliah: [
            'Mekanika Teknik',
            'Struktur Beton',
            'Struktur Baja',
            'Mekanika Tanah',
            'Teknik Pondasi',
            'Manajemen Konstruksi',
            'Teknik Transportasi',
            'Hidrologi dan Hidrolika'
        ],
        prospekKarir: 'Site Engineer, Structural Engineer, Project Manager, Konsultan Konstruksi, Quality Control Engineer',
        durasi: '8 Semester (4 Tahun)',
        akreditasi: 'Akreditasi BAN-PT'
    },
    'informatika': {
        title: 'S1 Teknik Informatika (S.Kom.)',
        icon: '💻',
        description: 'Menciptakan Solusi Teknologi Inovatif',
        fullDescription: 'Program studi yang fokus pada pengembangan perangkat lunak, kecerdasan buatan, dan sistem informasi.',
        mataKuliah: [
            'Algoritma dan Pemrograman',
            'Struktur Data',
            'Basis Data',
            'Jaringan Komputer',
            'Kecerdasan Buatan',
            'Pemrograman Web',
            'Rekayasa Perangkat Lunak',
            'Sistem Operasi'
        ],
        prospekKarir: 'Software Developer, Data Scientist, Network Engineer, System Analyst, IT Consultant',
        durasi: '8 Semester (4 Tahun)',
        akreditasi: 'Akreditasi BAN-PT'
    },
    'dkv': {
        title: 'S1 Desain Komunikasi Visual (S.Ds.)',
        icon: '🎨',
        description: 'Menyampaikan Pesan melalui Visual yang Kreatif',
        fullDescription: 'Program studi yang mengembangkan kemampuan kreatif dalam menyampaikan pesan melalui media visual.',
        mataKuliah: [
            'Dasar-dasar Desain',
            'Tipografi',
            'Fotografi',
            'Ilustrasi',
            'Animasi',
            'Desain Grafis',
            'Multimedia',
            'Branding dan Identitas Visual'
        ],
        prospekKarir: 'Graphic Designer, UI/UX Designer, Illustrator, Animator, Creative Director',
        durasi: '8 Semester (4 Tahun)',
        akreditasi: 'Akreditasi BAN-PT'
    },
    'teknokom': {
        title: 'D3 Teknologi Komputer (T.Kom.)',
        icon: '🖥️',
        description: 'Mengelola Sistem Teknologi untuk Bisnis dan Organisasi',
        fullDescription: 'Program studi vokasi yang mempersiapkan tenaga ahli madya di bidang teknologi komputer.',
        mataKuliah: [
            'Pemrograman Dasar',
            'Jaringan Komputer Dasar',
            'Administrasi Sistem',
            'Keamanan Jaringan',
            'Database Administration',
            'Cloud Computing',
            'Troubleshooting Hardware',
            'IT Support'
        ],
        prospekKarir: 'Network Administrator, System Administrator, IT Support, Database Administrator, Technical Support',
        durasi: '6 Semester (3 Tahun)',
        akreditasi: 'Akreditasi BAN-PT'
    },
    'sistem-info': {
        title: 'S1 Sistem Informasi (S.Kom.)',
        icon: '📱',
        description: 'Menjembatani Bisnis dan Teknologi',
        fullDescription: 'Program studi yang fokus pada integrasi teknologi informasi dengan proses bisnis.',
        mataKuliah: [
            'Analisis Sistem Informasi',
            'Perancangan Sistem Informasi',
            'Manajemen Proyek TI',
            'E-Business',
            'Data Warehouse',
            'ERP',
            'IT Governance',
            'Business Process Management'
        ],
        prospekKarir: 'System Analyst, Business Analyst, IT Project Manager, ERP Consultant, Database Administrator',
        durasi: '8 Semester (4 Tahun)',
        akreditasi: 'Akreditasi BAN-PT'
    },
    'sistem-komputer': {
        title: 'S1 Sistem Komputer',
        icon: '🔧',
        description: 'Menjembatani Dunia Digital dan Fisik',
        fullDescription: 'Program studi yang mempelajari integrasi hardware dan software dalam sistem komputer.',
        mataKuliah: [
            'Arsitektur Komputer',
            'Sistem Embedded',
            'Robotika',
            'Internet of Things',
            'Sistem Digital',
            'Mikroprosesor',
            'Jaringan Sensor',
            'Keamanan Sistem'
        ],
        prospekKarir: 'Embedded System Engineer, IoT Developer, Hardware Engineer, Network Security Specialist, Robotics Engineer',
        durasi: '8 Semester (4 Tahun)',
        akreditasi: 'Akreditasi BAN-PT'
    }
};

// Modal elements
const modal = document.getElementById('programModal');
const modalContent = document.getElementById('modalContent');
const closeModal = document.querySelector('.close-modal');

// Function to show program detail
function showProgramDetail(programId) {
    const program = programData[programId];
    
    if (!program) return;
    
    // Create modal content
    const content = `
        <div class="modal-header">
            <div class="modal-icon">${program.icon}</div>
            <h2>${program.title}</h2>
            <p class="modal-description">${program.description}</p>
        </div>
        
        <div class="modal-body">
            <div class="modal-section">
                <h3><i class="fas fa-info-circle"></i> Deskripsi Program</h3>
                <p>${program.fullDescription}</p>
            </div>
            
            <div class="modal-section">
                <h3><i class="fas fa-book"></i> Mata Kuliah Utama</h3>
                <div class="mata-kuliah-grid">
                    ${program.mataKuliah.map(item => `<span class="mata-kuliah-item">${item}</span>`).join('')}
                </div>
            </div>
            
            <div class="modal-section">
                <h3><i class="fas fa-briefcase"></i> Prospek Karir</h3>
                <p>${program.prospekKarir}</p>
            </div>
            
            <div class="modal-info-grid">
                <div class="info-item">
                    <div class="info-icon"><i class="fas fa-clock"></i></div>
                    <div class="info-content">
                        <h4>Durasi Studi</h4>
                        <p>${program.durasi}</p>
                    </div>
                </div>
                
                <div class="info-item">
                    <div class="info-icon"><i class="fas fa-award"></i></div>
                    <div class="info-content">
                        <h4>Akreditasi</h4>
                        <p>${program.akreditasi}</p>
                    </div>
                </div>
            </div>
            
            <div class="modal-actions">
                <a href="https://pmb.stekom.ac.id/pendaftaran/5757" target="_blank" class="btn-modal-daftar">
                    <i class="fas fa-file-signature"></i> Daftar Program Ini
                </a>
                <button class="btn-modal-close">Tutup</button>
            </div>
        </div>
    `;
    
    modalContent.innerHTML = content;
    modal.style.display = 'block';
    
    // Add event listener to close button in modal
    document.querySelector('.btn-modal-close')?.addEventListener('click', () => {
        modal.style.display = 'none';
    });
}

// Event listener untuk tombol lihat detail program
document.querySelectorAll('.btn-program').forEach(button => {
    button.addEventListener('click', function() {
        const programId = this.getAttribute('data-program');
        showProgramDetail(programId);
    });
});

// Close modal when clicking X
closeModal.addEventListener('click', function() {
    modal.style.display = 'none';
});

// Close modal when clicking outside
window.addEventListener('click', function(event) {
    if (event.target === modal) {
        modal.style.display = 'none';
    }
});

// Close modal with Escape key
document.addEventListener('keydown', function(event) {
    if (event.key === 'Escape') {
        modal.style.display = 'none';
    }
});

// Animation on scroll
document.addEventListener('DOMContentLoaded', function() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver(function(entries) {
        entries.forEach(entry => {
            if(entry.isIntersecting) {
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
            }
        });
    }, observerOptions);
    
    const animatedElements = document.querySelectorAll('.feature-item, .program-item, .cabang-card, .fasilitas-card, .biaya-card, .transfer-card, .social-link');
    
    animatedElements.forEach(item => {
        item.style.opacity = '0';
        item.style.transform = 'translateY(30px)';
        item.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
        observer.observe(item);
    });
});
