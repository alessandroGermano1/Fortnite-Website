document.addEventListener('DOMContentLoaded', function () {
	const slides = Array.from(document.querySelectorAll('.hero-slider .slide'));
	const prevBtn = document.querySelector('.hero-slider .nav.prev');
	const nextBtn = document.querySelector('.hero-slider .nav.next');
	const dotsContainer = document.querySelector('.hero-slider .dots');
	let current = 0;
	let timer = null;
	const interval = 4500;

	function goTo(index) {
		slides.forEach((s, i) => s.classList.toggle('active', i === index));
		const dotButtons = Array.from(dotsContainer.querySelectorAll('button'));
		dotButtons.forEach((d, i) => d.classList.toggle('active', i === index));
		current = index;
	}

	function next() { goTo((current + 1) % slides.length); }
	function prev() { goTo((current - 1 + slides.length) % slides.length); }

	// build dots
	slides.forEach((_, i) => {
		const btn = document.createElement('button');
		btn.addEventListener('click', () => {
			goTo(i);
			resetTimer();
		});
		if (i === 0) btn.classList.add('active');
		dotsContainer.appendChild(btn);
	});

	nextBtn.addEventListener('click', () => { next(); resetTimer(); });
	prevBtn.addEventListener('click', () => { prev(); resetTimer(); });

	function startTimer() {
		timer = setInterval(next, interval);
	}

	function resetTimer() {
		clearInterval(timer);
		startTimer();
	}

	// pause on hover
	const slider = document.querySelector('.hero-slider');
	slider.addEventListener('mouseenter', () => clearInterval(timer));
	slider.addEventListener('mouseleave', () => startTimer());

	// init
	goTo(0);
	startTimer();
});
