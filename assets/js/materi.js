// Materi page functionality
document.addEventListener('DOMContentLoaded', function() {
    const data = getMockData();
    let filteredMateri = [...data.materi];
    
    // Render materi cards
    function renderMateri(materiList) {
        const container = document.getElementById('materiContainer');
        if (!container) return;
        
        if (materiList.length === 0) {
            container.innerHTML = '<div class="col-12 text-center py-5"><p class="text-muted">Tidak ada materi ditemukan</p></div>';
            return;
        }
        
        container.innerHTML = materiList.map(materi => `
            <div class="col-md-6 col-lg-4">
                <div class="card materi-card h-100">
                    <div class="card-body">
                        <div class="d-flex justify-content-between align-items-start mb-3">
                            <span class="badge badge-kategori bg-primary">${materi.category}</span>
                            <span class="text-muted small">
                                <i class="fas fa-eye me-1"></i>${materi.views}
                            </span>
                        </div>
                        <h5 class="card-title">${materi.title}</h5>
                        <p class="card-text text-muted">${materi.description}</p>
                        <button class="btn btn-primary btn-sm w-100" onclick="viewVideo(${materi.id})">
                            <i class="fas fa-play me-2"></i>Tonton Video
                        </button>
                    </div>
                </div>
            </div>
        `).join('');
    }
    
    // Initial render
    renderMateri(filteredMateri);
    
    // Search functionality
    const searchInput = document.getElementById('searchMateri');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const kategori = document.getElementById('filterKategori').value;
            
            filteredMateri = data.materi.filter(m => {
                const matchSearch = m.title.toLowerCase().includes(searchTerm) || 
                                   m.description.toLowerCase().includes(searchTerm);
                const matchKategori = kategori === 'all' || m.category === kategori;
                return matchSearch && matchKategori;
            });
            
            renderMateri(filteredMateri);
        });
    }
    
    // Filter by category
    const filterKategori = document.getElementById('filterKategori');
    if (filterKategori) {
        filterKategori.addEventListener('change', function(e) {
            const kategori = e.target.value;
            const searchTerm = document.getElementById('searchMateri').value.toLowerCase();
            
            filteredMateri = data.materi.filter(m => {
                const matchSearch = m.title.toLowerCase().includes(searchTerm) || 
                                   m.description.toLowerCase().includes(searchTerm);
                const matchKategori = kategori === 'all' || m.category === kategori;
                return matchSearch && matchKategori;
            });
            
            renderMateri(filteredMateri);
        });
    }
});

// View video function
function viewVideo(materiId) {
    const data = getMockData();
    const materi = data.materi.find(m => m.id === materiId);
    
    if (!materi) return;
    
    // Update views
    materi.views += 1;
    updateMockData(data);
    
    // Show modal with video
    const modal = new bootstrap.Modal(document.getElementById('videoModal'));
    document.getElementById('videoModalLabel').textContent = materi.title;
    document.getElementById('videoDescription').textContent = materi.description;
    
    const playerContainer = document.getElementById('videoPlayerContainer');
    if (materi.videoType === 'youtube') {
        playerContainer.innerHTML = `
            <div class="ratio ratio-16x9">
                <iframe src="${materi.videoUrl}" 
                        title="${materi.title}" 
                        allowfullscreen>
                </iframe>
            </div>
        `;
    }
    
    modal.show();
}