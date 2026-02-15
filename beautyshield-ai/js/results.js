/**
 * BeautyShield AI - Results Page JavaScript
 * Gauge animation and result interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  animateGauge();
});

function animateGauge() {
  const needle = document.getElementById('gaugeNeedle');
  if (!needle) return;

  // Score: 72/100 -> map to rotation
  // -90deg = 0 score, 0deg = 50 score, 90deg = 100 score
  // 72 score = (72/100 * 180) - 90 = 39.6deg
  const score = 72;
  const rotation = (score / 100 * 180) - 90;

  setTimeout(() => {
    needle.style.transform = `translateX(-50%) rotate(${rotation}deg)`;
  }, 500);
}

// Copy corrected text
function copyCorrectedText() {
  const text = document.querySelector('.violation-suggested')?.textContent || '';
  navigator.clipboard.writeText(text).then(() => {
    alert('수정문이 클립보드에 복사되었습니다.');
  });
}
