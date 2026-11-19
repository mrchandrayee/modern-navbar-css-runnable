# Modern Navbar | CSS

[![Live Demo](https://img.shields.io/badge/Live%20Demo-GitHub%20Pages-blue?style=for-the-badge&logo=github)](https://mrchandrayee.github.io/modern-navbar-css-runnable/)
[![HTML](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)](https://developer.mozilla.org) [![CSS](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)](https://developer.mozilla.org) [![JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)](https://developer.mozilla.org)
[![License: MIT](https://img.shields.io/badge/License-MIT-green?style=for-the-badge)](./LICENSE)

A complete responsive runnable recreation of the 6.9-second uploaded reference video.

## What is visible in the video

Title: **Modern Navbar | CSS**  
Credit line: **More video on YouTube @MzCode01**

The navigation labels are:
- Home
- About
- Services
- Projects
- Contact

The HTML shown in the video is transcribed in the HTML code panel. The visible CSS declaration block is reproduced in `styles.css`:

```css
.navbar {
  position: relative;
  padding: 15px 20px;
  background: rgba(255, 255, 255, 0.05);
  border-radius: 60px;
  backdrop-filter: blur(15px);
  box-shadow: 0 15px 35px rgba(0,0,0,0.5);
  border: 0.5px solid #ccc;
}
```

The video does not show the complete CSS for the menu list, links, active indicator, or JavaScript. Those missing parts are recreated so the navbar works as shown: the cyan pill indicator smoothly moves to the selected menu item.

## Run locally

No dependencies or build step:

```bash
python3 -m http.server 8000
```

Open http://localhost:8000.

## Files
- `index.html` — navigation and code sample panels
- `styles.css` — exact visible `.navbar` declarations plus supporting styles for the full responsive effect
- `app.js` — active menu state and sliding indicator

## Accuracy note
This is a screen-based extraction and runnable recreation, not the original author's full source repository. The visible HTML and `.navbar` CSS declarations are transcribed from the video. The additional styling and JavaScript are implementation code added because they are not shown in the 6.9-second clip.

## 👨‍💻 Author

**mrchandrayee** · [GitHub](https://github.com/mrchandrayee)

## 📄 License

[MIT License](./LICENSE)
