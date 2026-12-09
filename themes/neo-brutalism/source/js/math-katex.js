;(function () {
  if (typeof katex === 'undefined') return
  const article = document.querySelector('.article-body')
  if (!article) return

  let html = article.innerHTML
  const codeBlocks = []
  const PLACEHOLDER = '___KATEX_CODE_BLOCK_'

  html = html.replace(/<figure\s+class="highlight[^"]*"[\s\S]*?<\/figure>/g, (m) => {
    codeBlocks.push(m)
    return PLACEHOLDER + (codeBlocks.length - 1) + '___'
  })
  html = html.replace(/<pre[\s\S]*?<\/pre>/g, (m) => {
    codeBlocks.push(m)
    return PLACEHOLDER + (codeBlocks.length - 1) + '___'
  })
  html = html.replace(/<code[\s\S]*?<\/code>/g, (m) => {
    codeBlocks.push(m)
    return PLACEHOLDER + (codeBlocks.length - 1) + '___'
  })

  function cleanFormula(f) {
    return f
      .replace(/<br\s*\/?>/gi, '\n')
      .replace(/\\\\/g, '\\')
      .replace(/&gt;/g, '>')
      .replace(/&lt;/g, '<')
      .replace(/&amp;/g, '&')
  }

  html = html.replace(/\$\$([\s\S]*?)\$\$/g, (match, formula) => {
    try {
      const clean = cleanFormula(formula).trim()
      if (!clean) return match
      return katex.renderToString(clean, {
        displayMode: true,
        throwOnError: false,
      })
    } catch {
      return match
    }
  })

  html = html.replace(/(^|[^\\$])\$([^$]+?)\$/g, (match, before, formula) => {
    try {
      const trimmed = formula.trim()
      if (/^[\d\s.,;:!?()\[\]{}'\-–—]+$/.test(trimmed)) return match
      if (!/[\\^_{}]/.test(trimmed)) return match
      const clean = cleanFormula(trimmed)
      return (
        before +
        katex.renderToString(clean, {
          displayMode: false,
          throwOnError: false,
        })
      )
    } catch {
      return match
    }
  })

  html = html.replace(
    new RegExp(PLACEHOLDER + '(\\d+)___', 'g'),
    (_, i) => codeBlocks[parseInt(i, 10)],
  )

  article.innerHTML = html
})()
