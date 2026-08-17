# Creative Wedding Invitation

This is a normal static website project for GitHub + Vercel.

## Files

- `index.html` — page structure
- `style.css` — the visual design, animations, layout and effects
- `script.js` — interaction, music, guest personalization, countdown, gallery and RSVP demo

## Folders

```text
assets/
├── music/
│   └── wedding-song.mp3
└── photos/
    ├── hero.jpg
    ├── person-1.jpg
    ├── person-2.jpg
    ├── photo-1.jpg
    ├── photo-2.jpg
    ├── photo-3.jpg
    ├── photo-4.jpg
    ├── photo-5.jpg
    ├── photo-6.jpg
    └── venue.jpg
```

Replace the image placeholders with your own files using the exact filenames.

## Music

Put the wedding song at:

`assets/music/wedding-song.mp3`

## Personal details

Open `script.js` and edit only the `CONFIG` object at the top.

## Guest personalization

After deployment:

`https://YOUR-DOMAIN.vercel.app/?guest=Rishit`

will show `Rishit` in the personalized invitation.

## GitHub

Upload all files and folders at the repository root. The root must contain:

```text
index.html
style.css
script.js
assets/
```

## Vercel

This is a static website.

Framework preset: **Other**

Build command: **blank**

Output directory: **blank**
