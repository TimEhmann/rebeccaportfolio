'use strict';

class Carousel {
  constructor(el) {
    this.el = el;
    this.carouselOptions = ['previous', 'next'];
    this.carouselData = [
      { 'id': '1', 'src': '../../images/work/motion/recuerdame.mp4', 'name': 'recuerdame' },
      { 'id': '2', 'src': '../../images/work/motion/bearinspace.mp4', 'name': 'bearinspace' },
      { 'id': '3', 'src': '../../images/work/motion/entspektor.mp4', 'name': 'entspektor' },
      { 'id': '4', 'src': '../../images/work/motion/codycooking.mp4', 'name': 'codycooking' },
    ];
    this.carouselInView = [1, 2, 3, 4];
    this.carouselContainer;
    // We need to track interaction to enable autoplay with sound
    this.userHasInteracted = false;
  }

  mounted() {
    this.setupCarousel();
    this.setInitialState();
  }

  setInitialState() {
    const urlParams = new URLSearchParams(window.location.search);
    const videoName = urlParams.get('video');
    if (videoName) {
        const videoIndex = this.carouselData.findIndex(item => item.name === videoName);
        if (videoIndex !== -1) {
            // We want the selected video to be in the center (second position)
            // Let's rotate the array until the desired video is at the second position
            while (this.carouselData[1].name !== videoName) {
                this.next();
            }
        }
    }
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
      const axSpan = document.createElement('span');
      axSpan.innerText = option;
      axSpan.className = 'ax-hidden';
      btn.append(axSpan);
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
    video.loop = true; // Keep loop enabled
    
    itemWrapper.append(video);
    return itemWrapper;
  }

  updateVideoPlayback() {
    const videos = this.carouselContainer.querySelectorAll('video');
    videos.forEach(video => {
        const wrapper = video.closest('.carousel-item');
        if (wrapper.classList.contains('carousel-item-2')) {
            // Add native controls to the center video
            video.setAttribute('controls', 'true');
            // If the user has clicked next/prev, autoplay the new center video with sound
            if (this.userHasInteracted) {
                video.muted = false;
                video.play().catch(e => console.error("Autoplay was prevented.", e));
            }
        } else {
            // Remove controls and pause the video if it's not in the center
            video.removeAttribute('controls');
            video.pause();
        }
    });
  }

  setControls(controls) {
    controls.forEach(control => {
      control.onclick = (event) => {
        event.preventDefault();
        // On the first click, set the flag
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