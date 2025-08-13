# Assets Directory

This directory contains static assets for the Financial Readiness Gate Evidence Ledger GitHub Pages site.

## Purpose

The assets folder serves as a centralized location for:

- Images and graphics
- Icons and logos  
- Documents and PDFs
- Media files
- Other static resources

## Structure

```
assets/
├── images/          # Site images and graphics
├── icons/           # UI icons and favicons
├── docs/            # Documentation files
├── media/           # Video and audio files
└── README.md        # This file
```

## Usage

Assets in this directory can be referenced in the static site using relative paths:

```html
<img src="assets/images/logo.png" alt="Logo">
<a href="assets/docs/guide.pdf">Download Guide</a>
```

```css
.hero {
    background-image: url('../assets/images/background.jpg');
}
```

```javascript
const iconPath = 'assets/icons/demo.svg';
```

## Guidelines

- Use descriptive filenames
- Organize files into appropriate subdirectories
- Optimize images for web (compress, appropriate formats)
- Include alt text for accessibility
- Document any special usage requirements

## GitHub Pages Integration

All assets in this directory are automatically served by GitHub Pages and accessible via:
```
https://dev00amk.github.io/financial-readiness-gate-evidence-ledger/assets/
```

---

*This is a placeholder README for the assets directory structure of the Financial Readiness Gate Evidence Ledger demo site.*
