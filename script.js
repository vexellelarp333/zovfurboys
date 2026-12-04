document.addEventListener('DOMContentLoaded', () => {

    const roleSelect = document.getElementById('role');
    const monthsSelect = document.getElementById('months');
    const droneBonusCheckbox = document.getElementById('droneBonus');
    const totalPayElement = document.getElementById('totalPay');
    const bonusInfoElement = document.getElementById('bonusInfo');

    function formatCurrency(amount) {
        return amount.toLocaleString('ru-RU') + ' ₽';
    }

    function calculatePay() {
        const baseMonthly = parseInt(roleSelect.value, 10);
        const months = parseInt(monthsSelect.value, 10);
        const skillBonus = droneBonusCheckbox.checked ? 35000 : 0;

        let signOnBonus = 400000;
        if (months === 12) signOnBonus = 800000;
        if (months === 24) signOnBonus = 1200000;

        const total = ((baseMonthly + skillBonus) * months) + signOnBonus;

        totalPayElement.textContent = formatCurrency(total);
        bonusInfoElement.textContent = `*Включая единовременные подъемные ${formatCurrency(signOnBonus)}`;
    }

    roleSelect.addEventListener('change', calculatePay);
    monthsSelect.addEventListener('change', calculatePay);
    droneBonusCheckbox.addEventListener('change', calculatePay);
    calculatePay();

    function openModal(modalElement) {
        modalElement.classList.add('active');
        document.body.style.overflow = 'hidden';
    }

    function closeAllModals() {
        document.querySelectorAll('.modal').forEach(m => m.classList.remove('active'));
        document.body.style.overflow = '';
    }

    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') closeAllModals();
    });

    document.querySelectorAll('.modal').forEach(modal => {
        modal.addEventListener('click', (e) => {
            if (e.target === modal) closeAllModals();
        });
    });


    const applyModal = document.getElementById('applyModal');
    const recruitForm = document.getElementById('recruitForm');

    document.getElementById('openModalBtn').addEventListener('click', () => openModal(applyModal));
    document.getElementById('closeModalBtn').addEventListener('click', closeAllModals);

    recruitForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const callsign = document.getElementById('callsign').value.trim();
        const species = document.getElementById('species').value.trim();
        const contact = document.getElementById('contact').value.trim();
        const ticketId = `FOX-${Math.floor(1000 + Math.random() * 9000)}`;

        alert(`Заявка ${ticketId} принята!\nПозывной: ${callsign} (${species})\nОфицер связи скоро напишет на ${contact}.`);
        recruitForm.reset();
        closeAllModals();
    });


    const galleryGrid = document.getElementById('galleryGrid');
    const filterBtns = document.querySelectorAll('.filter-btn');
    const uploadModal = document.getElementById('uploadModal');
    const uploadForm = document.getElementById('uploadForm');
    const imgFileInput = document.getElementById('imgFile');
    const previewBox = document.getElementById('previewBox');
    const imgPreview = document.getElementById('imgPreview');

  
    const categoryNames = {
        gear: 'Экипировка',
        squad: 'Стая',
        patches: 'Шевроны'
    };


    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const filterValue = btn.getAttribute('data-filter');
            const items = document.querySelectorAll('.gallery-item');

            items.forEach(item => {
                if (filterValue === 'all' || item.getAttribute('data-category') === filterValue) {
                    item.classList.remove('hidden');
                } else {
                    item.classList.add('hidden');
                }
            });
        });
    });


    document.getElementById('openUploadBtn').addEventListener('click', () => openModal(uploadModal));
    document.getElementById('closeUploadBtn').addEventListener('click', closeAllModals);

  
    imgFileInput.addEventListener('change', function() {
        const file = this.files[0];
        if (file) {
            const reader = new FileReader();
            reader.onload = (e) => {
                imgPreview.src = e.target.result;
                previewBox.style.display = 'block';
            };
            reader.readAsDataURL(file);
        } else {
            previewBox.style.display = 'none';
        }
    });


    uploadForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const title = document.getElementById('imgTitle').value.trim();
        const category = document.getElementById('imgCategory').value;
        const file = imgFileInput.files[0];

        if (!file) return;

        const reader = new FileReader();
        reader.onload = (event) => {
            const newItem = document.createElement('div');
            newItem.className = 'gallery-item';
            newItem.setAttribute('data-category', category);

            newItem.innerHTML = `
                <div class="img-wrapper">
                    <img src="${event.target.result}" alt="${title}">
                </div>
                <div class="gallery-caption">
                    <span class="tag">${categoryNames[category]}</span>
                    <h4>${title}</h4>
                </div>
            `;

            galleryGrid.prepend(newItem);

      
            uploadForm.reset();
            previewBox.style.display = 'none';
            closeAllModals();
        };
        reader.readAsDataURL(file);
    });


    const lightboxModal = document.getElementById('lightboxModal');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxCaption = document.getElementById('lightboxCaption');

    document.getElementById('closeLightboxBtn').addEventListener('click', closeAllModals);


    galleryGrid.addEventListener('click', (e) => {
        const card = e.target.closest('.gallery-item');
        if (card) {
            const imgSrc = card.querySelector('img').src;
            const titleText = card.querySelector('h4').textContent;

            lightboxImg.src = imgSrc;
            lightboxCaption.textContent = titleText;
            openModal(lightboxModal);
        }
    });
});
