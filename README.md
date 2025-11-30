# AI Tool Finder

Discover the best AI tools for your needs - a web application that helps users find relevant AI models, GPTs, and websites for generating or modifying digital content.

## Features

- 🔍 Fast search with real-time filtering
- 🏷️ Category-based filtering (text, images, code, audio, video, multipurpose)
- ⭐ Intelligent ranking by relevance, rating, and popularity
- 📱 Responsive design for mobile and desktop
- 🎯 Detailed tool pages with strengths, weaknesses, and alternatives

## Tech Stack

- **Frontend**: Next.js 14, React, TypeScript, TailwindCSS
- **Deployment**: Vercel (recommended)

## Deploy to Vercel

[![Deploy with Vercel](https://vercel.com/button)](https://vercel.com/new/clone?repository-url=https://github.com/yourusername/ai-tool-finder)

### Quick Deploy Steps:

1. Push this repository to GitHub
2. Go to [vercel.com](https://vercel.com)
3. Click "New Project"
4. Import your GitHub repository
5. Click "Deploy"

That's it! Vercel will automatically detect Next.js and deploy your app.

## Local Development

If you have Node.js installed:

```bash
# Install dependencies
npm install

# Run development server
npm run dev

# Open http://localhost:3000
```

## Project Structure

```
/
├── app/                    # Next.js app directory
│   ├── page.tsx           # Home page with search
│   ├── tools/[id]/        # Tool detail pages
│   └── globals.css        # Global styles
├── lib/                   # Utilities and mock data
├── shared/types/          # TypeScript interfaces
└── package.json           # Dependencies
```

## Future Enhancements

- PostgreSQL database integration
- Admin panel for managing tools
- User authentication
- User reviews and ratings
- Advanced search filters
- API endpoints for external integrations

## License

MIT
