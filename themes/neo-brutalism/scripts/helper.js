// themes/neo-brutalism/scripts/helper.js
const { stripHTML } = require('hexo-util')

function stripBlockTags(html) {
  return (html || '')
    .replace(
      /<\/?(p|div|figure|pre|table|blockquote|h[1-6]|ul|ol|li|hr|br|section|article|header|footer|aside|nav)[^>]*>/gi,
      ' ',
    )
    .replace(/\s+/g, ' ')
    .trim()
}

hexo.extend.helper.register('safe_truncate', function (content, options) {
  if (this.excerpt) return this.excerpt

  const config = Object.assign(
    {
      length: 120,
      omission: '…',
    },
    options,
  )

  const plainText = stripHTML(stripBlockTags(content))
  if (plainText.length <= config.length) return plainText

  return plainText.slice(0, config.length).trimEnd() + config.omission
})

hexo.extend.helper.register('pad_index', function (num) {
  return String(num).padStart(2, '0')
})

hexo.extend.helper.register('reading_minutes', function (content) {
  const text = stripHTML(content || '')
  const chineseChars = (text.match(/[\u4e00-\u9fff]/g) || []).length
  const englishWords = (text.match(/[a-zA-Z0-9_]+/g) || []).length
  return Math.max(1, Math.ceil(chineseChars / 400 + englishWords / 200))
})
