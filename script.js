document.addEventListener("DOMContentLoaded", () => {
  const slides = document.querySelectorAll(".slide")
  const prevBtn = document.getElementById("prevBtn")
  const nextBtn = document.getElementById("nextBtn")
  const currentSlideEl = document.getElementById("currentSlide")
  const totalSlidesEl = document.getElementById("totalSlides")
  const progressEl = document.getElementById("progress")

  let currentSlide = 0
  const totalSlides = slides.length

  // Initialize
  totalSlidesEl.textContent = totalSlides
  updateSlide()

  // Navigation buttons
  prevBtn.addEventListener("click", () => goToSlide(currentSlide - 1))
  nextBtn.addEventListener("click", () => goToSlide(currentSlide + 1))

  // Keyboard navigation
  document.addEventListener("keydown", (e) => {
    if (e.key === "ArrowRight" || e.key === " ") {
      e.preventDefault()
      goToSlide(currentSlide + 1)
    } else if (e.key === "ArrowLeft") {
      e.preventDefault()
      goToSlide(currentSlide - 1)
    }
  })

  // Touch/swipe support
  let touchStartX = 0
  let touchEndX = 0

  document.addEventListener("touchstart", (e) => {
    touchStartX = e.changedTouches[0].screenX
  })

  document.addEventListener("touchend", (e) => {
    touchEndX = e.changedTouches[0].screenX
    handleSwipe()
  })

  function handleSwipe() {
    const swipeThreshold = 50
    const diff = touchStartX - touchEndX

    if (Math.abs(diff) > swipeThreshold) {
      if (diff > 0) {
        goToSlide(currentSlide + 1) // Swipe left - next
      } else {
        goToSlide(currentSlide - 1) // Swipe right - prev
      }
    }
  }

  function goToSlide(index) {
    if (index < 0 || index >= totalSlides) return

    const direction = index > currentSlide ? 1 : -1

    // Update classes for 3D transition
    slides.forEach((slide, i) => {
      slide.classList.remove("active", "prev")

      if (i === index) {
        slide.classList.add("active")
      } else if (i < index) {
        slide.classList.add("prev")
      }
    })

    currentSlide = index
    updateSlide()
  }

  function updateSlide() {
    // Update counter
    currentSlideEl.textContent = currentSlide + 1

    // Update progress bar
    const progress = ((currentSlide + 1) / totalSlides) * 100
    progressEl.style.width = `${progress}%`

    // Update button states
    prevBtn.disabled = currentSlide === 0
    nextBtn.disabled = currentSlide === totalSlides - 1

    // Set initial active class
    slides.forEach((slide, i) => {
      if (i === currentSlide) {
        slide.classList.add("active")
      } else if (i < currentSlide) {
        slide.classList.add("prev")
      } else {
        slide.classList.remove("active", "prev")
      }
    })
  }
})
