const toggleButton = document.getElementById("toggle-btn");
const sidebar = document.getElementById("sidebar");

function toggleSidebar() {
  sidebar.classList.toggle("close");
  toggleButton.classList.toggle("rotate");

  Array.from(sidebar.getElementsByClassName("show")).forEach((div) => {
    div.classList.remove("show");
    div.previousElementSibling.classList.remove("rotate");
  });
}

function toggleSubMenu(button) {
  button.nextElementSibling.classList.toggle("show");
  button.classList.toggle("rotate");

  if (sidebar.classList.contains("close")) {
    sidebar.classList.toggle("close");
    toggleButton.classList.toggle("rotate");
  }
}

const canvas = document.getElementById('salesChart');

const salesChart = new Chart(canvas, {
    type: 'line',

    data: {
        labels: ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'],

        datasets: [
            {
                label: 'Monthly Sales',
                data: [120, 190, 150, 250, 210, 320],
                borderColor: '#2B7FFF',
                backgroundColor: 'rgba(43, 127, 255, 0.15)',
                borderWidth: 2,
                tension: 0.4,
                fill: true,
                pointRadius: 4,
                pointHoverRadius: 7
            }
        ]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,
        scales: {
            y: {
                beginAtZero: true
            }
        }
    }
});

const canvas2 = document.getElementById('ordersChart');

const ordersChart = new Chart(canvas2, {
    type: 'doughnut',

    data: {
        labels: ['Completed', 'Pending', 'Cancelled'],

        datasets: [
            {
                label: 'Orders',
                data: [650, 250, 100],

                backgroundColor: [
                    '#2B7FFF',
                    '#F59E0B',
                    '#EF4444'
                ],

                borderWidth: 0,
                borderRadius: 4,
                hoverOffset: 8,
                spacing: 4
            }
        ]
    },

    options: {
        responsive: true,
        maintainAspectRatio: false,
        cutout: '70%',

        plugins: {
            legend: {
                position: 'bottom'
            }
        }
    }
});
