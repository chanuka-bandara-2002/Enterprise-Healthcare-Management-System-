// ─── Dashboard KPI animation ───
function animateValue(el, end, duration = 1200) {
  let start = 0;
  const step = end / (duration / 16);
  const timer = setInterval(() => {
    start += step;
    if (start >= end) { el.textContent = end.toLocaleString(); clearInterval(timer); }
    else { el.textContent = Math.floor(start).toLocaleString(); }
  }, 16);
}
document.querySelectorAll('[data-count]').forEach(el => {
  animateValue(el, parseInt(el.dataset.count));
});

// ─── Appointments Chart ───
const apptCtx = document.getElementById('appointmentsChart');
if (apptCtx) {
  new Chart(apptCtx, {
    type: 'bar',
    data: {
      labels: ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'],
      datasets: [{
        label: 'Appointments',
        data: [42, 58, 35, 67, 52, 28, 15],
        backgroundColor: '#2563eb',
        borderRadius: 6,
        borderSkipped: false,
      }, {
        label: 'Completed',
        data: [38, 50, 30, 60, 45, 24, 12],
        backgroundColor: '#10b981',
        borderRadius: 6,
        borderSkipped: false,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: true, position: 'top', labels: { boxWidth: 10, font: { size: 11 }, usePointStyle: true } } },
      scales: {
        x: { grid: { display: false }, ticks: { font: { size: 11 } } },
        y: { grid: { color: '#f3f4f6' }, ticks: { font: { size: 11 } } }
      }
    }
  });
}

// ─── Revenue Chart ───
const revCtx = document.getElementById('revenueChart');
if (revCtx) {
  const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec'];
  new Chart(revCtx, {
    type: 'line',
    data: {
      labels,
      datasets: [{
        label: 'Revenue ($)',
        data: [48000, 52000, 61000, 55000, 70000, 82000, 75000, 91000, 87000, 95000, 88000, 104000],
        borderColor: '#2563eb',
        backgroundColor: 'rgba(37,99,235,0.08)',
        fill: true,
        tension: 0.4,
        pointBackgroundColor: '#2563eb',
        pointRadius: 4,
      }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { display: false } },
      scales: {
        x: { grid: { display: false }, ticks: { font: { size: 11 } } },
        y: { grid: { color: '#f3f4f6' }, ticks: { font: { size: 11 }, callback: v => '$' + (v/1000) + 'k' } }
      }
    }
  });
}

// ─── Department donut ───
const deptCtx = document.getElementById('departmentChart');
if (deptCtx) {
  new Chart(deptCtx, {
    type: 'doughnut',
    data: {
      labels: ['Cardiology', 'Neurology', 'Pediatrics', 'Orthopedics', 'Oncology'],
      datasets: [{ data: [28, 19, 24, 16, 13], backgroundColor: ['#2563eb','#10b981','#f59e0b','#7c3aed','#ef4444'], borderWidth: 0, hoverOffset: 4 }]
    },
    options: {
      responsive: true, maintainAspectRatio: false,
      plugins: { legend: { position: 'right', labels: { boxWidth: 10, font: { size: 11 }, usePointStyle: true } } },
      cutout: '68%'
    }
  });
}
