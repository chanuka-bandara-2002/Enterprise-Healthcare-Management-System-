const patients = [
  { id: 'P-001', name: 'Sarah Johnson', age: 34, gender: 'F', condition: 'Hypertension', doctor: 'Dr. Smith', status: 'Active', blood: 'A+', phone: '555-0101', admitted: '2024-01-15' },
  { id: 'P-002', name: 'Michael Chen', age: 52, gender: 'M', condition: 'Diabetes Type 2', doctor: 'Dr. Patel', status: 'Active', blood: 'O+', phone: '555-0102', admitted: '2024-01-18' },
  { id: 'P-003', name: 'Emily Davis', age: 28, gender: 'F', condition: 'Asthma', doctor: 'Dr. Williams', status: 'Discharged', blood: 'B+', phone: '555-0103', admitted: '2024-01-10' },
  { id: 'P-004', name: 'Robert Martinez', age: 67, gender: 'M', condition: 'Arthritis', doctor: 'Dr. Brown', status: 'Critical', blood: 'AB-', phone: '555-0104', admitted: '2024-01-20' },
  { id: 'P-005', name: 'Lisa Thompson', age: 45, gender: 'F', condition: 'Migraine', doctor: 'Dr. Smith', status: 'Active', blood: 'O-', phone: '555-0105', admitted: '2024-01-22' },
  { id: 'P-006', name: 'James Wilson', age: 38, gender: 'M', condition: 'Fracture', doctor: 'Dr. Brown', status: 'Active', blood: 'A-', phone: '555-0106', admitted: '2024-01-25' },
  { id: 'P-007', name: 'Anna Rodriguez', age: 61, gender: 'F', condition: 'Cardiac', doctor: 'Dr. Patel', status: 'Active', blood: 'B-', phone: '555-0107', admitted: '2024-01-28' },
  { id: 'P-008', name: 'David Lee', age: 29, gender: 'M', condition: 'Appendicitis', doctor: 'Dr. Williams', status: 'Discharged', blood: 'O+', phone: '555-0108', admitted: '2024-01-08' },
  { id: 'P-009', name: 'Patricia King', age: 55, gender: 'F', condition: 'Pneumonia', doctor: 'Dr. Smith', status: 'Critical', blood: 'A+', phone: '555-0109', admitted: '2024-02-01' },
  { id: 'P-010', name: 'Charles White', age: 42, gender: 'M', condition: 'Kidney Stone', doctor: 'Dr. Patel', status: 'Active', blood: 'AB+', phone: '555-0110', admitted: '2024-02-03' },
];

const colors = ['#2563eb','#10b981','#f59e0b','#7c3aed','#ef4444','#06b6d4','#ec4899','#84cc16'];
function avatarColor(name) { let h = 0; for (let c of name) h += c.charCodeAt(0); return colors[h % colors.length]; }
function initials(name) { return name.split(' ').map(n => n[0]).join('').slice(0,2).toUpperCase(); }

function statusBadge(s) {
  const map = { Active: 'badge-success', Discharged: 'badge-gray', Critical: 'badge-danger' };
  return `<span class="badge ${map[s] || 'badge-gray'}">${s}</span>`;
}

function renderTable(data) {
  const tbody = document.getElementById('patientTbody');
  if (!tbody) return;
  tbody.innerHTML = data.map(p => `
    <tr>
      <td><div class="td-user">
        <div class="td-avatar" style="background:${avatarColor(p.name)}">${initials(p.name)}</div>
        <div><div class="font-semibold" style="color:var(--gray-900)">${p.name}</div><div class="text-xs text-gray">${p.id}</div></div>
      </div></td>
      <td>${p.age}</td>
      <td>${p.gender === 'M' ? 'Male' : 'Female'}</td>
      <td>${p.condition}</td>
      <td>${p.doctor}</td>
      <td>${p.blood}</td>
      <td>${statusBadge(p.status)}</td>
      <td>${p.admitted}</td>
      <td>
        <div class="flex gap-2">
          <button class="btn btn-sm btn-secondary" onclick="viewPatient('${p.id}')">View</button>
          <button class="btn btn-sm btn-outline" onclick="editPatient('${p.id}')">Edit</button>
        </div>
      </td>
    </tr>`).join('');
}
renderTable(patients);

// ─── Search & Filter ───
const searchEl = document.getElementById('patientSearch');
const statusEl = document.getElementById('statusFilter');
function filterPatients() {
  const q = (searchEl?.value || '').toLowerCase();
  const s = statusEl?.value || '';
  renderTable(patients.filter(p =>
    (p.name.toLowerCase().includes(q) || p.id.toLowerCase().includes(q) || p.condition.toLowerCase().includes(q)) &&
    (s === '' || p.status === s)
  ));
}
searchEl?.addEventListener('input', filterPatients);
statusEl?.addEventListener('change', filterPatients);

// ─── Add Patient ───
const addForm = document.getElementById('addPatientForm');
addForm?.addEventListener('submit', e => {
  e.preventDefault();
  const fd = new FormData(addForm);
  const newP = {
    id: 'P-0' + (patients.length + 11),
    name: fd.get('name'), age: fd.get('age'), gender: fd.get('gender'),
    condition: fd.get('condition'), doctor: fd.get('doctor'),
    status: 'Active', blood: fd.get('blood'), phone: fd.get('phone'),
    admitted: new Date().toISOString().split('T')[0]
  };
  patients.unshift(newP);
  renderTable(patients);
  addForm.reset();
  Modal.close('addPatientModal');
  Toast.show('Patient added', `${newP.name} registered successfully`, 'success');
});

window.viewPatient = id => {
  const p = patients.find(x => x.id === id);
  if (!p) return;
  document.getElementById('viewPatientContent').innerHTML = `
    <div style="text-align:center;margin-bottom:20px">
      <div class="td-avatar" style="background:${avatarColor(p.name)};width:56px;height:56px;font-size:1.2rem;margin:0 auto 10px">${initials(p.name)}</div>
      <div class="font-bold" style="font-size:1.1rem">${p.name}</div>
      <div class="text-gray text-sm">${p.id}</div>
    </div>
    <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px">
      ${[['Age', p.age],['Gender', p.gender==='M'?'Male':'Female'],['Blood Type', p.blood],['Phone', p.phone],['Condition', p.condition],['Doctor', p.doctor],['Status', p.status],['Admitted', p.admitted]].map(([l,v])=>`
      <div style="background:var(--gray-50);border-radius:8px;padding:10px">
        <div class="text-xs text-gray">${l}</div>
        <div class="font-semibold" style="margin-top:3px">${v}</div>
      </div>`).join('')}
    </div>`;
  Modal.open('viewPatientModal');
};
window.editPatient = id => { Toast.show('Edit mode', `Editing patient ${id}`, 'info'); };
