/**
 * BeautyShield AI - Verification Page JavaScript
 * Tab switching, character counting, verification process
 */

// Tab switching
function switchTab(tabName) {
  // Update tab buttons
  document.querySelectorAll('.input-tab').forEach(tab => {
    tab.classList.remove('active');
  });
  document.querySelector(`[data-tab="${tabName}"]`).classList.add('active');

  // Show/hide content
  document.getElementById('textInput').classList.add('hidden');
  document.getElementById('urlInput').classList.add('hidden');
  document.getElementById('fileInput').classList.add('hidden');
  document.getElementById(tabName + 'Input').classList.remove('hidden');
}

// Character counter
const textarea = document.getElementById('adTextarea');
const charCount = document.getElementById('charCount');

if (textarea && charCount) {
  function updateCharCount() {
    const count = textarea.value.length;
    charCount.textContent = `${count.toLocaleString()} / 5,000자`;
    if (count > 5000) {
      charCount.style.color = 'var(--danger)';
    } else {
      charCount.style.color = 'var(--gray-400)';
    }
  }
  textarea.addEventListener('input', updateCharCount);
  updateCharCount();
}

// Start verification
function startVerification() {
  const inputStep = document.getElementById('inputStep');
  const loadingStep = document.getElementById('loadingStep');

  if (!inputStep || !loadingStep) return;

  // Update steps
  const step1 = document.getElementById('step1');
  const step2 = document.getElementById('step2');
  const step3 = document.getElementById('step3');
  const line1 = document.getElementById('line1');
  const line2 = document.getElementById('line2');

  step1.classList.remove('active');
  step1.classList.add('completed');
  step2.classList.remove('active');
  step2.classList.add('completed');
  step3.classList.add('active');
  line1.classList.add('completed');
  line2.classList.add('completed');

  // Hide input, show loading
  inputStep.classList.add('hidden');
  loadingStep.classList.remove('hidden');

  // Simulate loading steps
  const loadingSteps = document.getElementById('loadingSteps');
  if (loadingSteps) {
    const items = loadingSteps.querySelectorAll('.activity-item');

    setTimeout(() => {
      if (items[1]) {
        items[1].querySelector('.activity-icon').innerHTML = '&#x2705;';
        items[1].querySelector('.activity-icon').className = 'activity-icon success';
        items[1].querySelector('.activity-icon').style.width = '28px';
        items[1].querySelector('.activity-icon').style.height = '28px';
        items[1].querySelector('.activity-icon').style.fontSize = '0.8rem';
        items[1].querySelector('.activity-title').textContent = '법규 데이터베이스 조회 완료';
      }
      if (items[2]) {
        items[2].querySelector('.activity-icon').innerHTML = '&#x1F504;';
        items[2].querySelector('.activity-icon').className = 'activity-icon info';
        items[2].querySelector('.activity-icon').style.width = '28px';
        items[2].querySelector('.activity-icon').style.height = '28px';
        items[2].querySelector('.activity-icon').style.fontSize = '0.8rem';
        items[2].querySelector('.activity-title').textContent = '위반 사항 분석 중...';
        items[2].querySelector('.activity-title').style.color = '';
      }
    }, 1200);

    setTimeout(() => {
      if (items[2]) {
        items[2].querySelector('.activity-icon').innerHTML = '&#x2705;';
        items[2].querySelector('.activity-icon').className = 'activity-icon success';
        items[2].querySelector('.activity-icon').style.width = '28px';
        items[2].querySelector('.activity-icon').style.height = '28px';
        items[2].querySelector('.activity-icon').style.fontSize = '0.8rem';
        items[2].querySelector('.activity-title').textContent = '위반 사항 분석 완료';
      }
      if (items[3]) {
        items[3].querySelector('.activity-icon').innerHTML = '&#x1F504;';
        items[3].querySelector('.activity-icon').className = 'activity-icon info';
        items[3].querySelector('.activity-icon').style.width = '28px';
        items[3].querySelector('.activity-icon').style.height = '28px';
        items[3].querySelector('.activity-icon').style.fontSize = '0.8rem';
        items[3].querySelector('.activity-title').textContent = '수정안 생성 중...';
        items[3].querySelector('.activity-title').style.color = '';
      }
    }, 2200);

    // Redirect to results after animation
    setTimeout(() => {
      window.location.href = 'results.html';
    }, 3500);
  }
}
