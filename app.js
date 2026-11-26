const sample = document.querySelector('#sample');
const label = document.querySelector('#connection');
const rows = document.querySelector('#events');
const status = document.querySelector('#status');
let start = performance.now();
let count = 0;

function record(event) {
  const keyboard = event.type === 'keydown' || event.type === 'keyup';
  if (keyboard && event.key !== 'Enter' && event.key !== ' ') return;
  let detail = '';
  if (keyboard) detail = event.key === ' ' ? 'Space' : event.key;
  if (event.type === 'pointerdown' || event.type === 'pointerup') detail = event.pointerType;
  const row = rows.insertRow(0);
  for (const value of [`${Math.round(performance.now() - start)} ms`, label.value, event.type, detail]) {
    row.insertCell().textContent = value || '—';
  }
  if (rows.rows.length > 24) rows.deleteRow(-1);
  count++;
  status.textContent = `${count} ${count === 1 ? 'event' : 'events'}. Last received ${event.type} under ${label.value}.`;
}

for (const type of ['focus', 'pointerdown', 'pointerup', 'click', 'keydown', 'keyup']) {
  sample.addEventListener(type, record);
}
document.querySelector('#reset').addEventListener('click', () => {
  rows.replaceChildren();
  start = performance.now();
  count = 0;
  status.textContent = 'Waiting for input on the sample button.';
});
