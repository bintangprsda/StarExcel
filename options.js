const defaultData = {
    "Analis Phlebo": [
        { "name": "Irfan", "code": "IW" },
        { "name": "Jati", "code": "JL" }
    ],
    "Analis PK": [
        { "name": "Nurul", "code": "NA" },
        { "name": "Hana", "code": "HM" }
    ]
};

const container = document.getElementById('categories-container');
const addCatBtn = document.getElementById('add-category');
const saveBtn = document.getElementById('save');
const status = document.getElementById('status');

// Load Data
chrome.storage.local.get(['staffData'], (result) => {
    const data = result.staffData || defaultData;
    renderAll(data);
});

function renderAll(data) {
    container.innerHTML = '';
    Object.entries(data).forEach(([catName, staffList]) => {
        addCategoryUI(catName, staffList);
    });
}

function addCategoryUI(name = "Kategori Baru", staff = []) {
    const block = document.createElement('div');
    block.className = 'category-block';
    
    block.innerHTML = `
        <div class="category-header">
            <input type="text" class="category-name-input" value="${name}" placeholder="Nama Kategori">
            <button class="btn btn-delete delete-cat" title="Hapus Kategori">🗑️</button>
        </div>
        <div class="staff-list"></div>
        <button class="btn btn-add-staff" style="background:none; color:var(--primary); padding:5px 0; margin-top:10px; font-size:12px;">+ Tambah Staff</button>
    `;

    const staffListDiv = block.querySelector('.staff-list');
    const addStaffBtn = block.querySelector('.btn-add-staff');
    const deleteCatBtn = block.querySelector('.delete-cat');

    // Render initial staff
    staff.forEach(s => addStaffRowUI(staffListDiv, s.name, s.code));

    addStaffBtn.onclick = () => addStaffRowUI(staffListDiv);
    deleteCatBtn.onclick = () => {
        if(confirm(`Hapus seluruh kategori "${block.querySelector('.category-name-input').value}"?`)) {
            block.remove();
        }
    };

    container.appendChild(block);
}

function addStaffRowUI(parent, name = "", code = "") {
    const row = document.createElement('div');
    row.className = 'staff-grid';
    row.innerHTML = `
        <input type="text" class="staff-name" value="${name}" placeholder="Nama Staff">
        <input type="text" class="staff-code" value="${code}" placeholder="Kode">
        <button class="btn btn-delete delete-staff" title="Hapus">×</button>
    `;
    row.querySelector('.delete-staff').onclick = () => row.remove();
    parent.appendChild(row);
}

// Global Event Listeners
addCatBtn.onclick = () => addCategoryUI();

saveBtn.onclick = () => {
    const result = {};
    const blocks = document.querySelectorAll('.category-block');
    
    blocks.forEach(block => {
        const catName = block.querySelector('.category-name-input').value.trim();
        if (!catName) return;
        
        const staff = [];
        block.querySelectorAll('.staff-grid').forEach(row => {
            const name = row.querySelector('.staff-name').value.trim();
            const code = row.querySelector('.staff-code').value.trim();
            if (name || code) {
                staff.push({ name, code });
            }
        });
        
        result[catName] = staff;
    });

    chrome.storage.local.set({ staffData: result }, () => {
        status.textContent = "Data Berhasil Disimpan!";
        setTimeout(() => status.textContent = "", 3000);
    });
};
