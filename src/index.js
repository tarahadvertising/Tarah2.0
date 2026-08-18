import 'bootstrap/dist/js/bootstrap.bundle.min.js'

import $ from 'jquery'

import AOS from 'aos'
import 'aos/dist/aos.css'

import 'hover.css/css/hover-min.css'

// Test import of an asset
import tarah_logo from '@/images/tarah_logo.svg'

// Test import of styles
import '@/styles/index.scss'

// Import HTML components
import headerHTML from './components/header.html'
import footerHTML from './components/footer.html'

// Slider
import Swiper from 'swiper/bundle'
import 'swiper/css/bundle'

import tippy from 'tippy.js'
import 'tippy.js/dist/tippy.css'
import 'tippy.js/animations/scale.css'

// Appending to the DOM - will be handled after DOM is ready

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
  // Inject header and footer components
  const headerComponent = document.getElementById('header-component')
  const footerComponent = document.getElementById('footer-component')

  if (headerComponent) {
    headerComponent.innerHTML = headerHTML
  }

  if (footerComponent) {
    footerComponent.innerHTML = footerHTML
  }
  // Appending logo to DOM only if element exists and is empty (for main template page)
  const logoElement = document.querySelector('#logo')
  if (logoElement && logoElement.children.length === 0) {
    const logo = document.createElement('img')
    logo.src = tarah_logo
    logoElement.append(logo)
  }

  // Scroll functionality - defensive programming
  window.addEventListener('scroll', function () {
    const header = document.getElementById('header')
    if (header) {
      if (window.scrollY > 50) {
        header.classList.add('fixed-top')
        // add padding top to show content behind navbar
      } else {
        header.classList.remove('fixed-top')
        // remove padding top from body
        document.body.style.paddingTop = '0'
      }
    }
  })
})

function hidePageLoader() {
  const loader = document.getElementById('loader')
  const contents = document.getElementById('contents')
  if (loader) {
    loader.classList.add('is-hidden')
    setTimeout(function () {
      loader.style.display = 'none'
    }, 450)
  }
  if (contents) {
    contents.style.opacity = '1'
  }
}

function schedulePageLoaderHide() {
  setTimeout(hidePageLoader, 500)
}

if (document.readyState === 'complete') {
  // Bundle executed after the page already finished loading (e.g. cached/deferred)
  schedulePageLoaderHide()
} else {
  window.addEventListener('load', schedulePageLoaderHide)
}

// Safety net: never let the loader stay stuck if the load event is missed
setTimeout(hidePageLoader, 5000)

// Banner slider starts here - only initialize if swiper elements exist
if (jQuery('.swiper-slide').length > 0) {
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
}

history.scrollRestoration = 'manual'

$(window).on('beforeunload', function () {
  $(window).scrollTop(0)
})

document.addEventListener('DOMContentLoaded', function () {
  const toggler = document.querySelector('.navbar-toggler')
  if (!toggler) return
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

// ================================================================
// WORKS PAGE FUNCTIONALITY
// ================================================================

// NOTE: worksProjectData is legacy data from the previous modal-based design.
// Kept here for reference / future case-study pages. Currently unused.
// eslint-disable-next-line no-unused-vars
var worksProjectData = {
  1: {
    image: '/public/images/works/project-1.webp',
    category: 'Branding',
    title: 'Emirates Corporate Identity',
    client: 'Emirates Group',
    industry: 'Aviation & Hospitality',
    services: 'Logo, Stationery, Signage, Digital Assets',
    duration: '3 Months',
    description:
      "A complete brand identity overhaul for one of the UAE's most prestigious corporations. We developed a cohesive visual language spanning logo refinement, premium stationery suite, environmental signage system, and a comprehensive digital asset library — ensuring consistency across every touchpoint.",
    stats: [
      { target: 150, suffix: '%', label: 'Brand Visibility' },
      { target: 80, suffix: '%', label: 'Customer Engagement' },
      { target: 12, suffix: '+', label: 'Deliverables' },
    ],
  },
  2: {
    image: '/public/images/works/project-2.webp',
    category: 'Web Design',
    title: 'Luxury Real Estate Platform',
    client: 'Luxe Properties',
    industry: 'Real Estate',
    services: 'UI/UX Design, Development, SEO',
    duration: '2 Months',
    description:
      'A high-converting real estate platform featuring virtual property tours, advanced search filters, and a premium user interface. The responsive design delivers a seamless experience across all devices, driving a significant increase in online enquiries.',
    stats: [
      { target: 200, suffix: '%', label: 'Online Enquiries' },
      { target: 95, suffix: '%', label: 'Mobile Score' },
      { target: 15, suffix: '+', label: 'Pages Designed' },
    ],
  },
  3: {
    image: '/public/images/works/project-3.webp',
    category: 'Signage',
    title: 'Dubai Mall Signage',
    client: 'Emaar Malls',
    industry: 'Retail & Hospitality',
    services: 'LED Signage, 3D Letters, Wayfinding',
    duration: '6 Weeks',
    description:
      'Premium LED and 3D signage installation for a flagship retail destination. The project included illuminated channel letters, digital directories, and a comprehensive wayfinding system designed to enhance the visitor experience.',
    stats: [
      { target: 50, suffix: '+', label: 'Signs Installed' },
      { target: 100, suffix: '%', label: 'Client Satisfaction' },
      { target: 3, suffix: '', label: 'Floors Covered' },
    ],
  },
  4: {
    image: '/public/images/works/project-4.webp',
    category: 'NFC Solutions',
    title: 'Smart NFC Business Cards',
    client: 'TechVentures Consulting',
    industry: 'Technology',
    services: 'NFC Cards, Digital Profiles, Programming',
    duration: '3 Weeks',
    description:
      'Custom NFC-enabled business cards with integrated digital profiles for a leading consultancy firm. Each card allows instant sharing of contact details, portfolio links, and social media with a single tap — no app required.',
    stats: [
      { target: 500, suffix: '+', label: 'Cards Produced' },
      { target: 90, suffix: '%', label: 'Tap Success Rate' },
      { target: 8, suffix: '', label: 'Custom Designs' },
    ],
  },
  5: {
    image: '/public/images/works/project-5.webp',
    category: 'Digital Marketing',
    title: 'Social Media Campaign',
    client: 'Flavour House F&B',
    industry: 'Food & Beverage',
    services: 'Social Media, Content, Paid Ads',
    duration: '4 Months',
    description:
      'A 360-degree social media strategy and content creation campaign for a major F&B brand launch. We managed Instagram, TikTok, and Facebook with daily content, influencer collaborations, and targeted paid advertising that drove footfall and online orders.',
    stats: [
      { target: 300, suffix: '%', label: 'Follower Growth' },
      { target: 5, suffix: 'M', label: 'Impressions' },
      { target: 45, suffix: '%', label: 'Engagement Rate' },
    ],
  },
  6: {
    image: '/public/images/works/project-6.webp',
    category: 'Printing',
    title: 'Premium Print Collateral',
    client: 'Royal Hospitality Group',
    industry: 'Hospitality',
    services: 'Brochures, Catalogues, Packaging',
    duration: '5 Weeks',
    description:
      "Luxury print collateral for a prestigious hospitality group, including spot-UV brochures, hardcover catalogues, and bespoke packaging. Every piece was designed to reflect the client's premium positioning with meticulous attention to paper stocks and finishing.",
    stats: [
      { target: 10, suffix: 'K', label: 'Pieces Printed' },
      { target: 100, suffix: '%', label: 'On-Time Delivery' },
      { target: 6, suffix: '+', label: 'Print Types' },
    ],
  },
  7: {
    image: '/public/images/works/project-7.webp',
    category: 'Vehicle Branding',
    title: 'Fleet Branding',
    client: 'SwiftLog Logistics',
    industry: 'Logistics & Transport',
    services: 'Vehicle Wraps, Design, Installation',
    duration: '4 Weeks',
    description:
      'Full fleet wrap design and installation for a logistics company operating across the UAE. The bold, eye-catching designs transformed 25+ vehicles into mobile billboards, significantly increasing brand awareness along major highways.',
    stats: [
      { target: 25, suffix: '+', label: 'Vehicles Wrapped' },
      { target: 1, suffix: 'M', label: 'Daily Views' },
      { target: 100, suffix: '%', label: 'Coverage' },
    ],
  },
  8: {
    image: '/public/images/works/project-8.webp',
    category: 'Branding',
    title: 'Restaurant Brand Identity',
    client: 'La Maison Restaurant',
    industry: 'Food & Beverage',
    services: 'Logo, Menu, Interior Graphics, Packaging',
    duration: '2 Months',
    description:
      'End-to-end brand identity for a fine-dining restaurant. From the logo and typography to menu design, interior wall graphics, and takeaway packaging — every element was crafted to create an immersive brand experience.',
    stats: [
      { target: 120, suffix: '%', label: 'Brand Recognition' },
      { target: 15, suffix: '+', label: 'Deliverables' },
      { target: 100, suffix: '%', label: 'Client Satisfaction' },
    ],
  },
  9: {
    image: '/public/images/works/project-9.webp',
    category: 'Web Design',
    title: 'E-Commerce Platform',
    client: 'Urban Style Fashion',
    industry: 'Fashion & Retail',
    services: 'UI/UX, E-Commerce Dev, Payment Integration',
    duration: '3 Months',
    description:
      'A modern e-commerce platform with seamless checkout flow, mobile-first responsive design, and integrated payment gateways. The site features advanced product filtering, wishlist functionality, and a loyalty programme dashboard.',
    stats: [
      { target: 180, suffix: '%', label: 'Sales Increase' },
      { target: 60, suffix: '%', label: 'Cart Conversion' },
      { target: 200, suffix: '+', label: 'Products Listed' },
    ],
  },
  10: {
    image: '/public/images/works/project-10.webp',
    category: 'Signage',
    title: 'Corporate Office Signage',
    client: 'GlobalTech HQ',
    industry: 'Technology',
    services: 'Interior Signage, Wayfinding, Reception',
    duration: '5 Weeks',
    description:
      'A comprehensive interior and exterior signage system for a multinational corporate headquarters. The project included an illuminated reception feature wall, floor-by-floor wayfinding, room identification, and parking signage.',
    stats: [
      { target: 80, suffix: '+', label: 'Signs Installed' },
      { target: 5, suffix: '', label: 'Floors Branded' },
      { target: 100, suffix: '%', label: 'On Budget' },
    ],
  },
  11: {
    image: '/public/images/works/project-11.webp',
    category: 'Digital Marketing',
    title: 'Brand Launch Campaign',
    client: 'Aura Luxury Fashion',
    industry: 'Fashion & Lifestyle',
    services: 'Strategy, Social Media, PR, Events',
    duration: '3 Months',
    description:
      'A multi-channel digital campaign for a luxury fashion brand entering the UAE market. We orchestrated a pre-launch teaser campaign, influencer partnerships, a VIP launch event, and sustained social media activity to build hype and drive sales.',
    stats: [
      { target: 2, suffix: 'M', label: 'People Reached' },
      { target: 150, suffix: '%', label: 'Sales Target Hit' },
      { target: 20, suffix: '+', label: 'Media Mentions' },
    ],
  },
  12: {
    image: '/public/images/works/project-12.webp',
    category: 'NFC Solutions',
    title: 'NFC Event Solution',
    client: 'Dubai Tech Summit',
    industry: 'Events & Conferences',
    services: 'NFC Badges, Check-In System, Analytics',
    duration: '6 Weeks',
    description:
      'A contactless check-in and networking system for a major tech conference with 2000+ attendees. NFC-enabled badges allowed instant registration, session tracking, and digital business card exchange, streamlining the entire event experience.',
    stats: [
      { target: 2000, suffix: '+', label: 'Attendees' },
      { target: 95, suffix: '%', label: 'Check-In Speed' },
      { target: 10, suffix: 'K', label: 'NFC Taps' },
    ],
  },
}

document.addEventListener('DOMContentLoaded', function () {
  var gridContainer = document.getElementById('worksGridContainer')
  if (!gridContainer) return

  // --- Portfolio Filter ---
  var filterBtns = document.querySelectorAll('.works-filter__btn')
  var cards = document.querySelectorAll('.works-card')
  var visibleCountEl = document.getElementById('worksVisibleCount')
  var emptyState = document.getElementById('worksEmpty')

  function updateVisibleCount() {
    var visible = 0
    cards.forEach(function (card) {
      if (!card.classList.contains('is-hidden')) visible++
    })
    if (visibleCountEl) visibleCountEl.textContent = visible
    if (emptyState) {
      if (visible === 0) emptyState.removeAttribute('hidden')
      else emptyState.setAttribute('hidden', '')
    }
  }

  if (filterBtns.length > 0 && cards.length > 0) {
    filterBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        filterBtns.forEach(function (b) {
          b.classList.remove('is-active')
        })
        btn.classList.add('is-active')

        var filter = btn.getAttribute('data-filter')

        cards.forEach(function (card, idx) {
          if (filter === 'all' || card.getAttribute('data-category') === filter) {
            card.classList.remove('is-hidden')
            card.style.animation = 'none'
            // Force reflow to restart animation
            // eslint-disable-next-line no-unused-expressions
            card.offsetHeight
            card.style.animation =
              'worksCardIn 0.45s cubic-bezier(0.2, 0.7, 0.2, 1) ' + idx * 35 + 'ms both'
          } else {
            card.classList.add('is-hidden')
          }
        })

        updateVisibleCount()

        if (typeof AOS !== 'undefined') {
          setTimeout(function () {
            AOS.refresh()
          }, 200)
        }
      })
    })
  }

  // --- Sticky filter shadow on scroll ---
  var filterEl = document.querySelector('.works-filter')
  if (filterEl && 'IntersectionObserver' in window) {
    // Sentinel to detect when filter section starts sticking
    var sentinel = document.createElement('div')
    sentinel.style.cssText = 'position:absolute;top:0;height:1px;width:1px;'
    filterEl.style.position = 'sticky'
    var parent = filterEl.parentNode
    parent.insertBefore(sentinel, filterEl)

    var stickyObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (!entry.isIntersecting) {
            filterEl.classList.add('is-stuck')
          } else {
            filterEl.classList.remove('is-stuck')
          }
        })
      },
      { threshold: [0] }
    )
    stickyObserver.observe(sentinel)
  }

  // --- Stat counters (intro stats + spotlight metrics) ---
  var counters = document.querySelectorAll('.works-intro__stat-num, .works-spotlight__metric-num')
  if (counters.length && 'IntersectionObserver' in window) {
    var counterObserver = new IntersectionObserver(
      function (entries) {
        entries.forEach(function (entry) {
          if (entry.isIntersecting && !entry.target.dataset.animated) {
            entry.target.dataset.animated = '1'
            animateCounter(entry.target)
            counterObserver.unobserve(entry.target)
          }
        })
      },
      { threshold: 0.4 }
    )
    counters.forEach(function (el) {
      counterObserver.observe(el)
    })
  }
})

// Smooth counter animation (used by works stats + spotlight metrics)
function animateCounter(counter) {
  var target = parseInt(counter.getAttribute('data-target'), 10) || 0
  var duration = 1600
  var startTime = null

  function step(timestamp) {
    if (!startTime) startTime = timestamp
    var progress = Math.min((timestamp - startTime) / duration, 1)
    var eased = 1 - Math.pow(1 - progress, 3)
    counter.textContent = Math.floor(eased * target)
    if (progress < 1) {
      requestAnimationFrame(step)
    } else {
      counter.textContent = target
    }
  }

  requestAnimationFrame(step)
}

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
