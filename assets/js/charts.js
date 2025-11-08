// Dashboard charts and statistics
document.addEventListener('DOMContentLoaded', function() {
    const data = getMockData();
    
    // Update statistics
    document.getElementById('totalPeserta').textContent = data.peserta.length;
    document.getElementById('totalMateri').textContent = data.materi.length;
    document.getElementById('totalVideo').textContent = data.materi.filter(m => m.videoType).length;
    
    // Calculate average rating
    const feedbackData = JSON.parse(localStorage.getItem('feedbackData') || '[]');
    const avgRating = feedbackData.length > 0 
        ? (feedbackData.reduce((sum, f) => sum + f.rating, 0) / feedbackData.length).toFixed(1)
        : '4.5';
    document.getElementById('avgRating').textContent = avgRating;
    
    // Activity Chart (Line Chart)
    const activityCtx = document.getElementById('activityChart');
    if (activityCtx) {
        new Chart(activityCtx, {
            type: 'line',
            data: {
                labels: ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun'],
                datasets: [{
                    label: 'Peserta Aktif',
                    data: [45, 62, 78, 95, 112, 134],
                    borderColor: '#2a5298',
                    backgroundColor: 'rgba(42, 82, 152, 0.1)',
                    tension: 0.4,
                    fill: true
                }, {
                    label: 'Materi Diselesaikan',
                    data: [28, 45, 56, 73, 89, 108],
                    borderColor: '#38ef7d',
                    backgroundColor: 'rgba(56, 239, 125, 0.1)',
                    tension: 0.4,
                    fill: true
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: true,
                        position: 'top'
                    }
                },
                scales: {
                    y: {
                        beginAtZero: true,
                        ticks: {
                            stepSize: 20
                        }
                    }
                }
            }
        });
    }
    
    // Category Chart (Doughnut Chart)
    const categoryCtx = document.getElementById('categoryChart');
    if (categoryCtx) {
        new Chart(categoryCtx, {
            type: 'doughnut',
            data: {
                labels: ['Teknologi', 'Manajemen', 'Desain', 'Marketing'],
                datasets: [{
                    data: [35, 25, 20, 20],
                    backgroundColor: [
                        '#667eea',
                        '#38ef7d',
                        '#f5576c',
                        '#4facfe'
                    ],
                    borderWidth: 0
                }]
            },
            options: {
                responsive: true,
                maintainAspectRatio: true,
                plugins: {
                    legend: {
                        display: true,
                        position: 'bottom'
                    }
                }
            }
        });
    }
    
    // Top videos table
    const topVideosTable = document.getElementById('topVideosTable');
    if (topVideosTable) {
        const sortedMateri = [...data.materi].sort((a, b) => b.views - a.views).slice(0, 5);
        topVideosTable.innerHTML = sortedMateri.map(m => `
            <tr>
                <td>${m.title}</td>
                <td><span class="badge bg-primary">${m.category}</span></td>
                <td class="text-center"><strong>${m.views}</strong></td>
            </tr>
        `).join('');
    }
    
    // Activity feed
    const activityFeed = document.getElementById('activityFeed');
    if (activityFeed) {
        activityFeed.innerHTML = data.activities.map(activity => `
            <div class="activity-item">
                <div class="activity-icon bg-${activity.color} text-white">
                    <i class="fas fa-${activity.icon}"></i>
                </div>
                <div>
                    <strong>${activity.user}</strong> ${activity.action} <strong>${activity.subject}</strong>
                    <br>
                    <small class="text-muted">${activity.time}</small>
                </div>
            </div>
        `).join('');
    }
});