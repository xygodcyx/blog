// scripts/image-zoom.js

hexo.extend.filter.register(
  'after_render:html',
  function (str) {
    // 只在包含正文容器的页面注入图片预览组件
    if (!str.includes('article-text')) return str

    const html = `
    <div class="image-zoom-overlay" id="imageZoomOverlay" role="dialog" aria-modal="true" aria-label="图片预览">
        <button type="button" class="image-zoom-close" id="imageZoomClose" title="关闭 (Esc)" aria-label="关闭预览">
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square">
                <line x1="6" y1="6" x2="18" y2="18"/>
                <line x1="18" y1="6" x2="6" y2="18"/>
            </svg>
        </button>

        <div class="zoom-rotate-buttons">
            <button type="button" class="zoom-rotate-btn" id="rotateLeftBtn" title="逆时针旋转 90° ( [ )" aria-label="逆时针旋转">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" stroke-linejoin="miter">
                    <polyline points="4 4 4 10 10 10"/>
                    <path d="M4.5 15a8 8 0 1 0 1.8-7.6L4 10"/>
                </svg>
            </button>
            <button type="button" class="zoom-rotate-btn" id="rotateRightBtn" title="顺时针旋转 90° ( ] )" aria-label="顺时针旋转">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" stroke-linejoin="miter">
                    <polyline points="20 4 20 10 14 10"/>
                    <path d="M19.5 15a8 8 0 1 1-1.8-7.6L20 10"/>
                </svg>
            </button>
        </div>

        <div class="zoom-scale-buttons">
            <button type="button" class="zoom-scale-btn" id="zoomOutBtn" title="缩小 ( - / 滚轮向下 )" aria-label="缩小">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square">
                    <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
            </button>
            <button type="button" class="zoom-scale-btn" id="zoomInBtn" title="放大 ( + / 滚轮向上 )" aria-label="放大">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="square">
                    <line x1="12" y1="5" x2="12" y2="19"/>
                    <line x1="5" y1="12" x2="19" y2="12"/>
                </svg>
            </button>
        </div>

        <div class="zoom-reset-buttons">
            <button type="button" class="zoom-reset-btn" id="zoomResetBtn" title="重置视图 ( R / 0 )" aria-label="重置视图">
                <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="square" stroke-linejoin="miter">
                    <polyline points="3 12 3 5 10 5"/>
                    <polyline points="21 12 21 19 14 19"/>
                    <rect x="8" y="8" width="8" height="8"/>
                </svg>
            </button>
            <button type="button" class="zoom-locate-btn" id="locateImageBtn" title="定位到正文原图 (双击图片 / Enter)">
                <svg width="17" height="17" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.3" stroke-linecap="square">
                    <circle cx="12" cy="12" r="8"/>
                    <circle cx="12" cy="12" r="2.5" fill="currentColor"/>
                    <line x1="12" y1="2" x2="12" y2="4"/>
                    <line x1="12" y1="20" x2="12" y2="22"/>
                    <line x1="2" y1="12" x2="4" y2="12"/>
                    <line x1="20" y1="12" x2="22" y2="12"/>
                </svg>
                <span>定位</span>
            </button>
        </div>

        <div class="image-counter" id="imageCounter">1 / 1</div>
        <div class="image-caption" id="imageCaption"></div>
        <div class="image-zoom-loading" id="imageZoomLoading" style="display: none;"></div>

        <div class="zoom-main-container">
            <img id="zoomedImage" class="zoomed-image" alt="zoomed image">
        </div>

        <button type="button" class="zoom-nav-btn prev" id="prevImage" title="上一张 ( ← )" aria-label="上一张" disabled>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="square" stroke-linejoin="miter">
                <polyline points="15 5 8 12 15 19"/>
            </svg>
        </button>
        <button type="button" class="zoom-nav-btn next" id="nextImage" title="下一张 ( → )" aria-label="下一张" disabled>
            <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="square" stroke-linejoin="miter">
                <polyline points="9 5 16 12 9 19"/>
            </svg>
        </button>

        <div class="thumbnail-nav" id="thumbnailNav">
            <div class="thumbnail-container" id="thumbnailContainer"></div>
        </div>
    </div>
    `

    const css = `\n        <link rel="stylesheet" href="/css/image-zoom.css">\n    `
    const js = `<script src="/js/image-zoom.js"></script>`

    const headIdx = str.indexOf('</head>')
    if (headIdx !== -1) {
      str = str.slice(0, headIdx) + css + str.slice(headIdx)
    } else {
      str = css + str
    }

    const bodyIdx = str.lastIndexOf('</body>')
    if (bodyIdx !== -1) {
      str = str.slice(0, bodyIdx) + html + js + str.slice(bodyIdx)
    } else {
      str = str + html + js
    }

    return str
  },
)
