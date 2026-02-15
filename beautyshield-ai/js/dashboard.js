/**
 * BeautyShield AI - Dashboard JavaScript
 * Charts and dashboard interactions
 */

document.addEventListener('DOMContentLoaded', () => {
  initLineChart();
  initDoughnutChart();
});

function initLineChart() {
  const ctx = document.getElementById('lineChart');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'line',
    data: {
      labels: ['9월', '10월', '11월', '12월', '1월', '2월'],
      datasets: [
        {
          label: '검증 건수',
          data: [145, 192, 178, 215, 248, 269],
          borderColor: '#FF6B9D',
          backgroundColor: 'rgba(255, 107, 157, 0.1)',
          borderWidth: 2,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#FF6B9D',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6
        },
        {
          label: '통과 건수',
          data: [120, 165, 155, 190, 218, 235],
          borderColor: '#6B5CFF',
          backgroundColor: 'rgba(107, 92, 255, 0.05)',
          borderWidth: 2,
          fill: true,
          tension: 0.4,
          pointBackgroundColor: '#6B5CFF',
          pointBorderColor: '#fff',
          pointBorderWidth: 2,
          pointRadius: 4,
          pointHoverRadius: 6
        }
      ]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      plugins: {
        legend: {
          position: 'top',
          labels: {
            usePointStyle: true,
            padding: 20,
            font: { size: 12 }
          }
        }
      },
      scales: {
        y: {
          beginAtZero: true,
          grid: { color: '#F3F4F6' },
          ticks: { font: { size: 11 }, color: '#9CA3AF' }
        },
        x: {
          grid: { display: false },
          ticks: { font: { size: 11 }, color: '#9CA3AF' }
        }
      },
      interaction: {
        intersect: false,
        mode: 'index'
      }
    }
  });
}

function initDoughnutChart() {
  const ctx = document.getElementById('doughnutChart');
  if (!ctx) return;

  new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: ['과대광고', '의약품 효능 표방', '부적절 표현', '표기 누락', '기타'],
      datasets: [{
        data: [35, 25, 20, 12, 8],
        backgroundColor: [
          '#FF6B9D',
          '#6B5CFF',
          '#F59E0B',
          '#3B82F6',
          '#9CA3AF'
        ],
        borderWidth: 0,
        hoverOffset: 8
      }]
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '65%',
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            usePointStyle: true,
            padding: 15,
            font: { size: 11 }
          }
        }
      }
    }
  });
}
