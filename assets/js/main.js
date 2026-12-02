/**
* Template Name: Dewi
* Template URL: https://bootstrapmade.com/dewi-free-multi-purpose-html-template/
* Updated: Aug 07 2024 with Bootstrap v5.3.3
* Author: BootstrapMade.com
* License: https://bootstrapmade.com/license/
*/

(function() {
  "use strict";

  /**
   * Apply .scrolled class to the body as the page is scrolled down
   */
  function toggleScrolled() {
    const selectBody = document.querySelector('body');
    const selectHeader = document.querySelector('#header');
    if (!selectHeader.classList.contains('scroll-up-sticky') && !selectHeader.classList.contains('sticky-top') && !selectHeader.classList.contains('fixed-top')) return;
    window.scrollY > 100 ? selectBody.classList.add('scrolled') : selectBody.classList.remove('scrolled');
  }

  document.addEventListener('scroll', toggleScrolled);
  window.addEventListener('load', toggleScrolled);

  /**
   * Mobile nav toggle
   */
  const mobileNavToggleBtn = document.querySelector('.mobile-nav-toggle');

  function mobileNavToogle() {
    document.querySelector('body').classList.toggle('mobile-nav-active');
    mobileNavToggleBtn.classList.toggle('bi-list');
    mobileNavToggleBtn.classList.toggle('bi-x');
  }
  mobileNavToggleBtn.addEventListener('click', mobileNavToogle);

  /**
   * Hide mobile nav on same-page/hash links
   */
  document.querySelectorAll('#navmenu a').forEach(navmenu => {
    navmenu.addEventListener('click', () => {
      if (document.querySelector('.mobile-nav-active')) {
        mobileNavToogle();
      }
    });

  });

  /**
   * Toggle mobile nav dropdowns
   */
  document.querySelectorAll('.navmenu .toggle-dropdown').forEach(navmenu => {
    navmenu.addEventListener('click', function(e) {
      e.preventDefault();
      this.parentNode.classList.toggle('active');
      this.parentNode.nextElementSibling.classList.toggle('dropdown-active');
      e.stopImmediatePropagation();
    });
  });

  /**
   * Preloader
   */
  const preloader = document.querySelector('#preloader');
  if (preloader) {
    window.addEventListener('load', () => {
      preloader.remove();
    });
  }

  /**
   * Scroll top button
   */
  let scrollTop = document.querySelector('.scroll-top');

  function toggleScrollTop() {
    if (scrollTop) {
      window.scrollY > 100 ? scrollTop.classList.add('active') : scrollTop.classList.remove('active');
    }
  }
  scrollTop.addEventListener('click', (e) => {
    e.preventDefault();
    window.scrollTo({
      top: 0,
      behavior: 'smooth'
    });
  });

  window.addEventListener('load', toggleScrollTop);
  document.addEventListener('scroll', toggleScrollTop);

  /**
   * Animation on scroll function and init
   */
  function aosInit() {
    AOS.init({
      duration: 600,
      easing: 'ease-in-out',
      once: true,
      mirror: false
    });
  }
  window.addEventListener('load', aosInit);

  /**
   * Initiate glightbox
   */
  const glightbox = GLightbox({
    selector: '.glightbox'
  });

  /**
   * Initiate Pure Counter
   */
  new PureCounter();

  /**
   * Init swiper sliders
   */
  function initSwiper() {
    document.querySelectorAll(".init-swiper").forEach(function(swiperElement) {
      let config = JSON.parse(
        swiperElement.querySelector(".swiper-config").innerHTML.trim()
      );

      if (swiperElement.classList.contains("swiper-tab")) {
        initSwiperWithCustomPagination(swiperElement, config);
      } else {
        new Swiper(swiperElement, config);
      }
    });
  }

  window.addEventListener("load", initSwiper);

  /**
   * Init isotope layout and filters
   */
  document.querySelectorAll('.isotope-layout').forEach(function(isotopeItem) {
    let layout = isotopeItem.getAttribute('data-layout') ?? 'masonry';
    let filter = isotopeItem.getAttribute('data-default-filter') ?? '*';
    let sort = isotopeItem.getAttribute('data-sort') ?? 'original-order';

    let initIsotope;
    imagesLoaded(isotopeItem.querySelector('.isotope-container'), function() {
      initIsotope = new Isotope(isotopeItem.querySelector('.isotope-container'), {
        itemSelector: '.isotope-item',
        layoutMode: layout,
        filter: filter,
        sortBy: sort
      });
    });

    isotopeItem.querySelectorAll('.isotope-filters li').forEach(function(filters) {
      filters.addEventListener('click', function() {
        isotopeItem.querySelector('.isotope-filters .filter-active').classList.remove('filter-active');
        this.classList.add('filter-active');
        initIsotope.arrange({
          filter: this.getAttribute('data-filter')
        });
        if (typeof aosInit === 'function') {
          aosInit();
        }
      }, false);
    });

  });

  /**
   * Correct scrolling position upon page load for URLs containing hash links.
   */
  window.addEventListener('load', function(e) {
    if (window.location.hash) {
      if (document.querySelector(window.location.hash)) {
        setTimeout(() => {
          let section = document.querySelector(window.location.hash);
          let scrollMarginTop = getComputedStyle(section).scrollMarginTop;
          window.scrollTo({
            top: section.offsetTop - parseInt(scrollMarginTop),
            behavior: 'smooth'
          });
        }, 100);
      }
    }
  });
  

  /**
   * Navmenu Scrollspy
   */
  let navmenulinks = document.querySelectorAll('.navmenu a');

  function navmenuScrollspy() {
    navmenulinks.forEach(navmenulink => {
      if (!navmenulink.hash) return;
      let section = document.querySelector(navmenulink.hash);
      if (!section) return;
      let position = window.scrollY + 200;
      if (position >= section.offsetTop && position <= (section.offsetTop + section.offsetHeight)) {
        document.querySelectorAll('.navmenu a.active').forEach(link => link.classList.remove('active'));
        navmenulink.classList.add('active');
      } else {
        navmenulink.classList.remove('active');
      }
    })
  }
  window.addEventListener('load', navmenuScrollspy);
  document.addEventListener('scroll', navmenuScrollspy);
  

})();

(() => {
  if (window.__gkSliderLoaded) return;
  window.__gkSliderLoaded = true;

  let gkPageIndex = 0;
  const gkTrack = document.getElementById("gkTrack");
  const gkPages = document.querySelectorAll(".gk-page");
  const gkViewport = document.querySelector(".gk-viewport");

  function setViewportHeight() {
    if (
      window.innerWidth <= 768 &&
      gkViewport &&
      gkPages[gkPageIndex]
    ) {
      gkViewport.style.height =
        gkPages[gkPageIndex].scrollHeight + "px";
    } else if (gkViewport) {
      gkViewport.style.height = "";
    }
  }

  function gkUpdate() {
    if (!gkTrack) return;
    gkTrack.style.transform = `translateX(-${gkPageIndex * 100}%)`;
    setViewportHeight();
  }

  window.gkNext = function () {
    if (gkPageIndex < gkPages.length - 1) {
      gkPageIndex++;
      gkUpdate();
    }
  };

  window.gkPrev = function () {
    if (gkPageIndex > 0) {
      gkPageIndex--;
      gkUpdate();
    }
  };

  window.gkGoCover = function () {
    if (gkPageIndex === 0) return;
    gkPageIndex = 0;
    gkUpdate();
  };

  // Update ONLY when layout really changes
  window.addEventListener("load", () => {
    setTimeout(gkUpdate, 50);
  });

  window.addEventListener("resize", () => {
    setTimeout(setViewportHeight, 50);
  });

})();



// GKST Course Download Popup

function openDownloadForm(course) {
    const popup = document.getElementById("downloadPopup");

    if (!popup) {
        console.error("Download popup not found");
        return;
    }

    document.getElementById("downloadCourse").value = course;
    popup.style.display = "flex";
}

function closeDownloadForm() {
    const popup = document.getElementById("downloadPopup");

    if (popup) {
        popup.style.display = "none";
    }
}


// GKST Course Download Popup

function openDownloadForm(course) {
    const popup = document.getElementById('downloadPopup');

    document.getElementById('downloadCourse').value = course;

    popup.style.display = 'flex';
}

function closeDownloadForm() {
    document.getElementById('downloadPopup').style.display = 'none';
}


// GKST - Send OTP using MSG91

document.addEventListener('DOMContentLoaded', function () {

    const sendButton = document.getElementById('sendOtpButton');

    if (!sendButton) return;

    sendButton.addEventListener('click', function () {

        const method = document.getElementById('otpMethod').value;
        const phone = document.getElementById('downloadPhone').value.trim();
        const email = document.getElementById('downloadEmail').value.trim();
        const message = document.getElementById('otpMessage');

        let identifier = '';

        if (method === 'sms') {

            if (!/^[0-9]{10}$/.test(phone)) {
                message.textContent = 'Please enter a valid 10-digit mobile number.';
                return;
            }

            identifier = '91' + phone;

        } else {

            if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
                message.textContent = 'Please enter a valid email address.';
                return;
            }

            identifier = email;
        }

        if (typeof window.sendOtp !== 'function') {
            message.textContent = 'MSG91 is not ready. Please refresh the page.';
            return;
        }

        sendButton.disabled = true;
        message.textContent = 'Sending OTP...';

        window.sendOtp(
            identifier,

            function (data) {
                console.log('MSG91 OTP response:', data);

                message.textContent = 'OTP sent successfully. Please check your ' +
                    (method === 'sms' ? 'mobile' : 'email') + '.';

                document.getElementById('otpEntrySection').style.display = 'block';
                sendButton.disabled = false;
            },

            function (error) {
                console.error('MSG91 OTP error:', error);

                message.textContent = 'Unable to send OTP. Please try again.';
                sendButton.disabled = false;
            }
        );

    });

});

// GKST - Verify OTP using MSG91

document.addEventListener('DOMContentLoaded', function () {

    const verifyButton = document.getElementById('verifyOtpButton');

    if (!verifyButton) return;

    verifyButton.addEventListener('click', function () {

        const otp = document.getElementById('enteredOtp').value.trim();
        const message = document.getElementById('otpMessage');

        if (!/^[0-9]{4,9}$/.test(otp)) {
            message.textContent = 'Please enter a valid OTP.';
            return;
        }

        if (typeof window.verifyOtp !== 'function') {
            message.textContent = 'MSG91 verification is not ready.';
            return;
        }

        verifyButton.disabled = true;
        message.textContent = 'Verifying OTP...';

window.verifyOtp(
    otp,

    async function (data) {

        // Get the JWT access token from MSG91
        const accessToken = data.message;

        if (!accessToken) {
            message.textContent = 'MSG91 did not return an access token.';
            verifyButton.disabled = false;
            return;
        }

        message.textContent = 'Checking OTP securely with GKST server...';

        try {

            const response = await fetch('verify-otp.php', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                credentials: 'same-origin',
           body: JSON.stringify({
    accessToken: accessToken,
    name: document.getElementById('downloadName').value.trim(),
    phone: document.getElementById('downloadPhone').value.trim(),
    email: document.getElementById('downloadEmail').value.trim(),
    course: document.getElementById('downloadCourse').value,
    consent: document.getElementById('studentConsent').checked
     })
            });

            const result = await response.json();

               if (response.ok && result.success) {

    message.textContent =
        'OTP verified successfully! You can now download your syllabus.';

    console.log('GKST server verification successful.');

    const downloadButton = document.createElement('button');

    downloadButton.textContent = 'Download PDF';
    downloadButton.type = 'button';

    downloadButton.style.backgroundColor = '#ff6600';
    downloadButton.style.color = '#ffffff';
    downloadButton.style.padding = '10px 20px';
    downloadButton.style.border = 'none';
    downloadButton.style.borderRadius = '5px';
    downloadButton.style.cursor = 'pointer';
    downloadButton.style.marginTop = '12px';

    downloadButton.onclick = function () {
        window.location.href = 'download-pdf.php';
    };

    message.parentElement.appendChild(downloadButton);

} else {

    message.textContent =
        result.message || 'Server verification failed.';

}

        } catch (error) {

            console.error('GKST server error:', error);

            message.textContent =
                'Unable to contact GKST server. Please try again.';

        } finally {

            verifyButton.disabled = false;

        }
    },

    function (error) {

        console.error('MSG91 verification failed:', error);

        message.textContent =
            'OTP verification failed. Please check the OTP.';

        verifyButton.disabled = false;
    }
);


    });

});

// GKST Download Form Reset
document.addEventListener('DOMContentLoaded', function () {

    const resetButton = document.getElementById('resetDownloadFormButton');

    if (!resetButton) return;

    resetButton.addEventListener('click', async function () {

        document.getElementById('downloadName').value = '';
        document.getElementById('downloadPhone').value = '';
        document.getElementById('downloadEmail').value = '';
        document.getElementById('enteredOtp').value = '';

        document.getElementById('otpMethod').value = 'sms';

        document.getElementById('otpEntrySection').style.display = 'none';

        document.getElementById('otpMessage').textContent = '';

        document.getElementById('sendOtpButton').disabled = false;
        document.getElementById('verifyOtpButton').disabled = false;

        try {
            await fetch('reset-session.php', {
                method: 'POST',
                credentials: 'same-origin'
            });
        } catch (error) {
            console.error('Session reset failed:', error);
        }

    });

});

