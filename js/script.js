document.addEventListener('DOMContentLoaded', () => {

    const paperBag = document.getElementById('paper-bag');
    const speechBubble = document.querySelector('.speech-bubble');
    const toastContainer = document.getElementById('toast-container');
    const rebeccaWalker = document.getElementById('rebecca-walker');
    let isBagOpen = false;

    // --- Data for our toasts ---
    // Make sure you have these images in the 'images/toasts/' folder
    const toastImages = [
        'images/toasts/toast_fooddecode.svg',
        'images/toasts/toast_niva.svg',
        'images/toasts/toast_recuerdame.svg',
        'images/toasts/toast_sewingbox.svg',
    ];

    if (rebeccaWalker) {
        // 1. Start the "walk in" animation
        rebeccaWalker.classList.add('walk-in');
        rebeccaWalker.style.opacity = 1; // Make it visible for the animation

        rebeccaWalker.addEventListener('animationend', function walkInEnd() {
            // This listener triggers after both walk-in and walk-out.
            // We check which animation just finished.
            if (rebeccaWalker.classList.contains('walk-in')) {
                // 2. Character has arrived. Drop the bag.
                paperBag.classList.remove('hidden');
                paperBag.style.transition = 'opacity 0.5s, transform 0.5s';

                // 3. Start the "walk out" animation
                setTimeout(() => {
                    rebeccaWalker.classList.remove('walk-in');
                    rebeccaWalker.classList.add('walk-out');
                }, 1000); // 1-second pause

                // 4. After a short delay, show the speech bubble
                setTimeout(() => {
                    speechBubble.classList.remove('hidden');
                }, 1000); // 1 second delay
            } else {
                // 5. Character has walked off-screen. Remove the element.
                rebeccaWalker.remove();
            }
        });
    }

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
            paperBag.src = 'images/homepage/bag-open.png';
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
                // Get the final transform values from the animation
                const computedStyle = window.getComputedStyle(toast);
                const transformMatrix = new DOMMatrix(computedStyle.transform);
                
                // Convert the transform to absolute positioning
                const rect = toast.getBoundingClientRect();
                const containerRect = toastContainer.getBoundingClientRect();
                
                // Calculate absolute position relative to the container
                const absoluteLeft = rect.left - containerRect.left;
                const absoluteTop = rect.top - containerRect.top;
                
                // Clear animation and set final position
                toast.style.animation = 'none';
                toast.classList.remove(`fly-${(index % 6) + 1}`);
                toast.style.transform = 'none';
                toast.style.left = `${absoluteLeft}px`;
                toast.style.top = `${absoluteTop}px`;
                toast.style.bottom = 'auto'; // Remove bottom positioning
                
                // Ensure visibility and layering
                toast.style.opacity = '1';
                toast.style.zIndex = '25';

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