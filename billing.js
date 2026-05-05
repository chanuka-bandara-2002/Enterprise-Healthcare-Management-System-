const invoices = [
  { id: 'INV-2024-001', patient: 'Sarah Johnson', doctor: 'Dr. Smith', date: '2024-01-15', due: '2024-02-15', amount: 1250.00, paid: 1250.00, status: 'Paid', services: ['Consultation','ECG','Blood Test'] },
  { id: 'INV-2024-002', patient: 'Michael Chen', doctor: 'Dr. Patel', date: '2024-01-18', due: '2024-02-18', amount: 3400.00, paid: 0, status: 'Pending', services: ['Hospitalization','Insulin Treatment','Lab Work'] },
  { id: 'INV-2024-003', patient: 'Emily Davis', doctor: 'Dr. Williams', date: '2024-01-10', due: '2024-02-10', amount: 850.00, paid: 850.00, status: 'Paid', services: ['Consultation','Spirometry'] },
  { id: 'INV-2024-004', patient: 'Robert Martinez', doctor: 'Dr. Brown', date: '2024-01-20', due: '2024-02-20', amount: 5200.00, paid: 2600.00, status: 'Partial', services: ['Surgery','Physiotherapy','X-Ray'] },
  { id: 'INV-2024-005', patient: 'Lisa Thompson', doctor: 'Dr. Smith', date: '2024-01-22', due: '2024-02-22', amount: 650.00, paid: 0, status: 'Overdue', services: ['MRI Scan','Consultation'] },
  { id: 'INV-2024-006', patient: 'James Wilson', doctor: 'Dr. Brown', date: '2024-01-25', due: '2024-02-25', amount: 2100.00, paid: 2100.00, status: 'Paid', services: ['Cast Application','X-Ray','Follow-up'] },
  { id: 'INV-2024-007', patient: 'Anna Rodriguez', doctor: 'Dr. Patel', date: '2024-01-28', due: '2024-02-28', amount: 4800.00, paid: 0, status: 'Pending', services: ['Angiography','Cardiology Consult','ICU'] },
  { id: 'INV-2024-008', patient: 'Charles White', doctor: 'Dr. Patel', date: '2024-02-03', due: '2024-03-03', amount: 1800.00, paid: 900.00, status: 'Partial', services: ['Lithotripsy','Ultrasound'] },
];

function invBadge(s) {
  const map = { Paid: 'badge-success', Pending: 'badge-warning', Partial: 'badge-info', Overdue: 'badge-danger' };
  return `<span class="badge ${map[s] || 'badge-gray'}">${s}</span>`;
}

function renderInvoices(data) {
  const tbody = document.getElementById('invoiceTbody');
  if (!tbody) return;
  tbody.innerHTML = data.map(inv => `
    <tr>
      <td><span class="font-semibold text-sm" style="color:var(--primary)">${inv.id}</span></td>
      <td>${inv.patient}</td>
      <td>${inv.doctor}</td>
      <td>${inv.date}</td>
      <td>${inv.due}</td>
      <td><strong>$${inv.amount.toLocaleString('en-US',{minimumFractionDigits:2})}</strong></td>
      <td>$${inv.paid.toLocaleString('en-US',{minimumFractionDigits:2})}</td>
      <td>$${(inv.amount-inv.paid).toLocaleString('en-US',{minimumFractionDigits:2})}</td>
      <td>${invBadge(inv.status)}</td>
      <td>
        <div class="flex gap-2">
          <button class="btn btn-sm btn-secondary" onclick="viewInvoice('${inv.id}')">View</button>
          ${inv.status !== 'Paid' ? `<button class="btn btn-sm btn-success" onclick="markPaid('${inv.id}')">Pay</button>` : ''}
        </div>
      </td>
    </tr>`).join('');
  updateSummary(data);
}
renderInvoices(invoices);

function updateSummary(data) {
  const total = data.reduce((s, i) => s + i.amount, 0);
  const collected = data.reduce((s, i) => s + i.paid, 0);
  const pending = total - collected;
  const el = (id, v) => { const e = document.getElementById(id); if (e) e.textContent = '$' + v.toLocaleString('en-US',{minimumFractionDigits:2}); };
  el('totalRevenue', total); el('totalCollected', collected); el('totalPending', pending);
}

window.markPaid = id => {
  const inv = invoices.find(i => i.id === id);
  if (inv) { inv.paid = inv.amount; inv.status = 'Paid'; renderInvoices(invoices); Toast.show('Payment recorded', `${id} marked as paid`, 'success'); }
};

window.viewInvoice = id => {
  const inv = invoices.find(i => i.id === id);
  if (!inv) return;
  document.getElementById('invoiceDetail').innerHTML = `
    <div style="border:2px dashed var(--gray-200);border-radius:12px;padding:24px">
      <div style="display:flex;justify-content:space-between;align-items:flex-start;margin-bottom:20px">
        <div>
          <div style="font-size:1.2rem;font-weight:700;color:var(--primary)">INVOICE</div>
          <div style="font-weight:600;margin-top:4px">${inv.id}</div>
        </div>
        <div>${invBadge(inv.status)}</div>
      </div>
      <div style="display:grid;grid-template-columns:1fr 1fr;gap:12px;margin-bottom:20px">
        <div><div class="text-xs text-gray">Patient</div><div class="font-semibold">${inv.patient}</div></div>
        <div><div class="text-xs text-gray">Doctor</div><div class="font-semibold">${inv.doctor}</div></div>
        <div><div class="text-xs text-gray">Issue Date</div><div class="font-semibold">${inv.date}</div></div>
        <div><div class="text-xs text-gray">Due Date</div><div class="font-semibold">${inv.due}</div></div>
      </div>
      <div style="background:var(--gray-50);border-radius:8px;padding:14px;margin-bottom:16px">
        <div class="text-xs text-gray" style="margin-bottom:8px;font-weight:600">SERVICES</div>
        ${inv.services.map(s => `<div style="display:flex;justify-content:space-between;padding:5px 0;border-bottom:1px solid var(--gray-100);font-size:0.875rem"><span>${s}</span></div>`).join('')}
      </div>
      <div style="display:flex;justify-content:space-between;font-weight:700;font-size:1rem;padding-top:8px">
        <span>Total Amount</span><span style="color:var(--primary)">$${inv.amount.toLocaleString('en-US',{minimumFractionDigits:2})}</span>
      </div>
      <div style="display:flex;justify-content:space-between;color:var(--success);font-size:0.875rem;margin-top:4px">
        <span>Paid</span><span>$${inv.paid.toLocaleString('en-US',{minimumFractionDigits:2})}</span>
      </div>
      <div style="display:flex;justify-content:space-between;color:var(--danger);font-size:0.875rem;margin-top:4px">
        <span>Balance Due</span><span>$${(inv.amount-inv.paid).toLocaleString('en-US',{minimumFractionDigits:2})}</span>
      </div>
    </div>`;
  Modal.open('viewInvoiceModal');
};

// ─── Filter ───
const invSearch = document.getElementById('invSearch');
const invStatus = document.getElementById('invStatusFilter');
function filterInvoices() {
  const q = (invSearch?.value || '').toLowerCase();
  const s = invStatus?.value || '';
  renderInvoices(invoices.filter(i =>
    (i.patient.toLowerCase().includes(q) || i.id.toLowerCase().includes(q)) &&
    (s === '' || i.status === s)
  ));
}
invSearch?.addEventListener('input', filterInvoices);
invStatus?.addEventListener('change', filterInvoices);

// ─── New invoice form ───
const newInvForm = document.getElementById('newInvoiceForm');
newInvForm?.addEventListener('submit', e => {
  e.preventDefault();
  const fd = new FormData(newInvForm);
  const inv = {
    id: 'INV-2024-0' + (invoices.length + 9),
    patient: fd.get('patient'), doctor: fd.get('doctor'),
    date: new Date().toISOString().split('T')[0],
    due: fd.get('due'),
    amount: parseFloat(fd.get('amount')), paid: 0,
    status: 'Pending', services: [fd.get('service')]
  };
  invoices.unshift(inv);
  renderInvoices(invoices);
  newInvForm.reset();
  Modal.close('newInvoiceModal');
  Toast.show('Invoice created', `${inv.id} generated`, 'success');
});
