const profilePath = 'data/profile.json';
const storageKey = 'profileEditorData';

const fallbackProfile = {
  name: '홍길동',
  role: '모바일 웹 개발자',
  location: '서울, 대한민국',
  about: '안녕하세요! 저는 사용자에게 친근한 모바일 웹 페이지를 만드는 것을 좋아하는 개발자입니다. 이 페이지는 JSON 데이터로 소개 정보를 관리하도록 설계되었습니다.',
  skills: ['HTML', 'CSS', 'JavaScript', 'Responsive Design', '웹 접근성'],
  contact: {
    email: 'hello@example.com',
    website: 'https://example.com'
  }
};

const elements = {
  name: document.getElementById('name'),
  role: document.getElementById('role'),
  about: document.getElementById('about'),
  skills: document.getElementById('skills'),
  location: document.getElementById('location'),
  email: document.getElementById('email'),
  website: document.getElementById('website'),
  jsonEditor: document.getElementById('jsonEditor'),
  applyBtn: document.getElementById('applyBtn'),
  resetBtn: document.getElementById('resetBtn'),
  notice: document.getElementById('notice'),
};

async function loadProfile() {
  try {
    const response = await fetch(profilePath);
    if (!response.ok) throw new Error(`Profile JSON을 불러올 수 없습니다. (${response.status} ${response.statusText})`);
    const defaultData = await response.json();
    const savedData = loadSavedProfile();
    const profile = savedData || defaultData;
    renderProfile(profile);
    fillEditor(profile);
    if (elements.notice) elements.notice.textContent = '';
  } catch (error) {
    const savedData = loadSavedProfile();
    const profile = savedData || fallbackProfile;
    renderProfile(profile);
    fillEditor(profile);
    if (elements.notice) elements.notice.textContent = '데이터를 불러오지 못했습니다. 기본값을 사용합니다.';
    console.error('Profile load failed:', error);
  }
}

function loadSavedProfile() {
  const raw = localStorage.getItem(storageKey);
  if (!raw) return null;
  try {
    return JSON.parse(raw);
  } catch {
    return null;
  }
}

function renderProfile(profile) {
  elements.name.textContent = profile.name || '이름 없음';
  elements.role.textContent = profile.role || '직업 / 역할 없음';
  elements.about.textContent = profile.about || '소개글이 없습니다.';
  elements.location.textContent = profile.location || '-';
  elements.email.textContent = profile.contact?.email || '-';
  elements.email.href = profile.contact?.email ? `mailto:${profile.contact.email}` : '#';
  elements.website.textContent = profile.contact?.website || '-';
  elements.website.href = profile.contact?.website || '#';
  renderSkills(profile.skills || []);
}

function renderSkills(skills) {
  elements.skills.innerHTML = '';
  if (skills.length === 0) {
    const empty = document.createElement('li');
    empty.textContent = '기술 및 관심사가 아직 없습니다.';
    elements.skills.appendChild(empty);
    return;
  }
  skills.forEach((skill) => {
    const item = document.createElement('li');
    item.textContent = skill;
    elements.skills.appendChild(item);
  });
}

function fillEditor(profile) {
  elements.jsonEditor.value = JSON.stringify(profile, null, 2);
}

function applyEditor() {
  try {
    const updated = JSON.parse(elements.jsonEditor.value);
    renderProfile(updated);
    localStorage.setItem(storageKey, JSON.stringify(updated));
    alert('새로운 소개 내용이 적용되었습니다. 새로고침 후에도 유지됩니다.');
  } catch (error) {
    alert('JSON 형식을 확인해주세요. ' + error.message);
  }
}

function resetProfile() {
  localStorage.removeItem(storageKey);
  loadProfile();
}

elements.applyBtn.addEventListener('click', applyEditor);
elements.resetBtn.addEventListener('click', resetProfile);

loadProfile();
