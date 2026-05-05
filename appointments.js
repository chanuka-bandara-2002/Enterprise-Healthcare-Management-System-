const appointments = [
  { id: 'APT-001', patient: 'Sarah Johnson', doctor: 'Dr. Smith', dept: 'Cardiology', date: '2024-02-05', time: '09:00', type: 'Consultation', status: 'Confirmed' },
  { id: 'APT-002', patient: 'Michael Chen', doctor: 'Dr. Patel', dept: 'Endocrinology', date: '2024-02-05', time: '10:30', type: 'Follow-up', status: 'Pending' },
  { id: 'APT-003', patient: 'Emily Davis', doctor: 'Dr. Williams', dept: 'Pulmonology', date: '2024-02-05', time: '11:00', type: 'Check-up', status: 'Completed' },
  { id: 'APT-004', patient: 'Robert Martinez', doctor: 'Dr. Brown', dept: 'Orthopedics', date: '2024-02-06', time: '09:30', type: 'Consultation', status: 'Cancelled' },
  { id: 'APT-005', patient: 'Lisa Thompson', doctor: 'Dr. Smith', dept: 'Neurology', date: '2024-02-06', time: '14:00', type: 'Follow-up', status: 'Confirmed' },
  { id: 'APT-006', patient: 'James Wilson', doctor: 'Dr. Brown', dept: 'Orthopedics', date: '2024-02-07', time: '11:30', type: 'X-Ray Review', status: 'Pending' },
  { id: 'APT-007', patient: 'Anna Rodriguez', doctor: 'Dr. Patel', dept: 'Cardiology', date: '2024-02-07', time: '15:00', type: 'ECG', status: 'Confirmed' },
  { id: 'APT-008', patient: 'Patricia King', doctor: 'Dr. Smith', dept: 'Pulmonology', date: '2024-02-08', time: '09:00', type: 'Emergency', status: 'Confirmed' },
  { id: 'APT-009', patient: 'Charles White', doctor: 'Dr. Patel', dept: 'Nephrology', date: '2024-02-08', time: '10:00', type: 'Ultrasound', status: 'Pending' },
  { id: 'APT-010', patient: 'David Lee', doctor: 'Dr. Williams', dept: 'Surgery', date: '2024-02-09', time: '08:00', type: 'Post-op', status: 'Completed' },
];

function apptBadge(s) {
  const map = { Confirmed: 'badge-primary', Pending: 'badge-warning', Completed: 'badge-success', Cancelled: 'badge-danger' };
  return `<span class="badge ${map[s] || 'badge-gray'}">${s}</span>`;
}

function renderAppts(data) {
  const tbody = document.getElementById('apptTbody');
  if (!tbody) return;
  tbody.innerHTML = data.map(a => `
    <tr>
      <td><span class="font-semibold text-sm">${a.id}</span></td>
      <td>${a.patient}</td>
      <td>${a.doctor}</td>
      <td>${a.dept}</td>
      <td>${a.date}</td>
      <td>${a.time}</td>
      <td><span class="badge badge-gray">${a.type}</span></td>
      <td>${apptBadge(a.status)}</td>
      <td>
        <div class="flex gap-2">
          <button class="btn btn-sm btn-secondary" onclick="changeStatus('${a.id}','Completed')">Complete</button>
          <button class="btn btn-sm btn-danger btn-outline" style="color:var(--danger);background:transparent;border:1.5px solid var(--danger)" onclick="changeStatus('${a.id}','Cancelled')">Cancel</button>
        </div>
      </td>
    </tr>`).join('');
}
renderAppts(appointments);

function changeStatus(id, status) {
  const a = appointments.find(x => x.id === id);
  if (a) { a.status = status; renderAppts(appointments); Toast.show('Updated', `${id} marked as ${status}`, 'success'); }
}

// ─── Filter ───
const apptSearch = document.getElementById('apptSearch');
const apptStatus = document.getElementById('apptStatusFilter');
function filterAppts() {
  const q = (apptSearch?.value || '').toLowerCase();
  const s = apptStatus?.value || '';
  renderAppts(appointments.filter(a =>
    (a.patient.toLowerCase().includes(q) || a.doctor.toLowerCase().includes(q) || a.id.toLowerCase().includes(q)) &&
    (s === '' || a.status === s)
  ));
}
apptSearch?.addEventListener('input', filterAppts);
apptStatus?.addEventListener('change', filterAppts);

// ─── Book Appointment ───
const bookForm = document.getElementById('bookApptForm');
bookForm?.addEventListener('submit', e => {
  e.preventDefault();
  const fd = new FormData(bookForm);
  const newA = {
    id: 'APT-0' + (appointments.length + 11),
    patient: fd.get('patient'), doctor: fd.get('doctor'),
    dept: fd.get('dept'), date: fd.get('date'), time: fd.get('time'),
    type: fd.get('type'), status: 'Pending'
  };
  appointments.unshift(newA);
  renderAppts(appointments);
  bookForm.reset();
  Modal.close('bookApptModal');
  Toast.show('Appointment booked', `${newA.id} scheduled for ${newA.date}`, 'success');
});

// ─── Calendar render ───
const calGrid = document.getElementById('calendarGrid');
if (calGrid) {
  const now = new Date(2024, 1, 1);
  const month = now.getMonth();
  const year = now.getFullYear();
  const firstDay = new Date(year, month, 1).getDay();
  const daysInMonth = new Date(year, month + 1, 0).getDate();
  const days = ['Sun', 'Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat'];

  let html = days.map(d => `<div class="cal-header">${d}</div>`).join('');
  for (let i = 0; i < firstDay; i++) html += `<div class="cal-day other-month"><div class="cal-date">${new Date(year, month, -firstDay + i + 1).getDate()}</div></div>`;

  for (let d = 1; d <= daysInMonth; d++) {
    const dateStr = `2024-02-${String(d).padStart(2,'0')}`;
    const dayAppts = appointments.filter(a => a.date === dateStr);
    const isToday = d === 5;
    html += `<div class="cal-day${isToday ? ' today' : ''}">
      <div class="cal-date">${d}</div>
      ${dayAppts.slice(0,2).map(a => {
        const cls = a.status === 'Cancelled' ? 'red' : a.status === 'Completed' ? 'green' : a.status === 'Pending' ? 'orange' : '';
        return `<div class="cal-event ${cls}">${a.time} ${a.patient.split(' ')[0]}</div>`;
      }).join('')}
      ${dayAppts.length > 2 ? `<div style="font-size:0.65rem;color:var(--gray-400)">+${dayAppts.length-2} more</div>` : ''}
    </div>`;
  }
  calGrid.innerHTML = html;
}
