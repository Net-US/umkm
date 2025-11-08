// Check authentication
const currentUser = checkAuth();

// Display user info
if (currentUser) {
    const userDisplays = document.querySelectorAll('#userDisplay');
    userDisplays.forEach(display => {
        display.textContent = currentUser.name;
    });
}

// Sidebar toggle
const sidebarCollapse = document.getElementById('sidebarCollapse');
if (sidebarCollapse) {
    sidebarCollapse.addEventListener('click', function() {
        document.getElementById('sidebar').classList.toggle('active');
        document.getElementById('content').classList.toggle('active');
    });
}

// Mock data for the application
const mockData = {
    peserta: [
        { id: 1, name: 'Ahmad Fauzi', email: 'ahmad@email.com', status: 'Aktif', progress: 75, joined: '2024-01-15' },
        { id: 2, name: 'Siti Aminah', email: 'siti@email.com', status: 'Aktif', progress: 90, joined: '2024-01-20' },
        { id: 3, name: 'Budi Santoso', email: 'budi@email.com', status: 'Selesai', progress: 100, joined: '2024-02-01' },
        { id: 4, name: 'Dewi Lestari', email: 'dewi@email.com', status: 'Aktif', progress: 60, joined: '2024-02-10' },
        { id: 5, name: 'Rizki Pratama', email: 'rizki@email.com', status: 'Pending', progress: 25, joined: '2024-03-01' },
        { id: 6, name: 'Nur Hidayah', email: 'nur@email.com', status: 'Aktif', progress: 85, joined: '2024-03-05' }
    ],
    materi: [
        { 
            id: 1, 
            title: 'Dasar-Dasar React JS', 
            category: 'Teknologi', 
            description: 'Pelajari fundamental React JS untuk pengembangan web modern',
            videoType: 'youtube',
            videoUrl: 'https://www.youtube.com/embed/RGKi6LSPDLU',
            views: 245
        },
        { 
            id: 2, 
            title: 'Manajemen Proyek Agile', 
            category: 'Manajemen', 
            description: 'Memahami metodologi Agile dalam manajemen proyek',
            videoType: 'youtube',
            videoUrl: 'https://www.youtube.com/embed/502ILHjX9EE',
            views: 189
        },
        { 
            id: 3, 
            title: 'UI/UX Design Principles', 
            category: 'Desain', 
            description: 'Prinsip-prinsip desain antarmuka yang efektif',
            videoType: 'youtube',
            videoUrl: 'https://www.youtube.com/embed/c9Wg6Cb_YlU',
            views: 312
        },
        { 
            id: 4, 
            title: 'Python untuk Data Science', 
            category: 'Teknologi', 
            description: 'Belajar Python untuk analisis dan visualisasi data',
            videoType: 'youtube',
            videoUrl: 'https://www.youtube.com/embed/_uQrJ0TkZlc',
            views: 278
        },
        { 
            id: 5, 
            title: 'Digital Marketing Strategy', 
            category: 'Marketing', 
            description: 'Strategi pemasaran digital untuk era modern',
            videoType: 'youtube',
            videoUrl: 'https://www.youtube.com/embed/nU-IIXBWlS4',
            views: 167
        },
        { 
            id: 6, 
            title: 'Leadership & Team Management', 
            category: 'Manajemen', 
            description: 'Membangun kepemimpinan dan mengelola tim yang efektif',
            videoType: 'youtube',
            videoUrl: 'https://www.youtube.com/embed/GFgYY8CJVQQ',
            views: 198
        }
    ],
    activities: [
        { user: 'Ahmad Fauzi', action: 'menyelesaikan', subject: 'Dasar-Dasar React JS', time: '2 jam lalu', icon: 'check-circle', color: 'success' },
        { user: 'Siti Aminah', action: 'memulai', subject: 'Python untuk Data Science', time: '4 jam lalu', icon: 'play-circle', color: 'primary' },
        { user: 'Budi Santoso', action: 'memberikan feedback', subject: 'UI/UX Design Principles', time: '5 jam lalu', icon: 'comment', color: 'info' },
        { user: 'Dewi Lestari', action: 'bergabung dalam', subject: 'Digital Marketing Strategy', time: '1 hari lalu', icon: 'user-plus', color: 'warning' }
    ]
};

// Save mock data to localStorage if not exists
if (!localStorage.getItem('mockData')) {
    localStorage.setItem('mockData', JSON.stringify(mockData));
}

// Get mock data from localStorage
function getMockData() {
    return JSON.parse(localStorage.getItem('mockData')) || mockData;
}

// Update mock data in localStorage
function updateMockData(data) {
    localStorage.setItem('mockData', JSON.stringify(data));
}