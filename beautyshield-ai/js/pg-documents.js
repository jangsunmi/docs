/**
 * BeautyShield AI - PG Documents Page JavaScript
 * PG provider selection, document generation
 */

// Select PG provider
function selectProvider(element) {
  document.querySelectorAll('.pg-provider-card').forEach(card => {
    card.classList.remove('selected');
  });
  element.classList.add('selected');
}

// Select verification item
document.querySelectorAll('.verification-select-item').forEach(item => {
  item.addEventListener('click', function () {
    document.querySelectorAll('.verification-select-item').forEach(i => {
      i.classList.remove('selected');
    });
    this.classList.add('selected');
  });
});

// Generate documents
function generateDocuments() {
  const generateBtn = document.getElementById('generateBtn');
  const loadingDiv = document.getElementById('generateLoading');
  const completeDiv = document.getElementById('generateComplete');

  if (!generateBtn || !loadingDiv || !completeDiv) return;

  // Hide button area, show loading
  generateBtn.closest('.pg-actions').classList.add('hidden');
  loadingDiv.classList.remove('hidden');

  // Simulate generation
  setTimeout(() => {
    loadingDiv.classList.add('hidden');
    completeDiv.classList.remove('hidden');
    completeDiv.scrollIntoView({ behavior: 'smooth', block: 'center' });
  }, 3500);
}
