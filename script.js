
const $ = id => document.getElementById(id);
$('menu').addEventListener('click', () => $('links').classList.toggle('open'));
document.querySelectorAll('#links a').forEach(a => a.addEventListener('click', () => $('links').classList.remove('open')));
const STORAGE = 'xonqa_digital_murojaatlar_v1';
function read() { try { return JSON.parse(localStorage.getItem(STORAGE) || '[]') } catch (e) { return [] } }
function write(items) { localStorage.setItem(STORAGE, JSON.stringify(items)) }
function esc(s) { return String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c])) }
function render() {
    const items = read(); $('statTotal').textContent = items.length; $('statNew').textContent = items.filter(x => x.status === 'Yangi').length;
    $('reportList').innerHTML = items.length ? items.slice().reverse().map(x => `<article class="report"><div class="report-top"><span>${esc(x.category)}</span><span class="status">${esc(x.status)}</span></div><small>${esc(x.address)} · ${esc(x.date)}</small><p>${esc(x.description)}</p></article>`).join('') : '<div class="empty">Hozircha murojaatlar yo‘q. Birinchi murojaatni yuborishingiz mumkin.</div>';
}
$('appealForm').addEventListener('submit', e => { e.preventDefault(); const category = $('category').value, address = $('address').value.trim(), description = $('description').value.trim(); const items = read(); items.push({ id: Date.now(), category, address, description, status: 'Yangi', date: new Date().toLocaleString('uz-UZ') }); try { write(items) } catch (err) { alert('Brauzer xotirasiga saqlab bo‘lmadi.'); return; } e.target.reset(); render(); });
render();
