// This code changes the favicon based on light- and dark-mode settings
const favicon = document.getElementById('favicon');
const darkModeMediaQuery = window.matchMedia('(prefers-color-scheme: dark)');

function updateFavicon(e) {
    if (e.matches) {
        // console.log("Dark mode");
        favicon.href = 'images/gavel-solid-light.svg';
    } else {
        // console.log("Light mode");
        favicon.href = 'images/gavel-solid.svg';
    }
}

// Initial check
updateFavicon(darkModeMediaQuery);

// Listen for changes in color scheme preference
darkModeMediaQuery.addEventListener('change', updateFavicon);



// Generate header and footer
$(document).ready(() => {
	$('#header-placeholder').load('header-demo.html', function() {

		//Scroll back to top
		var progressPath = document.querySelector('.progress-wrap path');
		var pathLength = progressPath.getTotalLength();
		progressPath.style.transition = progressPath.style.WebkitTransition = 'none';
		progressPath.style.strokeDasharray = pathLength + ' ' + pathLength;
		progressPath.style.strokeDashoffset = pathLength;
		progressPath.getBoundingClientRect();
		progressPath.style.transition = progressPath.style.WebkitTransition = 'stroke-dashoffset 10ms linear';		
		var updateProgress = function () {
			var scroll = $(window).scrollTop();
			var height = $(document).height() - $(window).height();
			var progress = pathLength - (scroll * pathLength / height);
			progressPath.style.strokeDashoffset = progress;
		}
		updateProgress();
		$(window).scroll(updateProgress);	
		var offset = 50;
		var duration = 550;
		jQuery(window).on('scroll', function() {
			if (jQuery(this).scrollTop() > offset) {
				jQuery('.progress-wrap').addClass('active-progress');
			} else {
				jQuery('.progress-wrap').removeClass('active-progress');
			}
		});				
		jQuery('.progress-wrap').on('click', function(event) {
			event.preventDefault();
			jQuery('html, body').animate({scrollTop: 0}, duration);
			return false;
		});

		// Toggle the mobile menu
		const mobileNav = document.getElementById('mobile-nav');
		const mainMenu = document.getElementById('main-menu');

		if (mobileNav && mainMenu) {
			mobileNav.setAttribute('role', 'button');
			mobileNav.setAttribute('tabindex', '0');
			mobileNav.setAttribute('aria-controls', 'main-menu');
			mobileNav.setAttribute('aria-expanded', 'true');

			const toggleMainMenu = () => {
				const isOpen = mainMenu.classList.toggle('is-closed') === false;
				mobileNav.setAttribute('aria-expanded', String(isOpen));
			};

			mobileNav.addEventListener('click', toggleMainMenu);
			mobileNav.addEventListener('keydown', (event) => {
				if (event.key === 'Enter' || event.key === ' ') {
					event.preventDefault();
					toggleMainMenu();
				}
			});
		}

		// Style active link
		var currentFileArr = document.location.href.match(/[^\/]+$/);
		var currentFile = currentFileArr != null ? currentFileArr[0] : "index-demo.html";
		$('#main-menu a').each(function() {
			if(currentFile.indexOf($(this).attr('href')) >= 0) {
				$(this).closest('li').addClass('active');
			}
		});
	});
	$('#footer-placeholder').load('footer-demo.html', function() {
		$('#copyright-year').text(new Date().getFullYear());
	});
});