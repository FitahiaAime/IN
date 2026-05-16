document.addEventListener('DOMContentLoaded', () => {
  // Date et heure
  const today = new Date();
  const options = { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' };
  const shortOptions = { day: 'numeric', month: 'numeric', year: 'numeric' };
  
  document.querySelectorAll('[data-today-long]').forEach(el => el.textContent = today.toLocaleDateString('fr-FR', options));
  document.querySelectorAll('[data-today-short]').forEach(el => el.textContent = today.toLocaleDateString('fr-FR', shortOptions));
  
  function updateTime() {
    document.querySelectorAll('[data-current-time]').forEach(el => {
      el.textContent = new Date().toLocaleTimeString('fr-FR', { hour: '2-digit', minute: '2-digit' });
    });
  }
  updateTime();
  setInterval(updateTime, 1000);

  // Filtres
  document.querySelectorAll('.filter-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const filter = btn.dataset.filter;
      document.querySelectorAll('.check-row').forEach(row => {
        row.style.display = (filter === 'all' || row.dataset.status === filter) ? '' : 'none';
      });
    });
  });

  // Toggle status
  document.querySelectorAll('.status-toggle').forEach(toggle => {
    toggle.querySelectorAll('.status-btn').forEach(btn => {
      btn.addEventListener('click', () => {
        const row = btn.closest('.check-row');
        toggle.querySelectorAll('.status-btn').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const status = btn.dataset.status;
        row.dataset.status = status;
        row.classList.remove('checked', 'late-row', 'absent-row');
        
        if (status === 'present') row.classList.add('checked');
        else if (status === 'late') row.classList.add('checked', 'late-row');
        else if (status === 'absent') row.classList.add('absent-row');
        else if (status === 'remote') row.classList.add('checked');

        // Désactiver les inputs si absent
        const timeInputs = row.querySelector('.time-inputs');
        if (status === 'absent') timeInputs.classList.add('disabled');
        else timeInputs.classList.remove('disabled');
      });
    });
  });
});

function quickCheck() {
  const input = document.getElementById('quickId');
  const result = document.getElementById('quickResult');
  const id = input.value.trim().toUpperCase();
  
  if (!id) return;
  
  // Simulation
  if (id.startsWith('EMP-')) {
    result.className = 'quick-result show success';
    result.innerHTML = `<i class="fa-solid fa-check-circle"></i> Pointage réussi pour <b>${id}</b> à ${new Date().toLocaleTimeString('fr-FR', {hour:'2-digit', minute:'2-digit'})}`;
    input.value = '';
    setTimeout(() => result.classList.remove('show'), 3000);
  } else {
    result.className = 'quick-result show error';
    result.innerHTML = `<i class="fa-solid fa-circle-xmark"></i> ID employé invalide`;
  }
}

function markAllPresent() {
  document.querySelectorAll('.check-row[data-status="pending"]').forEach(row => {
    const presentBtn = row.querySelector('[data-status="present"]');
    if (presentBtn) presentBtn.click();
  });
}

function validateAll() {
  alert('Session de pointage validée et enregistrée avec succès !');
}

function startScanMode() {
  alert('Mode scanner activé. Utilisez votre lecteur de badge QR/RFID.');
}

function openManualEntry() {
  alert('Ouverture du formulaire d\'entrée manuelle...');
}