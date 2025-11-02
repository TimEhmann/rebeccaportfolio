'use strict';

class Carousel {
  constructor(el) {
    this.el = el;
    this.carouselOptions = ['previous', 'next'];
    this.carouselData = [
      { 'id': '1', 'src': 'images/work/motion/bearinspace.mp4' },
      { 'id': '2', 'src': 'images/work/motion/bearinspace.mp4' },
      { 'id': '3', 'src': 'images/work/motion/bearinspace.mp4' },
      { 'id': '4', 'src': 'images/work/motion/bearinspace.mp4' },
      { 'id': '5', 'src': 'images/work/motion/bearinspace.mp4' }
    ];
    this.carouselInView = [1, 2, 3, 4, 5];
    this.carouselContainer;
    this.userHasInteracted = false;
  }

  mounted() {
    this.setupCarousel();
  }

  setupCarousel() {
    const container = document.createElement('div');
    const controls = document.createElement('div');

    this.el.append(container, controls);
    container.className = 'carousel-container';
    controls.className = 'carousel-controls';

    this.carouselData.forEach((item, index) => {
      const carouselItem = this.createCarouselItem(item, index);
      container.append(carouselItem);
    });

    this.carouselOptions.forEach((option) => {
      const btn = document.createElement('button');
      btn.className = `carousel-control carousel-control-${option}`;
      btn.setAttribute('data-name', option);
      controls.append(btn);
    });

    this.setControls([...controls.children]);
    this.carouselContainer = container;
    this.updateVideoPlayback();
  }

  createCarouselItem(item, index) {
    const itemWrapper = document.createElement('div');
    itemWrapper.className = `carousel-item carousel-item-${this.carouselInView[index]}`;
    itemWrapper.setAttribute('data-index', item.id);

    const video = document.createElement('video');
    video.src = item.src;
    video.muted = true;
    video.loop = true;

    const controlsContainer = this.createVideoControls(video, itemWrapper);
    
    itemWrapper.append(video, controlsContainer);
    return itemWrapper;
  }

  createVideoControls(video, wrapper) {
    const controls = document.createElement('div');
    controls.className = 'video-controls';

    const playPauseBtn = document.createElement('button');
    playPauseBtn.innerHTML = '▶'; // Play icon

    const progressBarContainer = document.createElement('div');
    progressBarContainer.className = 'progress-bar-container';
    const progressBar = document.createElement('div');
    progressBar.className = 'progress-bar';
    progressBarContainer.appendChild(progressBar);

    const volumeBtn = document.createElement('button');
    volumeBtn.innerHTML = '🔇'; // Mute icon

    const volumeSlider = document.createElement('input');
    volumeSlider.type = 'range';
    volumeSlider.className = 'volume-slider';
    volumeSlider.min = '0';
    volumeSlider.max = '1';
    volumeSlider.step = '0.1';
    volumeSlider.value = '1';

    const timeDisplay = document.createElement('span');
    timeDisplay.className = 'time-display';
    timeDisplay.textContent = '0:00 / 0:00';

    const fullscreenBtn = document.createElement('button');
    fullscreenBtn.innerHTML = '⛶'; // Fullscreen icon

    controls.append(playPauseBtn, progressBarContainer, volumeBtn, volumeSlider, timeDisplay, fullscreenBtn);

    // Event Listeners
    playPauseBtn.addEventListener('click', () => video.paused ? video.play() : video.pause());
    video.addEventListener('play', () => playPauseBtn.innerHTML = '❚❚'); // Pause icon
    video.addEventListener('pause', () => playPauseBtn.innerHTML = '▶'); // Play icon

    video.addEventListener('timeupdate', () => {
        const progress = (video.currentTime / video.duration) * 100;
        progressBar.style.width = `${progress}%`;
        timeDisplay.textContent = `${this.formatTime(video.currentTime)} / ${this.formatTime(video.duration || 0)}`;
    });

    progressBarContainer.addEventListener('click', (e) => {
        const rect = progressBarContainer.getBoundingClientRect();
        const pos = (e.pageX - rect.left) / rect.width;
        video.currentTime = pos * video.duration;
    });

    volumeBtn.addEventListener('click', () => {
        video.muted = !video.muted;
    });

    video.addEventListener('volumechange', () => {
        volumeSlider.value = video.volume;
        volumeBtn.innerHTML = video.muted || video.volume === 0 ? '🔇' : '🔊';
    });

    volumeSlider.addEventListener('input', (e) => {
        video.volume = e.target.value;
        video.muted = e.target.value === '0';
    });

    fullscreenBtn.addEventListener('click', () => {
        if (!document.fullscreenElement) {
            wrapper.requestFullscreen().catch(err => {
                alert(`Error attempting to enable full-screen mode: ${err.message} (${err.name})`);
            });
        } else {
            document.exitFullscreen();
        }
    });

    return controls;
  }

  formatTime(seconds) {
    const minutes = Math.floor(seconds / 60);
    const secs = Math.floor(seconds % 60);
    return `${minutes}:${secs < 10 ? '0' : ''}${secs}`;
  }

  updateVideoPlayback() {
    const videos = this.carouselContainer.querySelectorAll('video');
    videos.forEach(video => {
        const wrapper = video.closest('.carousel-item');
        if (wrapper.classList.contains('carousel-item-2')) {
            if (this.userHasInteracted) {
                video.muted = false;
            }
            video.play().catch(e => console.error("Autoplay was prevented.", e));
        } else {
            video.pause();
            video.muted = true;
        }
    });
  }

  setControls(controls) {
    controls.forEach(control => {
      control.onclick = (event) => {
        event.preventDefault();
        if (!this.userHasInteracted) {
            this.userHasInteracted = true;
        }
        this.controlManager(control.dataset.name);
      };
    });
  }

  controlManager(control) {
    if (control === 'previous') return this.previous();
    if (control === 'next') return this.next();
  }

  previous() {
    this.carouselData.unshift(this.carouselData.pop());
    this.carouselInView.push(this.carouselInView.shift());
    this.updateCarouselState();
  }

  next() {
    this.carouselData.push(this.carouselData.shift());
    this.carouselInView.unshift(this.carouselInView.pop());
    this.updateCarouselState();
  }

  updateCarouselState() {
    this.carouselInView.forEach((viewClass, index) => {
      this.carouselContainer.children[index].className = `carousel-item carousel-item-${viewClass}`;
    });
    this.updateVideoPlayback();
  }
}

const el = document.querySelector('.carousel');
if (el) {
  const exampleCarousel = new Carousel(el);
  exampleCarousel.mounted();
}