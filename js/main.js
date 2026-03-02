/* ============================================================
   INAGATA SEKOLAH - Global JavaScript
   ============================================================ */

// ===== NAVBAR HIGHLIGHT (active page) =====
(function() {
  const page = window.location.pathname.split('/').pop() || 'index.html';
  document.querySelectorAll('.nav-links a').forEach(a => {
    const href = a.getAttribute('href');
    if (href === page || (page === '' && href === 'index.html')) {
      a.classList.add('active');
    }
  });
})();

// ===== TAB BUTTONS =====
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('.tab-btn').forEach(btn => {
    btn.addEventListener('click', function() {
      const nav = this.closest('.tab-nav');
      nav.querySelectorAll('.tab-btn').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });

  // Pagination
  document.querySelectorAll('.page-num').forEach(btn => {
    btn.addEventListener('click', function() {
      const text = this.textContent.trim();
      if (text === '‹' || text === '›') return;
      this.closest('.page-nums').querySelectorAll('.page-num').forEach(b => b.classList.remove('active'));
      this.classList.add('active');
    });
  });
});

// ===== TOAST NOTIFICATION =====
function showToast(message, type = 'success') {
  let toast = document.querySelector('.toast');
  if (!toast) {
    toast = document.createElement('div');
    toast.className = 'toast';
    document.body.appendChild(toast);
  }
  toast.textContent = message;
  toast.className = 'toast ' + type;
  setTimeout(() => toast.classList.add('show'), 10);
  setTimeout(() => toast.classList.remove('show'), 3500);
}

// ===== FORM VALIDATION HELPER =====
function validateField(input) {
  const group = input.closest('.form-group');
  if (!group) return true;

  const value = input.value.trim();
  let valid = true;
  let msg = '';

  if (input.hasAttribute('required') && value === '') {
    valid = false;
    msg = 'Field ini wajib diisi.';
  } else if (input.type === 'email' && value !== '') {
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(value)) { valid = false; msg = 'Format email tidak valid.'; }
  } else if (input.type === 'tel' && value !== '') {
    const telRegex = /^[\d\s\-\+\(\)]{8,}$/;
    if (!telRegex.test(value)) { valid = false; msg = 'Nomor telepon tidak valid.'; }
  } else if (input.dataset.minval && value !== '') {
    if (parseFloat(value) < parseFloat(input.dataset.minval)) {
      valid = false; msg = 'Nilai terlalu kecil.';
    }
  }

  if (!valid) {
    group.classList.add('has-error');
    input.classList.add('error');
    let errEl = group.querySelector('.error-msg');
    if (!errEl) { errEl = document.createElement('span'); errEl.className = 'error-msg'; group.appendChild(errEl); }
    errEl.textContent = msg;
  } else {
    group.classList.remove('has-error');
    input.classList.remove('error');
  }
  return valid;
}

function validateForm(form) {
  const fields = form.querySelectorAll('input[required], select[required], textarea[required]');
  let allValid = true;
  fields.forEach(f => { if (!validateField(f)) allValid = false; });
  if (!allValid) showToast('Harap lengkapi semua field yang wajib diisi.', 'error');
  return allValid;
}

// Attach live validation
document.addEventListener('DOMContentLoaded', function() {
  document.querySelectorAll('input, select, textarea').forEach(input => {
    input.addEventListener('blur', () => validateField(input));
  });
});
