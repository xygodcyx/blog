import Fuse from 'https://cdn.jsdelivr.net/npm/fuse.js@7.3.0/dist/fuse.mjs'

async function initSearch() {
  const openBtns = document.querySelectorAll('.open-search')
  const closeBtn = document.getElementById('close-search')
  const modal = document.getElementById('search-modal')
  const input = document.getElementById('search-input')
  const resultsBox = document.getElementById('search-results')
  const countEl = document.getElementById('search-count')

  if (!modal || !input || !resultsBox) return

  let data = []
  try {
    const res = await fetch('/search.json')
    if (!res.ok) return
    data = await res.json()
  } catch {
    return
  }

  let lastFocusedElement = null
  let selectedIndex = 0
  let debounceTimer = null

  const fuse = new Fuse(data, {
    keys: [
      { name: 'title', weight: 0.65 },
      { name: 'content', weight: 0.35 },
    ],
    includeScore: true,
    includeMatches: true,
    threshold: 0.3,
    distance: 100,
    useExtendedSearch: true,
    minMatchCharLength: 1,
    shouldSort: true,
    findAllMatches: true,
    ignoreLocation: true,
    ignoreFieldNorm: true,
  })

  function escapeHtml(text) {
    const div = document.createElement('div')
    div.textContent = text || ''
    return div.innerHTML
  }

  function renderResults(results, totalHint) {
    if (countEl) {
      countEl.textContent = totalHint || `找到 ${results.length} 篇文章`
    }

    const display = results.slice(0, 30)
    resultsBox.innerHTML = display
      .map((post, i) => {
        const snippet = escapeHtml((post.content || '').slice(0, 120)) + '…'
        const href = post.url.startsWith('//') ? post.url.slice(1) : post.url
        const num = String(i + 1).padStart(2, '0')
        return `<a class="search-result-item" href="${href}" data-index="${i}">
          <div class="search-result-header">
            <span class="search-result-badge">${num}</span>
            <span class="search-title">${escapeHtml(post.title)}</span>
          </div>
          <p class="search-content">${snippet}</p>
        </a>`
      })
      .join('')

    selectedIndex = 0
    updateSelectedItem(resultsBox.querySelectorAll('.search-result-item'))
  }

  function updateSelectedItem(items) {
    items.forEach((item, i) => {
      if (i === selectedIndex) {
        item.classList.add('selected')
        item.scrollIntoView({ behavior: 'smooth', block: 'nearest' })
      } else {
        item.classList.remove('selected')
      }
    })
  }

  function highlightKeyword(keywords) {
    if (!('CSS' in window) || !CSS.highlights) return
    CSS.highlights.clear()
    if (!keywords.length) return
    const ranges = []
    resultsBox.querySelectorAll('.search-result-item').forEach((item) => {
      const walker = document.createTreeWalker(item, NodeFilter.SHOW_TEXT)
      let node
      while ((node = walker.nextNode())) {
        for (const word of keywords) {
          if (!word) continue
          const regex = new RegExp(
            word.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'),
            'gi',
          )
          let match
          while ((match = regex.exec(node.textContent)) !== null) {
            const range = new Range()
            range.setStart(node, match.index)
            range.setEnd(node, match.index + match[0].length)
            ranges.push(range)
          }
        }
      }
    })
    if (ranges.length) {
      CSS.highlights.set('search-highlight', new Highlight(...ranges))
    }
  }

  function showInitial() {
    renderResults(data, `共索引 ${data.length} 篇文章（显示前 30 篇）`)
    highlightKeyword([])
  }

  showInitial()

  function openModal() {
    modal.classList.add('active')
    document.body.classList.add('modal-open')
    input.focus()
    selectedIndex = 0
  }

  function closeModal() {
    modal.classList.remove('active')
    document.body.classList.remove('modal-open')
    lastFocusedElement?.focus()
  }

  openBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      lastFocusedElement = document.activeElement
      openModal()
    })
  })

  if (closeBtn) closeBtn.addEventListener('click', closeModal)

  modal.addEventListener('click', (e) => {
    if (e.target === modal) closeModal()
  })

  document.addEventListener('keydown', (e) => {
    if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k') {
      e.preventDefault()
      if (!modal.classList.contains('active')) {
        lastFocusedElement = document.activeElement
        openModal()
      } else {
        input.focus()
      }
      return
    }

    if (!modal.classList.contains('active')) return

    if (e.key === 'Escape') {
      closeModal()
      return
    }

    const items = resultsBox.querySelectorAll('.search-result-item')
    if (e.key === 'ArrowDown') {
      e.preventDefault()
      if (items.length > 0) {
        selectedIndex = Math.min(selectedIndex + 1, items.length - 1)
        updateSelectedItem(items)
      }
    } else if (e.key === 'ArrowUp') {
      e.preventDefault()
      if (items.length > 0) {
        selectedIndex = Math.max(selectedIndex - 1, 0)
        updateSelectedItem(items)
      }
    } else if (e.key === 'Enter') {
      e.preventDefault()
      if (selectedIndex >= 0 && items[selectedIndex]) {
        items[selectedIndex].click()
      } else if (items.length > 0) {
        items[0].click()
      }
    }
  })

  input.addEventListener('input', (e) => {
    clearTimeout(debounceTimer)
    debounceTimer = setTimeout(() => {
      const query = e.target.value.trim()
      if (!query) {
        showInitial()
        return
      }
      const keywords = query.split(/\s+/).filter(Boolean)
      const extendedQuery = keywords.map((k) => `'${k}`).join(' ')
      const results = fuse.search(extendedQuery).map((r) => r.item)
      if (!results.length) {
        if (countEl) countEl.textContent = '找到 0 篇文章'
        resultsBox.innerHTML =
          '<div class="search-empty"><img src="/images/archive-box-print.jpg" alt="未找到匹配结果" /><p>没有找到相关文章</p><p class="search-empty-tip">换个关键词再试试</p></div>'
        highlightKeyword([])
        return
      }
      renderResults(results)
      highlightKeyword(keywords)
    }, 180)
  })

  window.addEventListener('beforeunload', () => clearTimeout(debounceTimer))
}

initSearch()
