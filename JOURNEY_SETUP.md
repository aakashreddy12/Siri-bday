# 🎵 Journey Website Setup Guide

## 📁 Adding Your Images

Your image directories have been created. Follow these steps to add your photos:

### Directory Structure
```
public/
├── images/
│   ├── year-1/    (Add Year 1 photos here)
│   ├── year-2/    (Add Year 2 photos here)
│   ├── year-3/    (Add Year 3 photos here)
│   └── year-4/    (Add Year 4 photos here)
└── music.mp3      (Add your background music here)
```

### Adding Images

1. **Add your photos** to each year folder in `public/images/year-X/`
2. **Update the configuration** in `client/config/journeyData.ts`:

```typescript
export const journeyImages = {
  year1: [
    '1.jpg',
    '2.jpg',
    '3.jpg',
    // Add your filenames here
  ],
  year2: [
    '1.jpg',
    '2.jpg',
    // ... etc
  ],
  // ... repeat for year3 and year4
};
```

## 🎵 Adding Background Music

1. **Add your music file** to `public/music.mp3`
2. Music must be named `music.mp3` and placed directly in the `public/` folder
3. The music will automatically:
   - Play seamlessly when the user taps "Tap to Begin Our Journey"
   - Loop continuously throughout the journey
   - Have no visible audio controls (immersive experience)

## ✨ Customization Tips

### Change Year Titles
Edit `yearTitles` in `client/config/journeyData.ts`:
```typescript
export const yearTitles = {
  year1: 'The Beginning',
  year2: 'Growing Together',
  // ... etc
};
```

### Modify Letter Content
Edit the letter text in `client/pages/Journey.tsx` in the Letter Modal section.

### Adjust Colors
The journey uses a romantic gradient. To customize:
- Dark blue/rose theme is in `client/pages/Landing.tsx` and `client/pages/Journey.tsx`
- Modify the `bg-gradient-to-*` and color classes to change the aesthetic

### Image Quality
- Recommended image size: 1200x1200px or larger for best quality
- Format: JPG, PNG (JPG recommended for smaller file sizes)
- Keep filenames simple (e.g., '1.jpg', '2.jpg')

## 🎬 Local Development

Run the dev server:
```bash
pnpm dev
```

Then open your browser and test:
1. Landing screen appears
2. Click "Tap to Begin Our Journey"
3. Scroll through each year's photos
4. Navigate to the envelope finale
5. Click the envelope to open the letter
6. Music plays in the background

## 📱 Mobile Preview

This site is fully responsive. Test on your phone by:
1. Running `pnpm dev`
2. Opening the network address (not localhost) on your phone
3. Verify all animations smooth and text is readable

Enjoy! 💕
