// Feedback page functionality
document.addEventListener('DOMContentLoaded', function() {
    // Initialize feedback data
    if (!localStorage.getItem('feedbackData')) {
        const initialFeedback = [
            { id: 1, rating: 5, kategori: 'Teknologi', komentar: 'Materi sangat lengkap dan mudah dipahami!', date: new Date().toISOString(), user: 'Ahmad Fauzi' },
            { id: 2, rating: 4, kategori: 'Manajemen', komentar: 'Penjelasan cukup jelas, namun perlu lebih banyak contoh kasus.', date: new Date().toISOString(), user: 'Siti Aminah' },
            { id: 3, rating: 5, kategori: 'Desain', komentar: 'Video tutorial sangat membantu dalam memahami prinsip desain!', date: new Date().toISOString(), user: 'Budi Santoso' }
        ];
        localStorage.setItem('feedbackData', JSON.stringify(initialFeedback));
    }
    
    // Star rating functionality
    const stars = document.querySelectorAll('.star-rating i');
    const ratingValue = document.getElementById('ratingValue');
    
    stars.forEach((star, index) => {
        star.addEventListener('click', function() {
            const rating = index + 1;
            ratingValue.value = rating;
            
            stars.forEach((s, i) => {
                if (i < rating) {
                    s.classList.add('active');
                } else {
                    s.classList.remove('active');
                }
            });
        });
        
        star.addEventListener('mouseenter', function() {
            stars.forEach((s, i) => {
                if (i <= index) {
                    s.style.color = '#ffc107';
                }
            });
        });
        
        star.addEventListener('mouseleave', function() {
            stars.forEach((s, i) => {
                if (!s.classList.contains('active')) {
                    s.style.color = '#ddd';
                }
            });
        });
    });
    
    // Feedback form submission
    const feedbackForm = document.getElementById('feedbackForm');
    if (feedbackForm) {
        feedbackForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const rating = parseInt(document.getElementById('ratingValue').value);
            const kategori = document.getElementById('kategoriMateri').value;
            const komentar = document.getElementById('komentar').value;
            const successDiv = document.getElementById('feedbackSuccess');
            
            if (rating === 0) {
                alert('Silakan berikan rating terlebih dahulu!');
                return;
            }
            
            // Get current user
            const currentUser = JSON.parse(localStorage.getItem('currentUser'));
            
            // Save feedback
            const feedbackData = JSON.parse(localStorage.getItem('feedbackData') || '[]');
            const newFeedback = {
                id: feedbackData.length + 1,
                rating,
                kategori,
                komentar,
                date: new Date().toISOString(),
                user: currentUser.name
            };
            
            feedbackData.push(newFeedback);
            localStorage.setItem('feedbackData', JSON.stringify(feedbackData));
            
            // Show success message
            successDiv.classList.remove('d-none');
            
            // Reset form
            feedbackForm.reset();
            document.getElementById('ratingValue').value = '0';
            stars.forEach(s => s.classList.remove('active'));
            
            // Refresh displays
            renderFeedbackList();
            updateFeedbackStats();
            updateRatingChart();
            
            // Hide success message after 3 seconds
            setTimeout(() => {
                successDiv.classList.add('d-none');
            }, 3000);
        });
    }
    
    // Render feedback list
    function renderFeedbackList() {
        const feedbackData = JSON.parse(localStorage.getItem('feedbackData') || '[]');
        const feedbackList = document.getElementById('feedbackList');
        
        if (!feedbackList) return;
        
        if (feedbackData.length === 0) {
            feedbackList.innerHTML = '<p class="text-muted text-center py-4">Belum ada feedback</p>';
            return;
        }
        
        feedbackList.innerHTML = feedbackData.reverse().map(feedback => `
            <div class="feedback-card">
                <div class="d-flex justify-content-between mb-2">
                    <strong>${feedback.user}</strong>
                    <span class="badge bg-primary">${feedback.kategori}</span>
                </div>
                <div class="mb-2">
                    ${Array(5).fill(0).map((_, i) => 
                        `<i class="fas fa-star ${i < feedback.rating ? 'text-warning' : 'text-muted'}"></i>`
                    ).join('')}
                </div>
                <p class="mb-2">${feedback.komentar}</p>
                <small class="text-muted">${new Date(feedback.date).toLocaleDateString('id-ID')}</small>
            </div>
        `).join('');
    }
    
    // Update feedback statistics
    function updateFeedbackStats() {
        const feedbackData = JSON.parse(localStorage.getItem('feedbackData') || '[]');
        
        document.getElementById('totalFeedback').textContent = feedbackData.length;
        
        if (feedbackData.length > 0) {
            const avgRating = (feedbackData.reduce((sum, f) => sum + f.rating, 0) / feedbackData.length).toFixed(1);
            document.getElementById('averageRating').textContent = avgRating;
            
            const satisfactionRate = ((feedbackData.filter(f => f.rating >= 4).length / feedbackData.length) * 100).toFixed(0);
            document.getElementById('satisfactionRate').textContent = satisfactionRate + '%';
        } else {
            document.getElementById('averageRating').textContent = '0';
            document.getElementById('satisfactionRate').textContent = '0%';
        }
    }
    
    // Update rating chart
    function updateRatingChart() {
        const feedbackData = JSON.parse(localStorage.getItem('feedbackData') || '[]');
        const ratingCounts = [0, 0, 0, 0, 0];
        
        feedbackData.forEach(f => {
            ratingCounts[f.rating - 1]++;
        });
        
        const ctx = document.getElementById('ratingChart');
        if (ctx) {
            if (window.ratingChartInstance) {
                window.ratingChartInstance.destroy();
            }
            
            window.ratingChartInstance = new Chart(ctx, {
                type: 'bar',
                data: {
                    labels: ['1 Bintang', '2 Bintang', '3 Bintang', '4 Bintang', '5 Bintang'],
                    datasets: [{
                        label: 'Jumlah Rating',
                        data: ratingCounts,
                        backgroundColor: [
                            '#f5576c',
                            '#f093fb',
                            '#4facfe',
                            '#38ef7d',
                            '#667eea'
                        ],
                        borderWidth: 0
                    }]
                },
                options: {
                    responsive: true,
                    maintainAspectRatio: true,
                    plugins: {
                        legend: {
                            display: false
                        }
                    },
                    scales: {
                        y: {
                            beginAtZero: true,
                            ticks: {
                                stepSize: 1
                            }
                        }
                    }
                }
            });
        }
    }
    
    // Initial render
    renderFeedbackList();
    updateFeedbackStats();
    updateRatingChart();
});