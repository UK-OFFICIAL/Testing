const findBtn = document.getElementById('findBtn');
const usernameInput = document.getElementById('username');
const results = document.getElementById('results');
const handle = document.getElementById('handle');
const phoneVal = document.getElementById('phoneVal');
const emailVal = document.getElementById('emailVal');
const secretAdd = document.getElementById('secretAdd');
const channelLink = document.getElementById('channelLink');

let dataStore = {};

async function loadData(){
  try{
    const res = await fetch('data.json', {cache: "no-store"});
    if(!res.ok) throw new Error('data.json not found');
    dataStore = await res.json();
  } catch(e){
    console.warn('Could not load data.json:', e.message);
    dataStore = {};
  }
}

function showResult(user, record){
  results.style.display = 'block';
  handle.textContent = '@' + user + ' - User Details';
  phoneVal.textContent = record.phone || '-';
  emailVal.textContent = record.email || '-';
}

findBtn.addEventListener('click', async () => {
  const user = usernameInput.value.trim().toLowerCase();
  if(!user) { alert('Please enter a username'); usernameInput.focus(); return; }

  if(Object.keys(dataStore).length === 0) await loadData();

  if(dataStore[user]){
    showResult(user, dataStore[user]);
  } else {
    alert('No record found for this username!');
    results.style.display = 'none';
  }
});

usernameInput.addEventListener('keydown', (e)=>{ if(e.key === 'Enter') findBtn.click(); });

secretAdd.addEventListener('click', ()=>{
  channelLink.style.display = 'block';
  channelLink.style.color = '#9ff3eb';
  channelLink.style.fontWeight = '700';
  secretAdd.style.opacity = '0.9';
  setTimeout(()=>secretAdd.style.opacity = '0.02', 800);
});

loadData();
