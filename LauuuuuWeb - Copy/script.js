// Enhanced UI helpers: nav toggle, year, smooth scroll, animations, contact demo
document.addEventListener('DOMContentLoaded', function(){
	// Year
	var y = new Date().getFullYear();
	document.querySelectorAll('#year').forEach(function(el){ el.textContent = y });

	// Nav toggle for small screens
	var toggle = document.querySelector('.nav-toggle');
	var nav = document.querySelector('.site-nav');
	if(toggle && nav){
		toggle.addEventListener('click', function(){
			var open = nav.getAttribute('aria-open') === 'true';
			nav.setAttribute('aria-open', !open);
			toggle.setAttribute('aria-expanded', !open);
		})
	}

	document.querySelectorAll('a[href^="#"]').forEach(function(a){
		a.addEventListener('click', function(e){
			var target = document.querySelector(this.getAttribute('href'));
			if(target){ 
				e.preventDefault(); 
				target.scrollIntoView({behavior:'smooth',block:'start'});
				// Close mobile nav if open
				if(nav && nav.getAttribute('aria-open') === 'true'){
					nav.setAttribute('aria-open', 'false');
					toggle.setAttribute('aria-expanded', 'false');
				}
			}
		})
	})

	// Intersection Observer for animations
	const observerOptions = {
		threshold: 0.1,
		rootMargin: '0px 0px -50px 0px'
	};

	const observer = new IntersectionObserver(function(entries) {
		entries.forEach(function(entry) {
			if (entry.isIntersecting) {
				entry.target.style.opacity = '1';
				entry.target.style.transform = 'translateY(0)';
			}
		});
	}, observerOptions);

	// Animate elements on scroll
	document.querySelectorAll('.project, .card, .section-title').forEach(function(el) {
		el.style.opacity = '0';
		el.style.transform = 'translateY(30px)';
		el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
		observer.observe(el);
	});

	// Removed parallax effect to prevent hero section from moving down on scroll

	// Enhanced button interactions
	document.querySelectorAll('.btn').forEach(function(btn) {
		btn.addEventListener('mouseenter', function() {
			this.style.transform = 'translateY(-2px) scale(1.02)';
		});
		
		btn.addEventListener('mouseleave', function() {
			this.style.transform = 'translateY(0) scale(1)';
		});
	});

	// Project card hover effects
	document.querySelectorAll('.project').forEach(function(project) {
		project.addEventListener('mouseenter', function() {
			this.style.transform = 'translateY(-8px) scale(1.02)';
		});
		
		project.addEventListener('mouseleave', function() {
			this.style.transform = 'translateY(0) scale(1)';
		});
	});
});

function handleContact(e){
	e.preventDefault();
	
	// Get form data
	const formData = new FormData(e.target);
	const name = formData.get('name');
	const email = formData.get('email');
	const message = formData.get('message');
	
	// Simple validation
	if (!name || !email || !message) {
		alert('Please fill in all fields.');
		return false;
	}
	
	// Show success message
	alert(`Thank you, ${name}! Your message has been received. I'll get back to you soon!`);
	
	// Reset form
	e.target.reset();
	
	return false;
}
