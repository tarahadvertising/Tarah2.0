import 'bootstrap/dist/js/bootstrap.bundle.min.js'

import $ from 'jquery'

import AOS from 'aos'
import 'aos/dist/aos.css'

import 'hover.css/css/hover-min.css'

// Test import of an asset
import tarah_logo from '@/images/tarah_logo.svg'

// Test import of styles
import '@/styles/index.scss'

// Slider
import Swiper from 'swiper/bundle'
import 'swiper/css/bundle'

import tippy from 'tippy.js'
import 'tippy.js/dist/tippy.css'
import 'tippy.js/animations/scale.css'

// Appending to the DOM
const logo = document.createElement('img')
logo.src = tarah_logo

const app = document.querySelector('#logo')
app.append(logo)

AOS.init({
  // Global settings:
  disable: false, // accepts following values: 'phone', 'tablet', 'mobile', boolean, expression or function
  startEvent: 'DOMContentLoaded', // name of the event dispatched on the document, that AOS should initialize on
  initClassName: 'aos-init', // class applied after initialization
  animatedClassName: 'aos-animate', // class applied on animation
  useClassNames: false, // if true, will add content of `data-aos` as classes on scroll
  disableMutationObserver: false, // disables automatic mutations' detections (advanced)
  debounceDelay: 50, // the delay on debounce used while resizing window (advanced)
  throttleDelay: 99, // the delay on throttle used while scrolling the page (advanced)

  // Settings that can be overridden on per-element basis, by `data-aos-*` attributes:
  offset: 120, // offset (in px) from the original trigger point
  delay: 0, // values from 0 to 3000, with step 50ms
  duration: 700, // values from 0 to 3000, with step 50ms
  easing: 'ease', // default easing for AOS animations
  once: false, // whether animation should happen only once - while scrolling down
  mirror: false, // whether elements should animate out while scrolling past them
  anchorPlacement: 'top-bottom', // defines which position of the element regarding to window should trigger the animation
})

document.addEventListener('DOMContentLoaded', function () {
  window.addEventListener('scroll', function () {
    if (window.scrollY > 50) {
      document.getElementById('header').classList.add('fixed-top')
      // add padding top to show content behind navbar
    } else {
      document.getElementById('header').classList.remove('fixed-top')
      // remove padding top from body
      document.body.style.paddingTop = '0'
    }
  })
})

document.onreadystatechange = function () {
  var state = document.readyState
  if (state == 'interactive') {
    document.getElementById('contents').style.visibility = 'hidden'
  } else if (state == 'complete') {
    setTimeout(function () {
      document.getElementById('interactive')
      document.getElementById('loader').style.visibility = 'hidden'
      document.getElementById('contents').style.visibility = 'visible'
    }, 1000)
  }
}

// Banner slider starts here

var menu = []
jQuery('.swiper-slide').each(function (index) {
  menu.push(jQuery(this).find('.slide-inner').attr('data-text'))
})
var interleaveOffset = 0.5
var swiperOptions = {
  loop: true,
  speed: 1000,
  parallax: true,
  autoplay: {
    delay: 6500,
    disableOnInteraction: false,
  },
  watchSlidesProgress: true,
  pagination: {
    el: '.swiper-pagination',
    clickable: true,
  },

  navigation: {
    nextEl: '.swiper-button-next',
    prevEl: '.swiper-button-prev',
  },

  on: {
    progress: function () {
      var swiper = this
      for (var i = 0; i < swiper.slides.length; i++) {
        var slideProgress = swiper.slides[i].progress
        var innerOffset = swiper.width * interleaveOffset
        var innerTranslate = slideProgress * innerOffset
        swiper.slides[i].querySelector('.slide-inner').style.transform =
          'translate3d(' + innerTranslate + 'px, 0, 0)'
      }
    },

    touchStart: function () {
      var swiper = this
      for (var i = 0; i < swiper.slides.length; i++) {
        swiper.slides[i].style.transition = ''
      }
    },

    setTransition: function (speed) {
      var swiper = this
      for (var i = 0; i < swiper.slides.length; i++) {
        swiper.slides[i].style.transition = speed + 'ms'
        swiper.slides[i].querySelector('.slide-inner').style.transition = speed + 'ms'
      }
    },
  },
}

var swiper = new Swiper('.swiper-container', swiperOptions)

var sliderBgSetting = $('.slide-bg-image')
sliderBgSetting.each(function (indx) {
  if ($(this).attr('data-background')) {
    $(this).css('background-image', 'url(' + $(this).data('background') + ')')
  }
})

// Banner slider ends here

history.scrollRestoration = 'manual'

$(window).on('beforeunload', function () {
  $(window).scrollTop(0)
})

document.addEventListener('DOMContentLoaded', function () {
  const toggler = document.querySelector('.navbar-toggler')
  const icon = toggler.querySelector('.navbar-toggler-icon')

  toggler.addEventListener('click', function () {
    if (toggler.getAttribute('aria-expanded') === 'true') {
      icon.style.backgroundImage = "url('/public/images/close.svg')"
    } else {
      icon.style.backgroundImage = "url('/public/images/open.svg')"
    }
  })
})

tippy('#call', {
  content: 'Call Us',
  arrow: true,
  theme: 'tomato',
  animation: 'scale',
  placement: 'bottom',
})

tippy('#whatsapp', {
  content: 'WhatsApp',
  arrow: true,
  theme: 'tomato',
  animation: 'scale',
  placement: 'bottom',
})

tippy('#downloadProfile', {
  content: 'Download Brochure',
  arrow: true,
  theme: 'tomato',
  animation: 'scale',
  placement: 'bottom',
})

// Check if we're on mobile
function isMobile() {
  return window.innerWidth <= 768
}

// Mobile WhatsApp toggle functionality
document.addEventListener('DOMContentLoaded', function () {
  const whatsappMain = document.getElementById('whatsapp-main')
  const mobileActions = document.getElementById('mobileActions')

  if (whatsappMain && mobileActions) {
    // Handle WhatsApp button click on mobile
    whatsappMain.addEventListener('click', function (e) {
      if (isMobile()) {
        e.preventDefault()
        mobileActions.classList.toggle('show')
      }
    })
    // Close mobile actions when clicking outside
    document.addEventListener('click', function (e) {
      if (isMobile() && !whatsappMain.contains(e.target) && !mobileActions.contains(e.target)) {
        mobileActions.classList.remove('show')
      }
    })

    // Handle window resize
    window.addEventListener('resize', function () {
      if (!isMobile()) {
        mobileActions.classList.remove('show')
      }
    })
  }
  // Mobile Contact Popup functionality
  const mobileContactBtn = document.getElementById('mobileContactBtn')
  const mobileContactPopup = document.getElementById('mobileContactPopup')
  const mobileContactOverlay = document.getElementById('mobileContactOverlay')
  const closeContactPopup = document.getElementById('closeContactPopup')

  // Function to close popup
  function closeContactPopupFn() {
    if (mobileContactPopup && mobileContactOverlay) {
      mobileContactPopup.classList.remove('show')
      mobileContactOverlay.classList.remove('show')
      // Restore body scroll
      document.body.style.overflow = ''
    }
  }
  if (mobileContactBtn && mobileContactPopup && mobileContactOverlay) {
    // Open popup when Contact Us button is clicked
    mobileContactBtn.addEventListener('click', function () {
      mobileContactPopup.classList.add('show')
      mobileContactOverlay.classList.add('show')
      // Prevent body scroll when popup is open
      document.body.style.overflow = 'hidden'
    })

    // Close popup when close button is clicked
    closeContactPopup.addEventListener('click', function () {
      closeContactPopupFn()
    })

    // Close popup when overlay is clicked
    mobileContactOverlay.addEventListener('click', function () {
      closeContactPopupFn()
    })

    // Handle tel: links - close popup and allow call
    const callLinks = mobileContactPopup.querySelectorAll('a[href^="tel:"]')
    callLinks.forEach(function (link) {
      link.addEventListener('click', function (e) {
        // Close the popup immediately
        closeContactPopupFn()
        // Allow the tel: link to work normally
        // No preventDefault - let the browser handle the tel: protocol
      })
    })

    // Close popup when Escape key is pressed
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && mobileContactPopup.classList.contains('show')) {
        closeContactPopupFn()
      }
    })

    // Handle window resize - close popup on desktop
    window.addEventListener('resize', function () {
      if (!isMobile() && mobileContactPopup.classList.contains('show')) {
        closeContactPopupFn()
      }
    })
  }
})
