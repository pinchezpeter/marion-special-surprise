# Marion's Little World — 10 More Interactive Features 💗

This is an additive upgrade for the existing **step-by-step** Marion website. It keeps the one-screen-at-a-time journey, with **Back** and **Continue** buttons, and adds ten new interactive screens before the final thank-you message.

## The 10 new features

1. **Compliment corner 🌷** — tap for a fresh, kind compliment.
2. **Little us quiz 🎀** — answer three light-hearted questions and see your result.
3. **Love-note jar 💌** — open the jar to reveal a random supportive note.
4. **Date idea spinner 🎡** — spin for a simple idea for spending time together.
5. **Catch the hearts game 💕** — collect as many hearts as possible in 15 seconds.
6. **Memory reel 📸** — browse the photographs already in the Our Memories gallery, one by one.
7. **Mood check-in 🌙** — choose a mood and receive a gentle, supportive message.
8. **Secret message 🔐** — enter `MARION` to reveal a hidden note. This is a playful surprise, not a security feature.
9. **Our future wishes 🌱** — choose up to three hopes and create a little wish list.
10. **Appreciation wall 💖** — tap cards to reveal reasons Marion is appreciated.

The original welcome page, letter, promises, photo gallery with its enlarged preview, open-when notes, and final heart animation remain part of the experience. The added features each have their own screen, so the website still feels like a guided journey rather than a long scrolling page.

## Important: preserve your photos and existing design

This package contains a **replacement `script.js` only**. To install it, replace only the `script.js` file in your current website folder.

Keep your own copies of:

- `index.html` — this contains your personalised gallery and photo captions.
- `styles.css` — this contains your existing visual design.
- `assets/` — this contains your gallery photographs.

Do not copy a sample `index.html`, stylesheet, or assets folder over your project. The new script reads the image elements already present in your gallery and reuses those same image paths in the Memory Reel.

## Install the upgrade

1. Make a backup copy of your current website folder.
2. Download and extract `marion-10-new-features.zip`.
3. Copy the included `script.js` into your existing website folder.
4. Replace the old `script.js` when prompted.
5. Leave `index.html`, `styles.css`, and your gallery/assets folder unchanged.
6. Refresh the website. If you are testing a published copy, perform a hard refresh to clear the browser's cached JavaScript.

## Run and test locally

Open a terminal in your existing project folder and run:

```bash
python -m http.server 8000
```

Then open this address in your browser:

```text
http://localhost:8000
```

Move through the experience with the **Continue** and **Back** buttons. The progress bar shows where Marion is in the journey. The final screen has a replay button.

### Suggested feature checks

- Compliment corner: press the button several times.
- Quiz: answer all three questions, then try Play again.
- Love-note jar and date spinner: press each button more than once.
- Catch the hearts: start the 15-second game and tap the moving heart.
- Memory reel: use Previous and Next to check each photo and caption.
- Mood check-in: select each mood.
- Secret message: enter `MARION`, then try another word.
- Future wishes: select up to three choices and build the wish list.
- Appreciation wall: tap each card to reveal and hide its message.
- Navigate Back and Continue through the original screens and all ten added screens, then use replay at the end.

## Privacy note

The features run in the visitor's browser. This update does not add accounts, analytics, a database, or visitor tracking. The secret word is only a playful reveal and does not protect private information. Anyone who can open the published website may be able to view its gallery, so use photographs that both of you are comfortable sharing with people who have the link. ♡

## If the new screens do not appear

- Check that the replacement file is named exactly `script.js`.
- Check that your `index.html` still includes `<script src="script.js" defer></script>`.
- Confirm that you replaced the JavaScript file in the same folder as `index.html`.
- Refresh the browser; on a live site, use a hard refresh.
- Open the browser's Developer Tools console and check for a missing script or JavaScript error.
