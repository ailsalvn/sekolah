/* ============================================================
   INAGATA SEKOLAH - PPDB Page JavaScript
   ============================================================ */

document.addEventListener('DOMContentLoaded', function () {

  let currentStep = 1;
  const totalSteps = 4;

  // ===== STEP NAVIGATION =====
  function goToStep(step) {
    // Validate current step before going forward
    if (step > currentStep) {
      const currentForm = document.getElementById('step-' + currentStep);
      const requiredFields = currentForm.querySelectorAll('input[required], select[required], textarea[required]');
      let valid = true;
      requiredFields.forEach(f => { if (!validateField(f)) valid = false; });

      // Special: check radio groups
      const radioGroups = currentForm.querySelectorAll('[data-radio-required]');
      radioGroups.forEach(rg => {
        const name = rg.dataset.radioRequired;
        const checked = currentForm.querySelector('input[name="' + name + '"]:checked');
        if (!checked) {
          valid = false;
          rg.classList.add('radio-error');
        } else {
          rg.classList.remove('radio-error');
        }
      });

      if (!valid) {
        showToast('Harap lengkapi semua field yang wajib diisi.', 'error');
        return;
      }
    }

    // Hide current, show next
    document.getElementById('step-' + currentStep).style.display = 'none';
    currentStep = step;

    if (step <= totalSteps) {
      document.getElementById('step-' + step).style.display = 'block';
    } else {
      document.getElementById('step-success').style.display = 'block';
      // Generate random registration number
      const regNum = '#PPDB-2024-' + String(Math.floor(10000 + Math.random() * 90000));
      document.querySelectorAll('.reg-number').forEach(el => el.textContent = regNum);
    }

    updateProgress(step);
    document.getElementById('form-anchor').scrollIntoView({ behavior: 'smooth' });
  }

  function updateProgress(step) {
    document.querySelectorAll('.prog-step').forEach((el, i) => {
      const s = i + 1;
      el.classList.remove('active', 'done');
      if (s < step) el.classList.add('done');
      if (s === step) el.classList.add('active');
    });
    document.querySelectorAll('.prog-line').forEach((el, i) => {
      el.style.background = (i + 1) < step ? 'var(--secondary)' : '#e0eaf5';
    });
  }

  // Attach nav buttons
  document.querySelectorAll('[data-next]').forEach(btn => {
    btn.addEventListener('click', () => goToStep(parseInt(btn.dataset.next)));
  });
  document.querySelectorAll('[data-prev]').forEach(btn => {
    btn.addEventListener('click', () => goToStep(parseInt(btn.dataset.prev)));
  });

  // ===== FILE UPLOAD =====
  document.querySelectorAll('.file-upload-area').forEach(area => {
    const inputId = area.dataset.for;
    const input = document.getElementById(inputId);
    const label = area.querySelector('.upload-label');
    if (!input) return;

    area.addEventListener('click', () => input.click());

    area.addEventListener('dragover', e => { e.preventDefault(); area.classList.add('drag-over'); });
    area.addEventListener('dragleave', () => area.classList.remove('drag-over'));
    area.addEventListener('drop', e => {
      e.preventDefault();
      area.classList.remove('drag-over');
      if (e.dataTransfer.files[0]) {
        input.files = e.dataTransfer.files;
        updateLabel(label, e.dataTransfer.files[0].name);
        area.classList.add('uploaded');
      }
    });

    input.addEventListener('change', () => {
      if (input.files[0]) {
        updateLabel(label, input.files[0].name);
        area.classList.add('uploaded');
      }
    });
  });

  function updateLabel(label, filename) {
    if (label) label.innerHTML = '<span style="color:var(--secondary);font-weight:700">✓ ' + filename + '</span>';
  }

  // ===== SUBMIT STEP 4 (Formspree) =====
  const finalForm = document.getElementById('ppdb-main-form');
  if (finalForm) {
    finalForm.addEventListener('submit', async function (e) {
      e.preventDefault();

      const checkbox = document.getElementById('agree-check');
      if (!checkbox || !checkbox.checked) {
        showToast('Harap centang pernyataan persetujuan terlebih dahulu.', 'error');
        return;
      }

      const btn = document.getElementById('submit-btn');
      btn.disabled = true;
      btn.textContent = 'Mengirim...';

      try {
        const formData = new FormData(finalForm);
        const response = await fetch(finalForm.action, {
          method: 'POST',
          body: formData,
          headers: { 'Accept': 'application/json' }
        });

        if (response.ok) {
          goToStep(totalSteps + 1);
        } else {
          throw new Error('Server error');
        }
      } catch (err) {
        showToast('Terjadi kesalahan. Coba lagi atau hubungi panitia.', 'error');
        btn.disabled = false;
        btn.textContent = '🎉 Kirim Pendaftaran';
      }
    });
  }

  // ===== FAQ ACCORDION =====
  document.querySelectorAll('.faq-q').forEach(q => {
    q.addEventListener('click', function () {
      const item = this.parentElement;
      const isOpen = item.classList.contains('open');
      document.querySelectorAll('.faq-item.open').forEach(i => i.classList.remove('open'));
      if (!isOpen) item.classList.add('open');
    });
  });

});
