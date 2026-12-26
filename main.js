/* ========================================
   MMQ Al Anwar - Main JavaScript
   ======================================== */

document.addEventListener('DOMContentLoaded', function () {
  // --- Mobile Menu Toggle ---
  const menuToggle = document.getElementById('menuToggle');
  const mobileMenu = document.getElementById('mobileMenu');
  const mobileLinks = document.querySelectorAll('.mobile-link');

  if (menuToggle && mobileMenu) {
    menuToggle.addEventListener('click', function () {
      menuToggle.classList.toggle('active');
      mobileMenu.classList.toggle('active');
      document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
    });

    // Close menu when clicking a link
    mobileLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        menuToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
      });
    });
  }

  // --- Header Scroll Effect ---
  const header = document.getElementById('header');
  if (header) {
    window.addEventListener('scroll', function () {
      if (window.scrollY > 50) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
    });
  }

  // --- Active Nav Link on Scroll ---
  const sections = document.querySelectorAll('section[id]');
  const navLinks = document.querySelectorAll('.nav-link');

  function updateActiveNav() {
    const scrollPos = window.scrollY + 100;

    sections.forEach(function (section) {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute('id');

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach(function (link) {
          link.classList.remove('active');
          if (link.getAttribute('href') === '#' + id) {
            link.classList.add('active');
          }
        });
      }
    });
  }

  window.addEventListener('scroll', updateActiveNav);

  // --- Form Pendaftaran → WhatsApp ---
  const form = document.getElementById('formPendaftaran');
  if (form) {
    form.addEventListener('submit', function (e) {
      e.preventDefault();

      const namaSantri = document.getElementById('namaSantri').value.trim();
      const tempatLahir = document.getElementById('tempatLahir').value.trim();
      const tanggalLahir = document.getElementById('tanggalLahir').value;
      const jenisKelamin = document.getElementById('jenisKelamin').value;
      const namaWali = document.getElementById('namaWali').value.trim();
      const noWa = document.getElementById('noWa').value.trim();
      const alamat = document.getElementById('alamat').value.trim();
      const jenjang = document.getElementById('jenjang').value;
      const catatan = document.getElementById('catatan').value.trim();

      // Format tanggal ke format Indonesia
      let tglFormatted = tanggalLahir;
      if (tanggalLahir) {
        const parts = tanggalLahir.split('-');
        if (parts.length === 3) {
          tglFormatted = parts[2] + '/' + parts[1] + '/' + parts[0];
        }
      }

      // Susun pesan WhatsApp
      let pesan = '*PENDAFTARAN SANTRI BARU*%0A';
      pesan += '*MMQ Al Anwar*%0A';
      pesan += '━━━━━━━━━━━━━━━━%0A%0A';
      pesan += '*Data Santri:*%0A';
      pesan += '• Nama: ' + encodeURIComponent(namaSantri) + '%0A';
      pesan += '• Tempat Lahir: ' + encodeURIComponent(tempatLahir) + '%0A';
      pesan += '• Tanggal Lahir: ' + encodeURIComponent(tglFormatted) + '%0A';
      pesan += '• Jenis Kelamin: ' + encodeURIComponent(jenisKelamin) + '%0A';
      pesan += '• Jenjang: ' + encodeURIComponent(jenjang) + '%0A%0A';
      pesan += '*Data Wali:*%0A';
      pesan += '• Nama Wali: ' + encodeURIComponent(namaWali) + '%0A';
      pesan += '• No. WhatsApp: ' + encodeURIComponent(noWa) + '%0A';
      pesan += '• Alamat: ' + encodeURIComponent(alamat) + '%0A';

      if (catatan) {
        pesan += '%0A*Catatan:*%0A' + encodeURIComponent(catatan) + '%0A';
      }

      pesan += '%0A━━━━━━━━━━━━━━━━%0A';
      pesan += '_Formulir dikirim melalui website resmi MMQ Al Anwar_';

      // Nomor WhatsApp resmi
      const waNumber = '6285235131224';
      const waUrl = 'https://wa.me/' + waNumber + '?text=' + pesan;

      // Buka WhatsApp
      window.open(waUrl, '_blank');
    });
  }

  // --- Smooth scroll for all anchor links ---
  document.querySelectorAll('a[href^="#"]').forEach(function (anchor) {
    anchor.addEventListener('click', function (e) {
      const targetId = this.getAttribute('href');
      if (targetId === '#') return;

      const target = document.querySelector(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }
    });
  });
});
