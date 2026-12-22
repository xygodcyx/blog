// themes/neo-brutalism/source/js/image-zoom.js

;(function () {
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initImageZoom)
  } else {
    initImageZoom()
  }

  function initImageZoom() {
    const overlay = document.getElementById('imageZoomOverlay')
    const zoomedImg = document.getElementById('zoomedImage')
    const closeBtn = document.getElementById('imageZoomClose')
    const loading = document.getElementById('imageZoomLoading')
    const prevBtn = document.getElementById('prevImage')
    const nextBtn = document.getElementById('nextImage')
    const counter = document.getElementById('imageCounter')
    const caption = document.getElementById('imageCaption')
    const thumbnailNav =
      document.getElementById('thumbnailNav') ||
      document.querySelector('.thumbnail-nav')
    const thumbnailContainer = document.getElementById('thumbnailContainer')

    const rotateLeftBtn = document.getElementById('rotateLeftBtn')
    const rotateRightBtn = document.getElementById('rotateRightBtn')
    const zoomInBtn = document.getElementById('zoomInBtn')
    const zoomOutBtn = document.getElementById('zoomOutBtn')
    const zoomResetBtn = document.getElementById('zoomResetBtn')
    const locateBtn = document.getElementById('locateImageBtn')

    if (!overlay || !zoomedImg) return

    const images = Array.from(document.querySelectorAll('.article-text img'))
    if (images.length === 0) return

    const imageList = images.map((img) => {
      const fig = img.closest('figure')
      const figCap = fig ? fig.querySelector('figcaption') : null
      const capText =
        (figCap && figCap.textContent ? figCap.textContent.trim() : '') ||
        (img.getAttribute('alt') || '').trim()
      return {
        src: img.currentSrc || img.getAttribute('src') || img.src,
        alt: capText,
        element: img,
      }
    })

    const isSingle = imageList.length <= 1
    overlay.classList.toggle('single-image', isSingle)
    if (thumbnailNav) {
      thumbnailNav.classList.toggle('is-single', isSingle)
    }

    let currentIndex = 0
    let loadToken = 0
    const preloadedImages = new Map()

    // Transform state
    let scale = 1
    let translateX = 0
    let translateY = 0
    let rotation = 0
    let isDragging = false
    let dragStartX = 0
    let dragStartY = 0
    let startTranslateX = 0
    let startTranslateY = 0

    // Touch pinch state
    let initialDistance = 0
    let initialScale = 1
    let indicatorTimer = null

    const scaleIndicator = document.createElement('div')
    scaleIndicator.id = 'zoomScaleIndicator'
    scaleIndicator.className = 'zoom-scale-indicator'
    overlay.appendChild(scaleIndicator)

    function updateScaleIndicator(silent) {
      if (silent || !overlay.classList.contains('active')) return
      const normRot = ((rotation % 360) + 360) % 360
      const rotStr = normRot ? ` · ${normRot}°` : ''
      scaleIndicator.textContent = `${Math.round(scale * 100)}%${rotStr}`
      scaleIndicator.classList.add('show')
      clearTimeout(indicatorTimer)
      indicatorTimer = setTimeout(() => {
        scaleIndicator.classList.remove('show')
      }, 900)
    }

    zoomedImg.setAttribute('draggable', 'false')

    function applyTransform(silent) {
      zoomedImg.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale}) rotate(${rotation}deg)`
      updateScaleIndicator(silent)
    }

    function resetTransform(silent) {
      scale = 1
      translateX = 0
      translateY = 0
      rotation = 0
      zoomedImg.classList.remove('is-dragging')
      applyTransform(silent)
    }

    function clampScale(value) {
      return Math.min(10, Math.max(0.25, value))
    }

    function zoomTo(targetScale, focalX, focalY) {
      let nextScale = clampScale(targetScale)
      if (Math.abs(nextScale - 1) < 0.04) {
        nextScale = 1
      }
      if (nextScale === scale) {
        updateScaleIndicator(false)
        return
      }
      const ratio = nextScale / scale
      if (typeof focalX === 'number' && typeof focalY === 'number') {
        const cx = window.innerWidth / 2
        const cy = window.innerHeight / 2
        const ox = focalX - cx
        const oy = focalY - cy
        translateX = ox - (ox - translateX) * ratio
        translateY = oy - (oy - translateY) * ratio
      } else {
        translateX *= ratio
        translateY *= ratio
      }
      scale = nextScale
      applyTransform(false)
    }

    function rotateImage(delta) {
      rotation += delta
      applyTransform(false)
    }

    function zoomByFactor(factor) {
      zoomTo(scale * factor)
    }

    function locateAndClose() {
      const item = imageList[currentIndex]
      const targetImage = item && item.element
      closeZoom()
      if (targetImage) {
        requestAnimationFrame(() => {
          targetImage.scrollIntoView({
            behavior: 'smooth',
            block: 'center',
            inline: 'center',
          })
        })
      }
    }

    // Wheel zoom anywhere on overlay (except thumbnail horizontal scroller)
    overlay.addEventListener(
      'wheel',
      (e) => {
        if (!overlay.classList.contains('active')) return
        if (e.target.closest && e.target.closest('.thumbnail-nav')) return
        e.preventDefault()
        const factor = e.deltaY > 0 ? 1 / 1.15 : 1.15
        zoomTo(scale * factor, e.clientX, e.clientY)
      },
      { passive: false },
    )

    // Mouse drag panning (left button only)
    zoomedImg.addEventListener('mousedown', (e) => {
      if (e.button !== 0) return
      e.preventDefault()
      isDragging = true
      dragStartX = e.clientX
      dragStartY = e.clientY
      startTranslateX = translateX
      startTranslateY = translateY
      zoomedImg.classList.add('is-dragging')
    })

    window.addEventListener('mousemove', (e) => {
      if (!isDragging) return
      e.preventDefault()
      translateX = startTranslateX + (e.clientX - dragStartX)
      translateY = startTranslateY + (e.clientY - dragStartY)
      zoomedImg.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale}) rotate(${rotation}deg)`
    })

    function stopDragging() {
      if (!isDragging) return
      isDragging = false
      zoomedImg.classList.remove('is-dragging')
    }

    window.addEventListener('mouseup', stopDragging)
    window.addEventListener('blur', stopDragging)

    // Touch pan & pinch-to-zoom
    function getDistance(touches) {
      const dx = touches[0].clientX - touches[1].clientX
      const dy = touches[0].clientY - touches[1].clientY
      return Math.sqrt(dx * dx + dy * dy)
    }

    zoomedImg.addEventListener(
      'touchstart',
      (e) => {
        const touches = e.touches
        if (touches.length === 1) {
          isDragging = true
          dragStartX = touches[0].clientX
          dragStartY = touches[0].clientY
          startTranslateX = translateX
          startTranslateY = translateY
          zoomedImg.classList.add('is-dragging')
        } else if (touches.length === 2) {
          e.preventDefault()
          isDragging = false
          initialDistance = getDistance(touches)
          initialScale = scale
          zoomedImg.classList.add('is-dragging')
        }
      },
      { passive: false },
    )

    zoomedImg.addEventListener(
      'touchmove',
      (e) => {
        const touches = e.touches
        if (touches.length === 1 && isDragging) {
          e.preventDefault()
          translateX = startTranslateX + (touches[0].clientX - dragStartX)
          translateY = startTranslateY + (touches[0].clientY - dragStartY)
          zoomedImg.style.transform = `translate(${translateX}px, ${translateY}px) scale(${scale}) rotate(${rotation}deg)`
        } else if (touches.length === 2 && initialDistance > 0) {
          e.preventDefault()
          const currentDistance = getDistance(touches)
          scale = clampScale(initialScale * (currentDistance / initialDistance))
          applyTransform(false)
        }
      },
      { passive: false },
    )

    zoomedImg.addEventListener('touchend', (e) => {
      if (e.touches.length === 0) {
        isDragging = false
        initialDistance = 0
        zoomedImg.classList.remove('is-dragging')
      } else if (e.touches.length === 1) {
        isDragging = true
        dragStartX = e.touches[0].clientX
        dragStartY = e.touches[0].clientY
        startTranslateX = translateX
        startTranslateY = translateY
        initialDistance = 0
      }
    })

    // Thumbnails
    function generateThumbnails() {
      if (!thumbnailContainer || isSingle) return
      thumbnailContainer.innerHTML = ''
      imageList.forEach((img, index) => {
        const thumb = document.createElement('img')
        thumb.src = img.src
        thumb.alt = img.alt || `图片 ${index + 1}`
        thumb.loading = 'lazy'
        thumb.className =
          'thumbnail' + (index === currentIndex ? ' active' : '')
        thumb.addEventListener('click', (e) => {
          e.stopPropagation()
          showImage(index)
        })
        thumbnailContainer.appendChild(thumb)
      })
    }

    function preloadImage(index) {
      if (index < 0 || index >= imageList.length) return
      if (preloadedImages.has(index)) return
      const img = new Image()
      img.src = imageList[index].src
      preloadedImages.set(index, img)
    }

    function preloadAdjacent(index) {
      preloadImage(index - 1)
      preloadImage(index)
      preloadImage(index + 1)
    }

    function showImage(index) {
      if (index < 0 || index >= imageList.length) return

      currentIndex = index
      const token = ++loadToken
      const imgData = imageList[currentIndex]

      resetTransform(true)

      if (loading) loading.style.display = 'block'
      zoomedImg.style.opacity = '0.45'
      zoomedImg.src = imgData.src
      zoomedImg.alt = imgData.alt || '图片预览'
      if (caption) caption.textContent = imgData.alt || ''

      const tempImg = new Image()
      let settled = false
      const finishLoad = (failed) => {
        if (settled || token !== loadToken) return
        settled = true
        if (loading) loading.style.display = 'none'
        zoomedImg.style.opacity = '1'
        if (failed && caption) {
          caption.textContent = (imgData.alt || '图片') + ' (加载失败)'
        } else {
          preloadAdjacent(currentIndex)
        }
      }

      tempImg.onload = () => finishLoad(false)
      tempImg.onerror = () => finishLoad(true)
      tempImg.src = imgData.src
      if (tempImg.complete && tempImg.naturalWidth > 0) {
        finishLoad(false)
      }

      updateUI()

      if (thumbnailContainer && thumbnailContainer.children[currentIndex]) {
        thumbnailContainer.children[currentIndex].scrollIntoView({
          behavior: 'smooth',
          block: 'nearest',
          inline: 'center',
        })
      }
    }

    function updateUI() {
      if (counter) {
        counter.textContent = `${currentIndex + 1} / ${imageList.length}`
      }
      if (prevBtn) prevBtn.disabled = currentIndex === 0
      if (nextBtn) nextBtn.disabled = currentIndex === imageList.length - 1

      if (thumbnailContainer) {
        Array.from(thumbnailContainer.children).forEach((thumb, idx) => {
          thumb.classList.toggle('active', idx === currentIndex)
        })
      }
    }

    function nextImage() {
      if (currentIndex < imageList.length - 1) {
        showImage(currentIndex + 1)
      }
    }

    function prevImage() {
      if (currentIndex > 0) {
        showImage(currentIndex - 1)
      }
    }

    function openZoom(index) {
      currentIndex = index
      if (thumbnailContainer && thumbnailContainer.children.length === 0) {
        generateThumbnails()
      }
      overlay.classList.add('active')
      document.body.style.overflow = 'hidden'
      showImage(currentIndex)
    }

    function closeZoom() {
      overlay.classList.remove('active')
      document.body.style.overflow = ''
      stopDragging()
      clearTimeout(indicatorTimer)
      scaleIndicator.classList.remove('show')

      setTimeout(() => {
        if (!overlay.classList.contains('active')) {
          zoomedImg.removeAttribute('src')
          zoomedImg.alt = ''
          resetTransform(true)
        }
      }, 200)
    }

    // Bind article images
    images.forEach((img, index) => {
      img.addEventListener('click', (e) => {
        e.preventDefault()
        e.stopPropagation()
        openZoom(index)
      })
    })

    // Action Bar & Navigation Button Listeners
    if (closeBtn) {
      closeBtn.addEventListener('click', (e) => {
        e.stopPropagation()
        closeZoom()
      })
    }

    if (rotateLeftBtn) {
      rotateLeftBtn.addEventListener('click', (e) => {
        e.stopPropagation()
        rotateImage(-90)
      })
    }

    if (rotateRightBtn) {
      rotateRightBtn.addEventListener('click', (e) => {
        e.stopPropagation()
        rotateImage(90)
      })
    }

    if (zoomInBtn) {
      zoomInBtn.addEventListener('click', (e) => {
        e.stopPropagation()
        zoomByFactor(1.3)
      })
    }

    if (zoomOutBtn) {
      zoomOutBtn.addEventListener('click', (e) => {
        e.stopPropagation()
        zoomByFactor(1 / 1.3)
      })
    }

    if (zoomResetBtn) {
      zoomResetBtn.addEventListener('click', (e) => {
        e.stopPropagation()
        resetTransform(false)
      })
    }

    if (locateBtn) {
      locateBtn.addEventListener('click', (e) => {
        e.stopPropagation()
        locateAndClose()
      })
    }

    if (prevBtn) {
      prevBtn.addEventListener('click', (e) => {
        e.stopPropagation()
        prevImage()
      })
    }

    if (nextBtn) {
      nextBtn.addEventListener('click', (e) => {
        e.stopPropagation()
        nextImage()
      })
    }

    zoomedImg.addEventListener('dblclick', (e) => {
      e.stopPropagation()
      locateAndClose()
    })

    // Keyboard Shortcuts
    document.addEventListener('keydown', (e) => {
      if (!overlay.classList.contains('active')) return

      switch (e.key) {
        case 'Escape':
          e.preventDefault()
          e.stopImmediatePropagation()
          closeZoom()
          break
        case 'ArrowLeft':
          e.preventDefault()
          prevImage()
          break
        case 'ArrowRight':
          e.preventDefault()
          nextImage()
          break
        case '+':
        case '=':
          e.preventDefault()
          zoomByFactor(1.3)
          break
        case '-':
        case '_':
          e.preventDefault()
          zoomByFactor(1 / 1.3)
          break
        case '0':
        case 'r':
        case 'R':
          e.preventDefault()
          resetTransform(false)
          break
        case '[':
        case '{':
          e.preventDefault()
          rotateImage(-90)
          break
        case ']':
        case '}':
          e.preventDefault()
          rotateImage(90)
          break
        case 'Enter':
          if (document.activeElement && document.activeElement.tagName === 'BUTTON') {
            return
          }
          e.preventDefault()
          locateAndClose()
          break
        case 'Home':
          e.preventDefault()
          if (imageList.length > 0) showImage(0)
          break
        case 'End':
          e.preventDefault()
          if (imageList.length > 0) showImage(imageList.length - 1)
          break
      }
    })
  }
})()
