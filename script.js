document.addEventListener('DOMContentLoaded', () => {
    const pageLinks = document.querySelectorAll('.nav-link');
    const pageContents = document.querySelectorAll('.page-content');
    const hamburgerBtn = document.getElementById('hamburger-btn');
    const mobileMenu = document.getElementById('mobile-menu');

    // Fungsi untuk menampilkan halaman
    const showPage = (pageId) => {
        // Sembunyikan semua konten
        pageContents.forEach(content => {
            content.classList.remove('active-page');
        });
        // Tampilkan konten yang sesuai
        const targetPage = document.getElementById(pageId);
        if (targetPage) {
            targetPage.classList.add('active-page');
            window.scrollTo({ top: 0, behavior: 'smooth' });
        }

        // Update status aktif pada link
        pageLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('data-page') === pageId) {
                link.classList.add('active');
            }
        });
    };

    // Event listener untuk klik link
    pageLinks.forEach(link => {
        link.addEventListener('click', (e) => {
            e.preventDefault();
            const pageId = link.getAttribute('data-page');
            showPage(pageId);
            
            // === PERUBAHAN DI SINI ===
            // Tutup menu mobile jika terbuka (dengan mengecek class)
            if (mobileMenu.classList.contains('active')) {
                mobileMenu.classList.remove('active');
            }
        });
    });

    // === PERUBAHAN DI SINI ===
    // Event listener untuk tombol hamburger
    hamburgerBtn.addEventListener('click', () => {
        // Toggle class 'active' pada menu mobile
        mobileMenu.classList.toggle('active');
    });

    // Inisialisasi: Pastikan halaman pertama (Iwan) ditampilkan saat dimuat
    // Ini sudah di-handle oleh class 'active-page' di #page-iwan, tapi kita panggil showPage untuk memastikan link aktif di mobile/desktop
    const initialPage = document.querySelector('.nav-link.active')?.getAttribute('data-page') || 'page-iwan';
    showPage(initialPage);
});