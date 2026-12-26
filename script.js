const menuToggle = document.getElementById('menuToggle');
const mainNav = document.getElementById('mainNav');

menuToggle?.addEventListener('click', () => {
  const isOpen = mainNav.classList.toggle('open');
  menuToggle.setAttribute('aria-expanded', String(isOpen));
  menuToggle.setAttribute('aria-label', isOpen ? 'Tutup menu' : 'Buka menu');
});

mainNav?.querySelectorAll('a').forEach(link => {
  link.addEventListener('click', () => {
    mainNav.classList.remove('open');
    menuToggle?.setAttribute('aria-expanded', 'false');
    menuToggle?.setAttribute('aria-label', 'Buka menu');
  });
});

document.getElementById('year').textContent = new Date().getFullYear();

const registrationForm = document.getElementById('registrationForm');
registrationForm?.addEventListener('submit', (event) => {
  event.preventDefault();
  if (!registrationForm.reportValidity()) return;

  const data = new FormData(registrationForm);
  const message = [
    'Assalamu’alaikum, saya ingin mendaftarkan calon santri baru di MMQ Al Anwar.',
    '',
    `Nama calon santri: ${data.get('nama')}`,
    `Nama orang tua/wali: ${data.get('wali')}`,
    `Tempat, tanggal lahir: ${data.get('lahir') || '[belum diisi]'}`,
    `Jenjang yang dituju: ${data.get('jenjang') || '[belum dipilih]'}`,
    `Nomor WhatsApp wali: ${data.get('telepon')}`,
    `Alamat domisili: ${data.get('alamat') || '[belum diisi]'}`,
    '',
    'Saya siap melengkapi persyaratan berupa fotokopi akta kelahiran. Mohon informasi lebih lanjut mengenai proses pendaftaran dan biaya.',
    'Terima kasih.'
  ].join('\n');

  const whatsappUrl = `https://wa.me/6281252529820?text=${encodeURIComponent(message)}`;
  const status = document.getElementById('formStatus');
  status.textContent = 'WhatsApp sedang dibuka. Periksa kembali pesan pendaftaran sebelum menekan tombol kirim.';
  window.open(whatsappUrl, '_blank', 'noopener,noreferrer');
});
