function remaining(end, now) {
  const seconds = Math.max(0, Math.ceil((end - now) / 1000));
  return [Math.floor(seconds / 60), seconds % 60].map(n => String(n).padStart(2, '0')).join(':');
}

async function setup() {
  const $ = selector => document.querySelector(selector);
  const minutes = $('#minutes');
  let { end } = await chrome.storage.local.get('end');
  const render = () => {
    $('output').textContent = end ? remaining(end, Date.now()) :
      minutes.checkValidity() ? remaining(Number(minutes.value) * 60000, 0) : '--:--';
    $('#start').disabled = end > Date.now();
  };
  minutes.required = true;
  minutes.oninput = render;
  $('#start').onclick = async () => {
    if (!minutes.reportValidity()) return;
    end = Date.now() + Number(minutes.value) * 60000;
    render();
    await chrome.storage.local.set({ end });
  };
  $('#reset').onclick = async () => {
    end = null;
    render();
    await chrome.storage.local.remove('end');
  };
  render();
  setInterval(render, 500);
}
if (typeof document !== 'undefined') setup();
else module.exports = remaining;
