// Peserta page functionality
document.addEventListener('DOMContentLoaded', function() {
    const data = getMockData();
    let filteredPeserta = [...data.peserta];
    
    // Render peserta table
    function renderPeserta(pesertaList) {
        const table = document.getElementById('pesertaTable');
        if (!table) return;
        
        if (pesertaList.length === 0) {
            table.innerHTML = '<tr><td colspan="6" class="text-center py-4 text-muted">Tidak ada peserta ditemukan</td></tr>';
            return;
        }
        
        table.innerHTML = pesertaList.map(peserta => {
            const statusBadge = {
                'Aktif': 'bg-success',
                'Selesai': 'bg-primary',
                'Pending': 'bg-warning'
            }[peserta.status] || 'bg-secondary';
            
            return `
                <tr>
                    <td>${peserta.name}</td>
                    <td>${peserta.email}</td>
                    <td><span class="badge ${statusBadge}">${peserta.status}</span></td>
                    <td>
                        <div class="d-flex align-items-center">
                            <div class="progress flex-grow-1 me-2" style="height: 8px;">
                                <div class="progress-bar" role="progressbar" 
                                     style="width: ${peserta.progress}%" 
                                     aria-valuenow="${peserta.progress}" 
                                     aria-valuemin="0" 
                                     aria-valuemax="100">
                                </div>
                            </div>
                            <small class="text-muted">${peserta.progress}%</small>
                        </div>
                    </td>
                    <td>${new Date(peserta.joined).toLocaleDateString('id-ID')}</td>
                    <td>
                        <button class="btn btn-sm btn-outline-primary" onclick="viewPesertaDetail(${peserta.id})">
                            <i class="fas fa-eye"></i>
                        </button>
                    </td>
                </tr>
            `;
        }).join('');
    }
    
    // Initial render
    renderPeserta(filteredPeserta);
    
    // Search functionality
    const searchInput = document.getElementById('searchPeserta');
    if (searchInput) {
        searchInput.addEventListener('input', function(e) {
            const searchTerm = e.target.value.toLowerCase();
            const status = document.getElementById('filterStatus').value;
            
            filteredPeserta = data.peserta.filter(p => {
                const matchSearch = p.name.toLowerCase().includes(searchTerm) || 
                                   p.email.toLowerCase().includes(searchTerm);
                const matchStatus = status === 'all' || p.status === status;
                return matchSearch && matchStatus;
            });
            
            renderPeserta(filteredPeserta);
        });
    }
    
    // Filter by status
    const filterStatus = document.getElementById('filterStatus');
    if (filterStatus) {
        filterStatus.addEventListener('change', function(e) {
            const status = e.target.value;
            const searchTerm = document.getElementById('searchPeserta').value.toLowerCase();
            
            filteredPeserta = data.peserta.filter(p => {
                const matchSearch = p.name.toLowerCase().includes(searchTerm) || 
                                   p.email.toLowerCase().includes(searchTerm);
                const matchStatus = status === 'all' || p.status === status;
                return matchSearch && matchStatus;
            });
            
            renderPeserta(filteredPeserta);
        });
    }
});

// View peserta detail
function viewPesertaDetail(pesertaId) {
    const data = getMockData();
    const peserta = data.peserta.find(p => p.id === pesertaId);
    
    if (!peserta) return;
    
    const modal = new bootstrap.Modal(document.getElementById('pesertaModal'));
    const detailContainer = document.getElementById('pesertaDetail');
    
    detailContainer.innerHTML = `
        <div class="mb-3">
            <strong>Nama:</strong>
            <p class="mb-0">${peserta.name}</p>
        </div>
        <div class="mb-3">
            <strong>Email:</strong>
            <p class="mb-0">${peserta.email}</p>
        </div>
        <div class="mb-3">
            <strong>Status:</strong>
            <p class="mb-0">${peserta.status}</p>
        </div>
        <div class="mb-3">
            <strong>Progress:</strong>
            <div class="progress mt-2">
                <div class="progress-bar" role="progressbar" 
                     style="width: ${peserta.progress}%" 
                     aria-valuenow="${peserta.progress}" 
                     aria-valuemin="0" 
                     aria-valuemax="100">
                    ${peserta.progress}%
                </div>
            </div>
        </div>
        <div class="mb-3">
            <strong>Bergabung Sejak:</strong>
            <p class="mb-0">${new Date(peserta.joined).toLocaleDateString('id-ID')}</p>
        </div>
    `;
    
    modal.show();
}