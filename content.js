console.log("Excel Staff Input Helper: v2.2 - SVG Icons Ready");

let targetCell = null;
let currentTab = "";
let searchQuery = "";
let activeStaffData = {}; 

// Load staff data from storage or fallback to data.js
async function loadStaffData() {
    return new Promise((resolve) => {
        try {
            chrome.storage.local.get(['staffData'], (result) => {
                if (result && result.staffData && Object.keys(result.staffData).length > 0) {
                    activeStaffData = result.staffData;
                } else if (typeof staffData !== 'undefined') {
                    activeStaffData = staffData;
                } else {
                    activeStaffData = {};
                }
                
                const categories = Object.keys(activeStaffData);
                if (!currentTab || !categories.includes(currentTab)) {
                    currentTab = categories[0] || "";
                }
                resolve();
            });
        } catch (err) {
            console.error("Storage access error:", err);
            resolve();
        }
    });
}

async function createModal(x, y) {
    await loadStaffData();
    
    let oldModal = document.getElementById('staff-input-modal');
    if (oldModal) oldModal.remove();

    if (Object.keys(activeStaffData).length === 0) {
        showToast("Database kosong! Klik kanan ikon extension -> Options untuk mengisi data.");
        return;
    }

    const modal = document.createElement('div');
    modal.id = 'staff-input-modal';
    
    const modalWidth = 320;
    let finalX = x;
    let finalY = y;
    if (x + modalWidth > window.innerWidth) finalX = window.innerWidth - modalWidth - 20;
    if (y + 400 > window.innerHeight) finalY = window.innerHeight - 400;

    modal.style.left = `${finalX}px`;
    modal.style.top = `${finalY}px`;

    // Header
    const header = document.createElement('div');
    header.className = 'modal-header';
    const title = document.createElement('div');
    title.className = 'modal-title';
    title.innerText = "Pilih Staff";
    header.appendChild(title);

    const searchToggle = document.createElement('button');
    searchToggle.className = 'search-toggle-btn';
    // Menggunakan SVG agar ikon pencarian pasti tampil (tidak error encoding)
    searchToggle.innerHTML = `
        <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round">
            <circle cx="11" cy="11" r="8"></circle>
            <line x1="21" y1="21" x2="16.65" y2="16.65"></line>
        </svg>
    `;
    searchToggle.onclick = (e) => {
        e.stopPropagation();
        const searchBox = modal.querySelector('.search-container');
        const isActive = searchBox.classList.toggle('active');
        if (isActive) {
            searchBox.querySelector('input').focus();
        } else {
            searchQuery = "";
            searchBox.querySelector('input').value = "";
            renderStaffButtons(modal);
        }
    };
    header.appendChild(searchToggle);
    modal.appendChild(header);

    // Search Container
    const searchContainer = document.createElement('div');
    searchContainer.className = 'search-container';
    const searchInput = document.createElement('input');
    searchInput.className = 'search-input';
    searchInput.placeholder = 'Cari nama atau kode...';
    searchInput.oninput = (e) => {
        searchQuery = e.target.value.toLowerCase();
        renderStaffButtons(modal);
    };
    searchContainer.appendChild(searchInput);
    modal.appendChild(searchContainer);

    // Categories (Tabs)
    const tabContainer = document.createElement('div');
    tabContainer.className = 'tab-container';
    Object.keys(activeStaffData).forEach(role => {
        const tabBtn = document.createElement('button');
        tabBtn.innerText = role;
        tabBtn.className = `tab-btn ${role === currentTab ? 'active' : ''}`;
        tabBtn.onclick = (e) => {
            e.stopPropagation(); e.preventDefault();
            currentTab = role;
            updateTabs(tabContainer);
            renderStaffButtons(modal);
            tabBtn.scrollIntoView({ behavior: 'smooth', inline: 'center', block: 'nearest' });
        };
        tabContainer.appendChild(tabBtn);
    });
    modal.appendChild(tabContainer);

    // Staff Grid Container
    const staffContainer = document.createElement('div');
    staffContainer.id = 'staff-container';
    modal.appendChild(staffContainer);

    renderStaffButtons(modal);
    document.body.appendChild(modal);
}

function updateTabs(container) {
    const buttons = container.querySelectorAll('.tab-btn');
    buttons.forEach(btn => btn.classList.toggle('active', btn.innerText === currentTab));
}

function renderStaffButtons(modal) {
    const container = modal.querySelector('#staff-container');
    if (!container) return;
    container.innerHTML = '';

    const currentList = activeStaffData[currentTab] || [];

    const filteredStaff = currentList.filter(staff => {
        const nameMatch = staff.name && staff.name.toLowerCase().includes(searchQuery);
        const codeMatch = staff.code && staff.code.toLowerCase().includes(searchQuery);
        return nameMatch || codeMatch;
    });

    if (filteredStaff.length === 0) {
        container.innerHTML = `<div style="grid-column: 1/3; font-size: 12px; color: #999; text-align: center; padding: 40px 0;">
            ${searchQuery ? "Tidak ada hasil" : "Kategori ini kosong"}
        </div>`;
        return;
    }

    filteredStaff.forEach(staff => {
        const btn = document.createElement('button');
        btn.className = 'staff-item-btn';
        btn.innerHTML = `<span>${staff.name || 'No Name'}</span><span class="staff-code">${staff.code || ''}</span>`;

        btn.onmousedown = async (e) => {
            e.preventDefault(); 
            e.stopPropagation();
            try {
                if (staff.code) {
                    await navigator.clipboard.writeText(staff.code);
                    modal.remove();
                    if (targetCell) { targetCell.focus(); targetCell.click(); }
                    showToast(`COPIED: ${staff.code}`);
                }
            } catch (err) { console.error("Copy failed", err); }
        };
        container.appendChild(btn);
    });
}

function showToast(message) {
    let oldToast = document.getElementById('staff-toast');
    if (oldToast) oldToast.remove();
    const toast = document.createElement('div');
    toast.id = 'staff-toast';
    toast.innerText = message;
    document.body.appendChild(toast);
    setTimeout(() => {
        toast.style.opacity = '0';
        toast.style.transform = 'translateX(-50%) translateY(10px)';
        toast.style.transition = 'all 0.5s ease';
        setTimeout(() => toast.remove(), 500);
    }, 2500);
}

function handleInteraction(e) {
    if (document.getElementById('staff-input-modal')?.contains(e.target)) return;
    const cell = e.target.closest('[role="gridcell"], .ewr-sheetgrid-cell, td[id*="Cell"], .grid-cell');
    const isSpreadsheetArea = e.target.closest('#grid-container, #MainView, .excel-viewport, canvas, .ewa-sheetgrid');
    if (e.shiftKey && (cell || isSpreadsheetArea)) {
        targetCell = cell || e.target;
        setTimeout(() => createModal(e.pageX, e.pageY), 50);
    } else {
        const modal = document.getElementById('staff-input-modal');
        if (modal && !modal.contains(e.target)) modal.remove();
    }
}

document.addEventListener('mousedown', handleInteraction, true);
document.addEventListener('keydown', (e) => {
    if (e.ctrlKey && e.code === 'Space') { e.preventDefault(); createModal(window.innerWidth / 2 - 160, window.innerHeight / 2 - 100); }
    if (e.key === 'Escape') document.getElementById('staff-input-modal')?.remove();
});
