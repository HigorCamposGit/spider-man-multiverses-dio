function handleMouseEnter() {
  this.classList.add('s-card--hovered');
  document.body.id = `${this.id}-hovered`;
}

function handleMouseLeave() {
  this.classList.remove('s-card--hovered');
  document.body.id = '';
}

function addEventListenersToCards() {
  const cardElements = document.getElementsByClassName('s-card');

  for (let index = 0; index < cardElements.length; index++) {
    const card = cardElements[index];
    card.addEventListener('mouseenter', handleMouseEnter);
    card.addEventListener('mouseleave', handleMouseLeave);
  }
}

function selectCarouselItem(selectedButtonElement) {
  const selectedIndex = Number(selectedButtonElement.id);
  const carousel = document.querySelector('.s-cards-carousel');

  if (!carousel || Number.isNaN(selectedIndex)) {
    return;
  }

  const rotateYDeg = -120 * (selectedIndex - 1);
  const translateZ = Math.min(360, Math.round(window.innerWidth * 0.38));

  carousel.style.transform = `translateZ(-${translateZ}px) rotateY(${rotateYDeg}deg)`;

  const activeButtonElement = document.querySelector('.s-controller__button--active');
  if (activeButtonElement) {
    activeButtonElement.classList.remove('s-controller__button--active');
  }

  selectedButtonElement.classList.add('s-controller__button--active');
}

document.addEventListener('DOMContentLoaded', () => {
  addEventListenersToCards();

  const carousel = document.querySelector('.s-cards-carousel');
  if (carousel) {
    const translateZ = Math.min(360, Math.round(window.innerWidth * 0.38));
    carousel.style.transform = `translateZ(-${translateZ}px) rotateY(0deg)`;
  }
});