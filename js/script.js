document.addEventListener('DOMContentLoaded', () => {

    const paperBag = document.getElementById('paper-bag');
    const speechBubble = document.querySelector('.speech-bubble');
    const toastContainer = document.getElementById('toast-container');
    let isBagOpen = false;

    // --- Data for our toasts with links ---
    const toastData = [
        { img: 'images/toasts/toast_die4u.png', href: 'work/grafik/die_4_u.html' },
        { img: 'images/toasts/toast_entspektor.png', href: 'work/motion/index.html?video=entspektor' },
        { img: 'images/toasts/toast_fooddecode.svg', href: 'work/ux-ui/fooddecode.html' },
        { img: 'images/toasts/toast_niva.svg', href: 'work/3d/niva.html' },
        { img: 'images/toasts/toast_recuerdame.svg', href: 'work/motion/index.html?video=recuerdame' },
        { img: 'images/toasts/toast_sewingbox.png', href: 'work/3d/sewing-box.html' },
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
            paperBag.src = 'images/homepage/bag-open.png';
            launchToasts();
        }, { once: true }); // Listener runs only once
    }

    function launchToasts() {
        toastData.forEach((data, index) => {
            const toastLink = document.createElement('a');
            toastLink.href = data.href;
            toastLink.classList.add('toast');
            toastLink.style.backgroundImage = `url(${data.img})`;

            // Apply a unique animation class for varied trajectories
            toastLink.classList.add(`fly-${(index % 6) + 1}`);
            
            toastContainer.appendChild(toastLink);
        });
    }
});