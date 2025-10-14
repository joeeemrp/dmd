/**
 * Composable for scroll-triggered animations
 * Usage: const { animateOnScroll } = useScrollAnimation()
 */
export const useScrollAnimation = () => {
  const animateOnScroll = () => {
    if (process.client) {
      const observer = new IntersectionObserver(
        (entries) => {
          entries.forEach((entry) => {
            if (entry.isIntersecting) {
              entry.target.classList.add('visible')
            }
          })
        },
        {
          threshold: 0.1,
          rootMargin: '0px 0px -50px 0px',
        }
      )

      // Observe all elements with animate-on-scroll class
      const elements = document.querySelectorAll('.animate-on-scroll')
      elements.forEach((el) => observer.observe(el))

      // Cleanup
      return () => {
        elements.forEach((el) => observer.unobserve(el))
      }
    }
  }

  return {
    animateOnScroll,
  }
}

/**
 * Composable for smooth scrolling
 */
export const useSmoothScroll = () => {
  const scrollToElement = (elementId: string) => {
    if (process.client) {
      const element = document.getElementById(elementId)
      if (element) {
        element.scrollIntoView({
          behavior: 'smooth',
          block: 'start',
        })
      }
    }
  }

  const scrollToTop = () => {
    if (process.client) {
      window.scrollTo({
        top: 0,
        behavior: 'smooth',
      })
    }
  }

  return {
    scrollToElement,
    scrollToTop,
  }
}

/**
 * Composable for handling window resize
 */
export const useWindowSize = () => {
  const width = ref(0)
  const height = ref(0)

  const updateSize = () => {
    if (process.client) {
      width.value = window.innerWidth
      height.value = window.innerHeight
    }
  }

  onMounted(() => {
    updateSize()
    window.addEventListener('resize', updateSize)
  })

  onUnmounted(() => {
    if (process.client) {
      window.removeEventListener('resize', updateSize)
    }
  })

  const isMobile = computed(() => width.value < 768)
  const isTablet = computed(() => width.value >= 768 && width.value < 1024)
  const isDesktop = computed(() => width.value >= 1024)

  return {
    width,
    height,
    isMobile,
    isTablet,
    isDesktop,
  }
}
