// (() => {
//     'use strict';

//     const modalEl = document.getElementById('commercial-activity-modal');
//     const listEl = document.querySelector('.commercial-activity-list');
//     const addBtn = modalEl?.querySelector('.btn-primary');
//     const closeBtn = modalEl?.querySelector('[data-bs-dismiss="modal"]');

//     if (!modalEl || !listEl || !addBtn) return;

//     const FIRST_ITEM_ID = 'item1';

//     /* ---------- Helpers ---------- */

//     const getLabelText = (id) => {
//         const label = modalEl.querySelector(`label[for="${id}"]`);
//         return label ? label.textContent.trim() : '';
//     };

//     const getAddedIds = () =>
//         Array.from(listEl.children).map(el => el.dataset.id);

//     const isFirstItemAdded = () =>
//         getAddedIds().includes(FIRST_ITEM_ID);

//     const updateNumbers = () => {
//         listEl.querySelectorAll('.number').forEach((n, i) => {
//             n.textContent = i + 1;
//         });
//     };

//     const syncModal = () => {
//         const addedIds = getAddedIds();

//         modalEl.querySelectorAll('.form-check-input').forEach(cb => {
//             cb.checked = addedIds.includes(cb.id);
//         });
//     };

//     /* ---------- Create activity item ---------- */

//     const createItem = (id, text) => {
//         const el = document.createElement('div');
//         el.className =
//             'commercial-activity-item d-flex align-items-center gap-3 mb-3';
//         el.dataset.id = id;

//         el.innerHTML = `
//             <p class="number fs-14 fw-700 mb-0"></p>
//             <p class="description fs-15 fw-500 text-secondary-1 mb-0 truncate-line-1">
//                 ${text}
//             </p>
//             <button type="button" class="delete-btn">
//                 <img src="assets/images/supplier/delete.svg" alt="Delete Icon" />
//             </button>
//         `;

//         el.querySelector('.delete-btn').addEventListener('click', () => {
//             const wasFirstItem = el.dataset.id === FIRST_ITEM_ID;

//             el.remove();
//             updateNumbers();
//             syncModal();

//             // ✅ If first item deleted, explicitly uncheck it
//             if (wasFirstItem) {
//                 const cb = modalEl.querySelector(`#${FIRST_ITEM_ID}`);
//                 if (cb) cb.checked = false;
//             }
//         });

//         return el;
//     };

//     /* ---------- Auto-append FIRST item on load ---------- */

//     const initFirstItem = () => {
//         if (isFirstItemAdded()) return;

//         const text = getLabelText(FIRST_ITEM_ID);
//         if (!text) return;

//         listEl.appendChild(createItem(FIRST_ITEM_ID, text));
//         updateNumbers();
//         syncModal();
//     };

//     /* ---------- Add Activity ---------- */

//     addBtn.addEventListener('click', () => {
//         modalEl.querySelectorAll('.form-check-input:checked').forEach(cb => {
//             if (getAddedIds().includes(cb.id)) return;

//             const text = getLabelText(cb.id);
//             if (!text) return;

//             listEl.appendChild(createItem(cb.id, text));
//         });

//         updateNumbers();
//         syncModal();

//         closeBtn?.click();
//     });

//     /* ---------- Sync when modal opens ---------- */

//     modalEl.addEventListener('show.bs.modal', syncModal);

//     /* ---------- INIT ---------- */

//     document.addEventListener('DOMContentLoaded', initFirstItem);
// })();


(() => {
    'use strict';

    const modalEl = document.getElementById('commercial-activity-modal');
    const listEl = document.querySelector('.commercial-activity-list');

    // ✅ FIX: correct Add Activity button
    const addBtn = modalEl?.querySelector('.button-box .btn-secondary');
    const closeBtn = modalEl?.querySelector('[data-bs-dismiss="modal"]');

    if (!modalEl || !listEl || !addBtn) return;

    const FIRST_ITEM_ID = 'item1';

    /* ---------- Helpers ---------- */

    const getLabelText = (id) => {
        const label = modalEl.querySelector(`label[for="${id}"]`);
        return label ? label.textContent.trim() : '';
    };

    const getAddedIds = () =>
        Array.from(listEl.children).map(el => el.dataset.id);

    const updateNumbers = () => {
        listEl.querySelectorAll('.number').forEach((n, i) => {
            n.textContent = i + 1;
        });
    };

    const syncModal = () => {
        const addedIds = getAddedIds();
        modalEl.querySelectorAll('.form-check-input').forEach(cb => {
            cb.checked = addedIds.includes(cb.id);
        });
    };

    /* ---------- Create Activity Item ---------- */

    const createItem = (id, text) => {
        const el = document.createElement('div');
        el.className =
            'commercial-activity-item d-flex align-items-center gap-3 mb-3';
        el.dataset.id = id;

        el.innerHTML = `
            <p class="number fs-14 fw-700 mb-0"></p>
            <p class="description fs-15 fw-500 text-secondary-1 mb-0 truncate-line-1">
                ${text}
            </p>
            <button type="button" class="delete-btn">
                <img src="assets/images/supplier/delete.svg" alt="Delete Icon" />
            </button>
        `;

        el.querySelector('.delete-btn').addEventListener('click', () => {
            el.remove();
            updateNumbers();
            syncModal();
        });

        return el;
    };

    /* ---------- Auto‑append FIRST item ---------- */

    const initFirstItem = () => {
        if (getAddedIds().includes(FIRST_ITEM_ID)) return;

        const text = getLabelText(FIRST_ITEM_ID);
        if (!text) return;

        listEl.appendChild(createItem(FIRST_ITEM_ID, text));
        updateNumbers();
        syncModal();
    };

    /* ---------- ✅ Add Activity ---------- */

    addBtn.addEventListener('click', () => {
        modalEl.querySelectorAll('.form-check-input:checked').forEach(cb => {
            if (getAddedIds().includes(cb.id)) return;

            const text = getLabelText(cb.id);
            if (!text) return;

            listEl.appendChild(createItem(cb.id, text));
        });

        updateNumbers();
        syncModal();
        closeBtn?.click();
    });

    /* ---------- ✅ Arrow click toggles checkbox & collapse ---------- */

    modalEl.querySelectorAll('.collapse-item').forEach(item => {
        const checkbox = item.querySelector('.form-check-input');
        const arrow = item.querySelector('.collapse-arrow');

        if (!checkbox || !arrow) return;

        arrow.addEventListener('click', (e) => {
            e.preventDefault();
            checkbox.click(); // ✅ Bootstrap-safe
        });
    });

    /* ---------- Sync on modal open ---------- */

    modalEl.addEventListener('show.bs.modal', syncModal);

    /* ---------- INIT ---------- */

    document.addEventListener('DOMContentLoaded', initFirstItem);
})();




(() => {
    'use strict';

    const fileUrls = new WeakMap();

    /* ---------- File selection ---------- */
    document.addEventListener('change', (e) => {
        const input = e.target;
        if (!input.matches('.attachment-item input[type="file"]')) return;

        const attachment = input.closest('.attachment-item');
        const placeholder = attachment.querySelector('.file-name-placeholder');

        placeholder.textContent = input.files[0]
            ? input.files[0].name
            : 'No file chosen';
    });

    /* ---------- Add file ---------- */
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.add-file');
        if (!btn) return;

        e.preventDefault();

        const attachment = btn.closest('.attachment-item');
        const input = attachment.querySelector('input[type="file"]');
        const file = input.files[0];
        if (!file) return;

        const fileBtn = attachment.querySelector('.file-btn');
        const placeholder = attachment.querySelector('.file-name-placeholder');
        const pill = attachment.querySelector('.file-pill');
        const fileName = attachment.querySelector('.file-name');
        const viewBtn = attachment.querySelector('.view');
        const deleteBtn = attachment.querySelector('.delete');

        const url = URL.createObjectURL(file);
        fileUrls.set(attachment, url);

        fileName.textContent = file.name;

        // ✅ switch to uploaded state
        fileBtn.classList.add('d-none');
        placeholder.classList.add('d-none');
        btn.classList.add('d-none');

        pill.classList.remove('d-none');
        viewBtn.classList.remove('d-none');
        deleteBtn.classList.remove('d-none');
    });

    /* ---------- View file ---------- */
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.view');
        if (!btn) return;

        const attachment = btn.closest('.attachment-item');
        const url = fileUrls.get(attachment);
        if (url) window.open(url, '_blank');
    });

    /* ---------- Delete file ---------- */
    document.addEventListener('click', (e) => {
        const btn = e.target.closest('.delete');
        if (!btn) return;

        const attachment = btn.closest('.attachment-item');
        const input = attachment.querySelector('input[type="file"]');
        const fileBtn = attachment.querySelector('.file-btn');
        const placeholder = attachment.querySelector('.file-name-placeholder');
        const pill = attachment.querySelector('.file-pill');
        const addBtn = attachment.querySelector('.add-file');
        const viewBtn = attachment.querySelector('.view');

        const url = fileUrls.get(attachment);
        if (url) URL.revokeObjectURL(url);
        fileUrls.delete(attachment);

        input.value = '';
        placeholder.textContent = 'No file chosen';

        // ✅ back to upload state
        fileBtn.classList.remove('d-none');
        placeholder.classList.remove('d-none');
        addBtn.classList.remove('d-none');

        pill.classList.add('d-none');
        viewBtn.classList.add('d-none');
        btn.classList.add('d-none');
    });

})();



(() => {
    document.addEventListener("DOMContentLoaded", () => {
        const yesRadio = document.getElementById("yes");
        const noRadio = document.getElementById("no");
        const workedWithQOC = document.getElementById("workedWithQOC");

        function toggleQOCSection() {
            if (yesRadio.checked) {
                workedWithQOC.style.display = "block";
            } else {
                workedWithQOC.style.display = "none";
            }
        }

        yesRadio.addEventListener("change", toggleQOCSection);
        noRadio.addEventListener("change", toggleQOCSection);

        // Run once on load to set initial state
        toggleQOCSection();
    });
})();
