// themes/neo-brutalism/source/js/nb-main.js
// Unified interactive behaviors: featured toggle, font size, immersive mode,
// reading progress, live TOC active state, code language label + SVG copy button,
// back-to-top, and static comment form feedback.

;(function () {
  // 1. Featured Story Expand / Collapse
  window.toggleFeatured = function () {
    const body = document.getElementById('featured-body')
    const btn = document.getElementById('featured-toggle-btn')
    if (!body || !btn) return
    const expanded = body.classList.toggle('expanded')
    const span = btn.querySelector('span')
    if (span) span.textContent = expanded ? '收起预览' : '展开预览'
    const svg = btn.querySelector('svg')
    if (svg) svg.style.transform = expanded ? 'rotate(180deg)' : ''
  }

  // 2. Font Size Switcher (persisted)
  const fontSizes = ['font-small', 'font-medium', 'font-large']
  const fontLabels = ['小', '中', '大']
  let currentSize = parseInt(localStorage.getItem('nb-font-size') || '1', 10)
  if (Number.isNaN(currentSize) || currentSize < 0 || currentSize > 2) currentSize = 1

  function applyFontSize(index) {
    const body = document.querySelector('.article-body')
    if (!body) return
    fontSizes.forEach((cls) => body.classList.remove(cls))
    body.classList.add(fontSizes[index])
    const label = document.getElementById('font-size-label')
    if (label) label.textContent = fontLabels[index]
    localStorage.setItem('nb-font-size', String(index))
  }

  window.toggleFontSize = function () {
    currentSize = (currentSize + 1) % fontSizes.length
    applyFontSize(currentSize)
  }

  document.addEventListener('DOMContentLoaded', function () {
    applyFontSize(currentSize)

    // 1b. Only show featured fade mask & expand button if content actually overflows
    const featuredBody = document.getElementById('featured-body')
    const featuredBtn = document.getElementById('featured-toggle-btn')
    if (featuredBody) {
      const checkFeaturedOverflow = () => {
        const overflows = featuredBody.scrollHeight > featuredBody.clientHeight + 8
        featuredBody.classList.toggle('has-overflow', overflows)
        if (featuredBtn && !featuredBody.classList.contains('expanded')) {
          featuredBtn.style.display = overflows ? '' : 'none'
        }
      }
      checkFeaturedOverflow()
      window.addEventListener('resize', checkFeaturedOverflow, { passive: true })
    }

    // 3. Immersive Mode State + Escape Shortcut
    const immersiveCheckbox = document.getElementById('immersive-toggle')
    if (immersiveCheckbox) {
      if (localStorage.getItem('nb-immersive-mode') === 'true') {
        immersiveCheckbox.checked = true
      }
      immersiveCheckbox.addEventListener('change', function () {
        localStorage.setItem('nb-immersive-mode', String(this.checked))
      })
      document.addEventListener('keydown', function (e) {
        const zoomOverlay = document.getElementById('imageZoomOverlay')
        if (zoomOverlay && zoomOverlay.classList.contains('active')) return
        if (e.key === 'Escape' && immersiveCheckbox.checked) {
          immersiveCheckbox.checked = false
          localStorage.setItem('nb-immersive-mode', 'false')
        }
      })
    }

    // 4. Code Blocks: Language Header + Custom SVG Copy Button
    const copySvg =
      '<svg class="nb-icon" viewBox="0 0 24 24" aria-hidden="true"><rect x="8" y="8" width="12" height="12" fill="none" stroke="currentColor" stroke-width="2.2"/><polyline points="16,8 16,4 4,4 4,16 8,16" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="miter"/></svg>'
    const checkSvg =
      '<svg class="nb-icon" viewBox="0 0 24 24" aria-hidden="true"><polyline points="4,12.5 9.5,18 20,6.5" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="square" stroke-linejoin="miter"/></svg>'

    document.querySelectorAll('figure.highlight').forEach(function (block) {
      // Extract language label from class list (e.g., "highlight ts")
      const lang = Array.from(block.classList).find(
        (c) => c !== 'highlight' && c !== 'plaintext',
      )
      block.setAttribute('data-lang', lang ? lang.toUpperCase() : 'CODE')

      if (block.querySelector('.copy-btn')) return
      const btn = document.createElement('button')
      btn.type = 'button'
      btn.className = 'copy-btn'
      btn.innerHTML = copySvg + '<span>复制</span>'
      btn.title = '复制代码到剪贴板'

      let timerId = 0
      btn.addEventListener('click', function () {
        clearTimeout(timerId)
        const codeEl =
          block.querySelector('.code pre') ||
          block.querySelector('.code code') ||
          block.querySelector('pre')
        const text = codeEl ? codeEl.innerText : ''
        if (!navigator.clipboard) return
        navigator.clipboard
          .writeText(text)
          .then(function () {
            btn.innerHTML = checkSvg + '<span>已复制</span>'
            btn.classList.add('copied')
            timerId = setTimeout(function () {
              btn.innerHTML = copySvg + '<span>复制</span>'
              btn.classList.remove('copied')
            }, 1800)
          })
          .catch(function () {
            btn.querySelector('span').textContent = '失败'
            timerId = setTimeout(function () {
              btn.innerHTML = copySvg + '<span>复制</span>'
            }, 1800)
          })
      })
      block.appendChild(btn)
    })

    // 5. Reading Progress Bar & Live TOC Highlight
    const article = document.querySelector('.article-body')
    const progressBar = document.getElementById('reading-progress-bar')
    const tocContainer = document.getElementById('post-toc')
    const tocLinks = tocContainer ? Array.from(tocContainer.querySelectorAll('a.toc-link')) : []
    const headings = tocLinks
      .map((link) => {
        const id = decodeURIComponent((link.getAttribute('href') || '').replace(/^#/, ''))
        return id ? document.getElementById(id) : null
      })
      .filter(Boolean)

    // 6. Back to Top Button
    const backTopBtn = document.getElementById('back-to-top')
    if (backTopBtn) {
      backTopBtn.addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: 'smooth' })
      })
    }

    function onScroll() {
      const scrollY = window.scrollY || document.documentElement.scrollTop
      if (backTopBtn) {
        backTopBtn.classList.toggle('visible', scrollY > 360)
      }

      if (article && progressBar) {
        const rect = article.getBoundingClientRect()
        const totalScroll = article.offsetHeight - window.innerHeight
        if (totalScroll <= 0) {
          progressBar.style.width = '100%'
        } else {
          const passed = Math.max(0, -rect.top)
          const pct = Math.min(100, Math.round((passed / totalScroll) * 100))
          progressBar.style.width = pct + '%'
        }
      }

      if (headings.length && tocLinks.length) {
        let activeIdx = 0
        for (let i = 0; i < headings.length; i++) {
          if (headings[i].getBoundingClientRect().top <= 130) {
            activeIdx = i
          }
        }
        tocLinks.forEach((l, idx) => l.classList.toggle('active', idx === activeIdx))
      }
    }

    window.addEventListener('scroll', onScroll, { passive: true })
    window.addEventListener('resize', onScroll, { passive: true })
    onScroll()

    // 7. Archive Page: Dock Year Chips into Sticky Nav Empty Slot on Scroll
    const archiveYearNav = document.getElementById('archive-year-nav')
    const navContextSlot = document.getElementById('nav-context-slot')
    const navBar = document.querySelector('.nav-bar')
    if (archiveYearNav && navContextSlot) {
      const sourceChips = Array.from(archiveYearNav.querySelectorAll('.archive-year-chips a'))
      const yearSections = Array.from(document.querySelectorAll('.archive-year-block[id^="year-"]'))

      if (sourceChips.length > 0) {
        const dock = document.createElement('div')
        dock.className = 'nav-year-dock'

        const label = document.createElement('span')
        label.className = 'nav-year-dock-label'
        label.textContent = 'YEAR //'
        dock.appendChild(label)

        const dockedChips = sourceChips.map((srcLink) => {
          const a = document.createElement('a')
          a.className = 'nav-year-chip'
          a.href = srcLink.getAttribute('href') || '#'
          const spans = srcLink.querySelectorAll('span')
          const yearText = spans[0] ? spans[0].textContent.trim() : srcLink.textContent.trim()
          const countText = spans[1] ? spans[1].textContent.trim() : ''
          a.dataset.yearTarget = (a.getAttribute('href') || '').replace(/^#/, '')
          a.innerHTML = countText
            ? `<span>${yearText}</span><span class="nav-year-chip-count">${countText}</span>`
            : `<span>${yearText}</span>`
          dock.appendChild(a)
          return a
        })

        navContextSlot.appendChild(dock)

        const updateArchiveDock = () => {
          const navBottom = navBar ? navBar.getBoundingClientRect().bottom : 64
          const yearNavRect = archiveYearNav.getBoundingClientRect()
          const shouldShow = yearNavRect.bottom < navBottom + 4
          navContextSlot.classList.toggle('is-visible', shouldShow)
          navContextSlot.setAttribute('aria-hidden', shouldShow ? 'false' : 'true')

          if (yearSections.length > 0) {
            let activeId = yearSections[0].id
            for (let i = 0; i < yearSections.length; i++) {
              if (yearSections[i].getBoundingClientRect().top <= navBottom + 48) {
                activeId = yearSections[i].id
              }
            }
            dockedChips.forEach((chip) => {
              chip.classList.toggle('is-active', chip.dataset.yearTarget === activeId)
            })
          }
        }

        window.addEventListener('scroll', updateArchiveDock, { passive: true })
        window.addEventListener('resize', updateArchiveDock, { passive: true })
        updateArchiveDock()
      }
    }

    // 8. Static Comment Form Feedback
    const commentForm = document.getElementById('nb-comment-form')
    const commentFeedback = document.getElementById('nb-comment-feedback')
    if (commentForm && commentFeedback) {
      commentForm.addEventListener('submit', function (e) {
        e.preventDefault()
        commentFeedback.textContent =
          '留言已在本地记录（静态站点暂未接后端存储），欢迎直接发邮件至 cyx@quhou.top 交流。'
        commentFeedback.classList.add('show')
        commentForm.reset()
      })
    }
  })
})()
