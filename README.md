# Life Time Buys

> **What does it really cost?**

A production-ready mobile and web app that converts purchases into hours and days of your life, helping you make more conscious spending decisions.

![Version](https://img.shields.io/badge/version-1.0.0-00FFA3)
![Platform](https://img.shields.io/badge/platform-iOS%20%7C%20Android%20%7C%20Web-7C4DFF)
![TypeScript](https://img.shields.io/badge/TypeScript-100%25-blue)

## Features

### Core Functionality
- **Salary Input**: Enter your net monthly salary and select the month
- **Dual Calculation Modes**:
  - **Life-Hours Mode** (default): Total hours = days in month × 24
  - **Work-Hours Mode**: Total hours = days in month × customizable work hours/day
- **Three Price Input Methods**:
  1. Manual entry
  2. URL extraction (mock implementation with TODO for production)
  3. Photo OCR (mock implementation with TODO for production)
- **Real-time Calculations**:
  - Hours needed to earn the product price
  - Days of life (or work days)
  - Percentage of monthly salary
  - Hourly rate breakdown
- **Purchase History**: Persistent storage with AsyncStorage
- **Dark Neon Theme**: Beautiful minimalistic UI with glassmorphism effects

### Design Highlights
- Background: `#06070F` (deep dark)
- Primary Accent: `#00FFA3` (neon green)
- Secondary Accent: `#7C4DFF` (electric purple)
- Glassmorphism cards with subtle neon borders
- Smooth animations and transitions
- Fully responsive (mobile + tablet + desktop)

## Tech Stack

- **Framework**: [Expo](https://expo.dev/) / React Native
- **Language**: TypeScript
- **UI Components**: Custom-built with dark neon theme
- **Storage**: AsyncStorage (cross-platform)
- **Image Picker**: expo-image-picker
- **Gradients**: expo-linear-gradient
- **Platforms**: iOS, Android, Web (single codebase)

## Prerequisites

- Node.js 18+
- npm or yarn
- Expo CLI (optional, but recommended)

## Installation

1. **Clone the repository**
   ```bash
   git clone <repository-url>
   cd life-time-buys/life-time-buys-app
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Install Expo CLI (optional)**
   ```bash
   npm install -g expo-cli
   ```

## Running the App

### Development Mode

#### iOS (requires macOS)
```bash
npm run ios
```

#### Android
```bash
npm run android
```

#### Web
```bash
npm run web
```

### Using Expo Go

1. Install [Expo Go](https://expo.dev/client) on your phone
2. Run:
   ```bash
   npx expo start
   ```
3. Scan the QR code with:
   - iOS: Camera app
   - Android: Expo Go app

## Project Structure

```
life-time-buys-app/
├── src/
│   ├── components/       # Reusable UI components
│   │   ├── GlassCard.tsx
│   │   ├── NeonButton.tsx
│   │   ├── NeonInput.tsx
│   │   ├── ModeToggle.tsx
│   │   └── MonthPicker.tsx
│   ├── screens/          # Main app screens
│   │   ├── HomeScreen.tsx
│   │   └── HistoryScreen.tsx
│   ├── utils/            # Utility functions
│   │   ├── calculations.ts
│   │   └── storage.ts
│   ├── services/         # External services
│   │   ├── priceExtractor.ts
│   │   └── ocrService.ts
│   ├── constants/        # Theme and constants
│   │   └── theme.ts
│   └── types/            # TypeScript types
│       └── index.ts
├── App.tsx               # Root component
├── app.json              # Expo configuration
└── package.json          # Dependencies
```

## Production Roadmap

### Price Extraction (URL Method)
Currently using mock implementation. For production:

**TODO**:
- [ ] Implement real web scraping with Cheerio/Puppeteer
- [ ] Add site-specific selectors for major retailers:
  - Amazon: `span.a-price-whole`, `#productTitle`
  - eBay: `.x-price-primary`, `.x-item-title`
  - Target: `[data-test="product-price"]`
- [ ] Consider using commercial APIs:
  - [Rainforest API](https://www.rainforestapi.com/)
  - [ScraperAPI](https://www.scraperapi.com/)
- [ ] Implement rate limiting and caching
- [ ] Add error handling for anti-scraping measures

**Example Implementation** (see `src/services/priceExtractor.ts`):
```typescript
const response = await fetch(url);
const html = await response.text();
// Parse with site-specific selectors
```

### OCR (Photo Method)
Currently using mock implementation. For production:

**TODO**:
- [ ] Implement cloud OCR service:
  - [Google Cloud Vision API](https://cloud.google.com/vision)
  - [AWS Textract](https://aws.amazon.com/textract/)
  - [Azure Computer Vision](https://azure.microsoft.com/en-us/services/cognitive-services/computer-vision/)
- [ ] For on-device OCR:
  - Web: [Tesseract.js](https://tesseract.projectnaptha.com/)
  - Mobile: [ML Kit](https://developers.google.com/ml-kit/vision/text-recognition)
- [ ] Add image pre-processing (enhancement, rotation)
- [ ] Implement price pattern recognition with regex
- [ ] Add confidence scoring and user confirmation
- [ ] Support multiple currencies

**Example Implementation** (see `src/services/ocrService.ts`):
```typescript
const response = await fetch('https://vision.googleapis.com/v1/images:annotate', {
  method: 'POST',
  body: JSON.stringify({
    requests: [{ image: { content: base64Image }, features: [{ type: 'TEXT_DETECTION' }] }]
  })
});
```

## Building for Production

### iOS (requires macOS + Apple Developer account)
```bash
eas build --platform ios
```

### Android
```bash
eas build --platform android
```

### Web
```bash
npm run build
```

For detailed deployment instructions, see [Expo's deployment guide](https://docs.expo.dev/distribution/introduction/).

## Configuration

### Customization Options

Edit `src/constants/theme.ts` to customize:
- Colors and accents
- Spacing and typography
- Border radius and shadows
- Animation timings

### App Metadata

Edit `app.json` to configure:
- App name and description
- Bundle identifiers
- Permissions
- Icons and splash screens

## Storage

The app uses AsyncStorage for:
- Salary configuration (persisted between sessions)
- Purchase history (local device storage)

**Note**: Data is stored locally on the device. For cloud sync, consider implementing:
- Firebase Firestore
- AWS Amplify
- Supabase

## Contributing

Contributions are welcome! Please:
1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Submit a pull request

## License

MIT

## Support

For issues or questions:
- Open an issue on GitHub
- Check [Expo documentation](https://docs.expo.dev/)

## Acknowledgments

Built with:
- [Expo](https://expo.dev/)
- [React Native](https://reactnative.dev/)
- [TypeScript](https://www.typescriptlang.org/)

---

**Made with ⚡ by the Life Time Buys team**
