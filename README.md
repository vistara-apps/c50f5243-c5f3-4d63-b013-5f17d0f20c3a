# EcoStyle - Sustainable Fashion Discovery

A Base Mini App that recommends eco-friendly clothing based on user style preferences and provides transparent brand information, tailored for the Farcaster ecosystem.

## 🌱 Features

### Core Features
- **Personalized Style Feed**: Dynamic feed of eco-friendly clothing items curated based on user's style preferences
- **Outfit Builder with Existing Wardrobe Integration**: AI-powered outfit suggestions that include user's existing pieces
- **Brand Transparency Viewer**: Clear, verifiable information about brands' sustainability practices

### Additional Features
- **Style Quiz**: Onboarding flow to determine user preferences
- **Micro-transactions**: Pay-per-use model for advanced outfit generation
- **Farcaster Integration**: Native Frame support for social discovery
- **Sustainability Scoring**: 1-10 rating system for brands and items
- **Liked Items**: Save items for later consideration
- **Outfit Sharing**: Share outfit combinations with the community

## 🛠 Tech Stack

- **Framework**: Next.js 14 with TypeScript
- **Styling**: Tailwind CSS with custom design system
- **State Management**: Zustand with persistence
- **UI Components**: Radix UI primitives with custom styling
- **Icons**: Lucide React
- **Image Optimization**: Next.js Image component
- **Frame Support**: Base Mini App compatible

## 🎨 Design System

The app follows a carefully crafted design system focused on sustainability:

- **Colors**: 
  - Primary: `hsl(142, 70%, 45%)` (Eco Green)
  - Accent: `hsl(190, 50%, 55%)` (Ocean Blue)
  - Background: `hsla(0, 0%, 98%, 1)` (Off White)
- **Typography**: Inter font with semantic sizing
- **Spacing**: 8px base unit with sm/md/lg variants
- **Shadows**: Subtle card shadows for depth
- **Motion**: Smooth transitions with custom easing

## 📱 App Structure

### Pages & Navigation
- **Feed**: Personalized sustainable fashion recommendations
- **Outfits**: Saved and generated outfit combinations
- **Generate**: AI-powered outfit creation tool
- **Liked**: User's saved items
- **Profile**: User stats and preferences

### Components Architecture
```
src/
├── components/
│   ├── ui/           # Base UI components (Button, Card, etc.)
│   ├── features/     # Feature-specific components
│   └── layout/       # Layout components (Header, Navigation)
├── store/            # Zustand state management
├── lib/              # Utilities and constants
├── types/            # TypeScript type definitions
└── data/             # Mock data and API functions
```

## 🔧 Development

### Prerequisites
- Node.js 18+ 
- npm or yarn

### Installation
```bash
# Clone the repository
git clone <repository-url>
cd ecostyle

# Install dependencies
npm install

# Start development server
npm run dev
```

### Environment Variables
Create a `.env.local` file:
```env
NEXT_PUBLIC_BASE_URL=http://localhost:3000
OPENAI_API_KEY=your_openai_key_here
FARCASTER_API_KEY=your_farcaster_key_here
```

### Build for Production
```bash
npm run build
npm start
```

## 🌐 Base Mini App Integration

### Frame Support
The app includes full Farcaster Frame support:
- Frame metadata in HTML head
- POST endpoint for frame interactions
- Style quiz integration
- Social sharing capabilities

### Frame Endpoints
- `GET /api/frame` - Frame information
- `POST /api/frame` - Handle frame interactions
- `POST /api/frame/quiz` - Style quiz flow

## 💰 Business Model

### Micro-transactions
- **Outfit Generation**: $0.50 per advanced outfit suggestion
- **Styling Session**: $2.00 for personalized styling consultation
- **Premium Features**: $1.00 for exclusive brand access

### Revenue Streams
- Micro-transaction fees
- Affiliate commissions from sustainable brands
- Premium subscription for unlimited features

## 🎯 User Flows

### Onboarding
1. User interacts with EcoStyle Frame via Farcaster
2. Style quiz to determine preferences
3. Initial personalized feed generation
4. Optional Farcaster profile integration

### Daily Usage
1. Browse personalized style feed
2. Like/dislike items to refine recommendations
3. Generate outfits for specific occasions
4. Save and share favorite combinations
5. Discover new sustainable brands

## 📊 Data Models

### User
- Farcaster ID and profile data
- Style preferences array
- Owned/liked/disliked items
- Wallet address for payments

### Item
- Product information and imagery
- Brand association and sustainability score
- Tags, colors, sizes, and pricing
- Retailer links and availability

### Brand
- Sustainability information and certifications
- Labor practices and environmental impact
- Transparency score and verification

### Outfit
- Item combinations with occasion/season
- User-generated or AI-suggested
- Social features (likes, shares)

## 🔒 Privacy & Security

- **Data Minimization**: Only collect necessary user data
- **Farcaster Integration**: Leverage existing social identity
- **Secure Payments**: Encrypted micro-transaction processing
- **Brand Verification**: Authenticated sustainability claims

## 🚀 Deployment

The app is optimized for deployment on Vercel with:
- Automatic builds from Git
- Environment variable management
- Edge function support for Frame APIs
- Image optimization and CDN

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the LICENSE file for details.

## 🌍 Sustainability Impact

EcoStyle aims to:
- Promote sustainable fashion choices
- Increase brand transparency
- Reduce fashion waste through better styling
- Support ethical fashion brands
- Educate users about sustainable practices

---

Built with 💚 for a more sustainable fashion future.
