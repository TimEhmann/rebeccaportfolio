document.addEventListener('DOMContentLoaded', () => {

    const paperBag = document.getElementById('paper-bag');
    const speechBubble = document.querySelector('.speech-bubble');
    const toastContainer = document.getElementById('toast-container');
    let isBagOpen = false;

    // --- Data for our toasts ---
    // Make sure you have these images in the 'images/toasts/' folder
    const toastImages = [
        'images/toasts/project1.png',
        'images/toasts/project2.png',
        'images/toasts/project3.png',
        'images/toasts/project4.png',
        'images/toasts/project5.png',
        'images/toasts/project6.png',
    ];

    if (paperBag) {
        paperBag.addEventListener('click', openTheBag);
    }

    function openTheBag() {
        if (isBagOpen) return; // Prevent re-triggering
        isBagOpen = true;

        // 1. Hide the speech bubble
        if (speechBubble) {
            speechBubble.classList.add('hidden');
        }

        // 2. Move the bag to the bottom
        paperBag.classList.add('opened');

        // 3. After the bag moves, change its image and fly out the toasts
        paperBag.addEventListener('transitionend', () => {
            paperBag.src = 'images/bag-open.png';
            launchToasts();
        }, { once: true }); // Listener runs only once
    }

    function launchToasts() {
        toastImages.forEach((imgSrc, index) => {
            const toast = document.createElement('div');
            toast.classList.add('toast');
            toast.style.backgroundImage = `url(${imgSrc})`;

            // Apply a unique animation class for varied trajectories
            toast.classList.add(`fly-${(index % 6) + 1}`);
            
            toastContainer.appendChild(toast);

            // Make the toast draggable after its animation finishes
            toast.addEventListener('animationend', () => {
                // Set final position based on transform
                const computedStyle = window.getComputedStyle(toast);
                const matrix = new DOMMatrix(computedStyle.transform);
                toast.style.left = `${toast.offsetLeft + matrix.m41}px`;
                toast.style.top = `${toast.offsetTop + matrix.m42}px`;
                toast.style.transform = 'none'; // Reset transform to use top/left for dragging

                makeDraggable(toast);
            });
        });
    }

    function makeDraggable(element) {
        let isDragging = false;
        let offsetX, offsetY;

        element.addEventListener('mousedown', (e) => {
            isDragging = true;
            element.classList.add('dragging');
            
            // Calculate mouse offset from the element's top-left corner
            offsetX = e.clientX - element.offsetLeft;
            offsetY = e.clientY - element.offsetTop;
            
            // Prevent default browser behavior (e.g., image drag)
            e.preventDefault();
        });

        document.addEventListener('mousemove', (e) => {
            if (!isDragging) return;

            // Calculate new position
            const newLeft = e.clientX - offsetX;
            const newTop = e.clientY - offsetY;

            // Update element's position
            element.style.left = `${newLeft}px`;
            element.style.top = `${newTop}px`;
        });

        document.addEventListener('mouseup', () => {
            if (isDragging) {
                isDragging = false;
                element.classList.remove('dragging');
            }
        });
    }
});