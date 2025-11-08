// Profil page functionality
document.addEventListener('DOMContentLoaded', function() {
    const currentUser = JSON.parse(localStorage.getItem('currentUser'));
    
    if (!currentUser) {
        window.location.href = 'login.html';
        return;
    }
    
    // Display profile information
    document.getElementById('profileName').textContent = currentUser.name;
    document.getElementById('profileEmail').textContent = currentUser.email;
    document.getElementById('profileRole').textContent = currentUser.role;
    
    document.getElementById('infoName').textContent = currentUser.name;
    document.getElementById('infoEmail').textContent = currentUser.email;
    document.getElementById('infoRole').textContent = currentUser.role;
    document.getElementById('infoJoined').textContent = new Date(currentUser.joinedDate).toLocaleDateString('id-ID');
    
    // Mock statistics
    document.getElementById('completedCourses').textContent = '12';
    document.getElementById('learningHours').textContent = '48';
    
    const feedbackData = JSON.parse(localStorage.getItem('feedbackData') || '[]');
    const userFeedback = feedbackData.filter(f => f.user === currentUser.name);
    document.getElementById('feedbackGiven').textContent = userFeedback.length;
    
    // Mock activity data
    const activities = [
        { materi: 'Dasar-Dasar React JS', kategori: 'Teknologi', status: 'Selesai', tanggal: '2024-03-15' },
        { materi: 'Manajemen Proyek Agile', kategori: 'Manajemen', status: 'Aktif', tanggal: '2024-03-10' },
        { materi: 'UI/UX Design Principles', kategori: 'Desain', status: 'Aktif', tanggal: '2024-03-05' },
        { materi: 'Python untuk Data Science', kategori: 'Teknologi', status: 'Pending', tanggal: '2024-03-01' }
    ];
    
    const activityTable = document.getElementById('activityTable');
    if (activityTable) {
        activityTable.innerHTML = activities.map(activity => {
            const statusBadge = {
                'Selesai': 'bg-success',
                'Aktif': 'bg-primary',
                'Pending': 'bg-warning'
            }[activity.status] || 'bg-secondary';
            
            return `
                <tr>
                    <td>${activity.materi}</td>
                    <td><span class="badge bg-primary">${activity.kategori}</span></td>
                    <td><span class="badge ${statusBadge}">${activity.status}</span></td>
                    <td>${new Date(activity.tanggal).toLocaleDateString('id-ID')}</td>
                </tr>
            `;
        }).join('');
    }
    
    // Edit profile form
    const editProfileForm = document.getElementById('editProfileForm');
    if (editProfileForm) {
        document.getElementById('editName').value = currentUser.name;
        document.getElementById('editEmail').value = currentUser.email;
        
        editProfileForm.addEventListener('submit', function(e) {
            e.preventDefault();
            
            const newName = document.getElementById('editName').value;
            const newEmail = document.getElementById('editEmail').value;
            
            // Update user data
            currentUser.name = newName;
            currentUser.email = newEmail;
            localStorage.setItem('currentUser', JSON.stringify(currentUser));
            
            // Update display
            document.getElementById('profileName').textContent = newName;
            document.getElementById('profileEmail').textContent = newEmail;
            document.getElementById('infoName').textContent = newName;
            document.getElementById('infoEmail').textContent = newEmail;
            
            // Show success message
            const successDiv = document.getElementById('editSuccess');
            successDiv.classList.remove('d-none');
            
            setTimeout(() => {
                successDiv.classList.add('d-none');
                bootstrap.Modal.getInstance(document.getElementById('editProfileModal')).hide();
            }, 2000);
        });
    }
});