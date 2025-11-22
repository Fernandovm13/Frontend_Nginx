const testBtn = document.getElementById('testBtn');
const resultsArea = document.getElementById('resultsArea');
const modeSelect = document.getElementById('mode');

function addResult(text){
  const d = document.createElement('div');
  d.className = 'result-item';
  d.textContent = text;
  resultsArea.prepend(d);
}

async function fetchText(url){
  try {
    const r = await fetch(url, { cache: 'no-store' });
    const text = await r.text();
    return { ok: r.ok, status: r.status, text };
  } catch (err) {
    return { ok: false, error: err.message };
  }
}

async function runTests(){
  resultsArea.innerHTML = '<div class="result-item">Iniciando pruebas...</div>';
  const mode = modeSelect.value;

  if (mode === 'direct') {
    addResult('Modo DIRECTO: verificando BACKENDS directamente (CORS requerido en backends).');
    for (const b of BACKENDS){
      addResult(`-> Probando ${b}`);
      const r = await fetchText(b);
      if (r.ok) addResult(`OK ${b} status=${r.status} | resp: ${r.text.slice(0,200)}`);
      else addResult(`ERROR ${b} ${r.error || ('status:' + r.status)}`);
    }
  } else {
    addResult('Modo PROXY: verificando /api/proxy/0 y /api/proxy/1 en este dominio (recomendado).');
    for (let i=0;i<BACKENDS.length;i++){
      const url = `/api/proxy/${i}/`;
      addResult(`-> Probando proxy ${url} -> backend[${i}]`);
      const r = await fetchText(url);
      if (r.ok) addResult(`OK proxy ${url} status=${r.status} | resp: ${r.text.slice(0,200)}`);
      else addResult(`ERROR proxy ${url} ${r.error || ('status:' + r.status)}`);
    }
  }
}

testBtn.addEventListener('click', runTests);
