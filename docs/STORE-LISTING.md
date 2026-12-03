# Chrome Web Store copy draft

The English listing is the default. The full copy and localized summaries for 11 languages are in `release/listing/`.

## English title

Imageseec

## English short description

View webpage images, compare them side by side, and browse a scrollable thumbnail gallery.

## English full description

Open a webpage image with a right-click or Ctrl + click. Imageseec fills the browser tab with a photo viewer inspired by the familiar controls of Photoshop and ACDSee.

Compare two images side by side. Drag the divider, zoom and pan both images together, or lock one image while you browse the others.

Press G to open a masonry gallery. Browse thumbnails vertically or horizontally, adjust their size, and click an image to view it. On supported galleries, Imageseec discovers additional images as the page loads them.

Use Alt + wheel to zoom, Shift + wheel for 1% steps, or hold the left mouse button to magnify temporarily. Press Esc to return to the source page near the image you were viewing.

Imageseec offers 11 interface languages. Preferences stay in your browser, and images load from their existing hosts. No Imageseec account or analytics. Compatibility varies by website.

Imageseec is an independent browser extension. Its publisher has no affiliation with the makers of Photoshop or ACDSee. Both names are trademarks of their respective owners.

## 简体中文商店文案

### 商店标题

Imageseec

### 简短说明

查看网页图片，双图并排对照，滚动浏览瀑布流缩略图。

### 详细介绍

对网页图片点右键，或按 Ctrl＋左键，即可打开覆盖标签页内容区的看图界面。操作灵感来自 Photoshop 和 ACDSee 的桌面看图习惯。

并排比较两张图片。拖动中线调整两侧宽度，同步缩放和拖动，也可以锁定一张、切换另一张。

按 G 打开瀑布流阅览。支持上下或左右浏览、调整缩略图大小，点选即可查看。对于可识别的图库，网页加载新图片后，Imageseec 会按需加入阅览。

Alt＋滚轮缩放，Shift＋滚轮以 1% 为单位微调，按住左键可临时放大。按 Esc 返回原网页，定位到刚才浏览的图片附近。

界面支持 11 种语言。设置留在浏览器内，图片从原有来源加载。使用 Imageseec 无需账号，扩展不含使用分析。图库兼容性因网站而异。

Imageseec 为独立浏览器扩展。Photoshop 和 ACDSee 是其各自权利人的商标。

## Single purpose

Allow users to view webpage images in an interactive image viewer and navigate related images already present in the same document.

## Permission justifications

| Permission | Review explanation |
| --- | --- |
| contextMenus | Adds an image-only context-menu action that explicitly opens the chosen image. |
| activeTab | Grants temporary document access following the image context-menu action where Chrome permits it, including sites outside persistent host grants. |
| scripting | Injects packaged viewer modules into the tab and frame from which the user opened an image. |
| storage | Stores user preferences locally and keeps short-lived single-image fallback sessions in extension session storage. |
| HTTP/HTTPS hosts | Runs the lightweight Ctrl-click listener on matching webpages. Gallery discovery and image preloading begin only after the user opens a viewer. All-site coverage is necessary for the requested anywhere-on-webpages shortcut. |

Remote executable code: **No**. All extension code is packaged. Website image responses are image content, not executable extension code.

Data disclosures must be completed against the final audited package, consistently with `PRIVACY.md`. Do not automatically equate local webpage processing with an absence of all data access. Explain local image-URL processing and the requests to original image hosts accurately.

## Screenshots

The desktop screenshots show the image viewer, settings tabs, side-by-side comparison, and masonry overview. All four were captured from the 2.0 viewer using synthetic artwork.
