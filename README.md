# Oreo's birthday surprise 🍪

## Make it yours
- **Photos:** put six pictures in `images/`, named `photo1.jpg` to `photo6.jpg` (lowercase). Square crops look best. iPhone HEIC files must be converted to JPG.
- **Stickers:** `images/sticker-top.png`, `images/sticker-bottom.png`.
- **Wish scene pictures:** `images/wish1.jpg`, `images/wish2.jpg`.
- **Letter date line:** search `index.html` for "Written for your birthday".
- **Wish cards, captions, card notes, WhatsApp number:** top of `script.js`.
- **Music:** put your song next to `index.html`, named `music.mp3`. Without it, a music-box "Happy Birthday" plays.
  "Upload your song" on the first screen only changes the song on that device. To send her your song, use `music.mp3`.

## Run it on your computer
Unzip the folder and double-click `index.html`. Or, with Python installed, run this inside the folder:

    python -m http.server 8000

Then open http://localhost:8000

## Publish free with Netlify (easiest)
1. Sign in at https://app.netlify.com
2. Go to https://app.netlify.com/drop and drag the whole unzipped folder onto the page.
3. Copy the link it gives you. You can change the site name in the site settings.

## Or with GitHub Pages
1. Create a repository at https://github.com/new (public on a free account).
2. "Add file" > "Upload files": drag in the folder's contents (including `images/`), so `index.html` is at the top level. Commit.
3. Settings > Pages > Source: "Deploy from a branch", branch `main`, folder `/ (root)`. Save.
4. After a minute or two the link is `https://YOUR-USERNAME.github.io/REPOSITORY-NAME/`

**Privacy:** anyone with the link can see the site, and a public GitHub repository also shows your photos to anyone who finds it. Use pictures she'd be happy with.

## Before you send it
Open the live link on your phone and go through every step once.
