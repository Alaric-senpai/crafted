# Crafted - Developer Portfolio Builder

A modern, fullstack portfolio builder designed for developers and UI/UX designers to easily create, showcase, and share their professional work.

## 🚀 Features

- **🔐 Authentication & Profiles**: Complete auth system with email/password + GitHub/Google OAuth
- **📁 Project Management**: Create, edit, and showcase your projects with rich media
- **🌐 Public Portfolios**: Auto-generated portfolio pages at `/@username`
- **🔍 Discovery Feed**: Explore trending projects and creators
- **💝 Social Features**: Like, bookmark, and engage with the community
- **📱 Responsive Design**: Beautiful on every device
- **🎨 Theming**: Dark/light modes with customizable themes
- **⚡ Performance**: Built with Next.js 15 for lightning-fast loading

## 🛠️ Tech Stack

- **Frontend**: Next.js 15 (App Router), TypeScript, Tailwind CSS, Shadcn UI
- **Backend**: Appwrite (Auth, Database, Storage)
- **UI Components**: Radix UI primitives with custom styling
- **Animations**: Framer Motion
- **Deployment**: Vercel (frontend), Appwrite Cloud (backend)

## 📦 Quick Start

### Prerequisites

- Node.js 18+ and npm/yarn/pnpm
- Appwrite account and project

### Installation

1. **Clone the repository**
   ```bash
   git clone https://github.com/your-username/crafted.git
   cd crafted
   ```

2. **Install dependencies**
   ```bash
   npm install
   ```

3. **Environment setup**
   ```bash
   cp .env.example .env
   ```
   
  Fill in your Appwrite configuration (server-only variables):
  ```env
  NEXT_APPWRITE_ENDPOINT=https://cloud.appwrite.io/v1
  NEXT_APPWRITE_PROJECT_ID=your_project_id
  APPWRITE_API_KEY=your_server_api_key
  ```

4. **Set up Appwrite backend (Automated)**
   ```bash
   npm run appwrite:full-setup
   ```
   
   This will automatically:
   - Create database and collections
   - Set up storage bucket
   - Configure proper schemas and indexes
   - Verify the setup

5. **Run the development server**
   ```bash
   npm run dev
   ```

6. **Configure OAuth (Optional)**
   For social login, see the [OAuth Setup Guide](docs/OAUTH_SETUP.md) to configure GitHub and Google authentication.

7. **Open your browser**
   Navigate to [http://localhost:3000](http://localhost:3000)

## 📚 Documentation

- **[Appwrite Setup Guide](docs/APPWRITE_SETUP.md)** - Detailed backend setup instructions
- **[OAuth Setup Guide](docs/OAUTH_SETUP.md)** - GitHub and Google OAuth configuration  
- **[Authentication Guide](docs/AUTHENTICATION.md)** - Complete auth system documentation
- **[Scripts Documentation](scripts/README.md)** - Setup and utility scripts guide

### Available Scripts

```bash
# Setup Appwrite backend
npm run setup:appwrite

# Verify setup is working
npm run verify:appwrite

# Complete setup + verification
npm run appwrite:full-setup

# Development
npm run dev
npm run build
npm run start
```

## 🔐 Authentication System

Crafted includes a comprehensive authentication system with:

- **Email/Password Registration & Login** with validation
- **GitHub & Google OAuth** social login
- **Password strength requirements** and security
- **Automatic user profile creation** with unique handles
- **Session management** and secure logout
- **Responsive forms** with error handling

### Testing Authentication

1. **Start development server**: `npm run dev`
2. **Visit**: `http://localhost:3000/auth`
3. **Test registration**: Create account with email/password
4. **Test login**: Sign in with credentials
5. **Test social login**: Use GitHub/Google (after OAuth setup)

For detailed authentication documentation, see [Authentication Guide](docs/AUTHENTICATION.md).

## 📁 Project Structure

```
src/
├── app/                 # Next.js 15 App Router
│   ├── globals.css     # Global styles
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page
│   ├── auth/           # Authentication pages
│   ├── dashboard/      # User dashboard
│   ├── discover/       # Project discovery
│   ├── settings/       # User settings
│   └── @[handle]/      # Dynamic portfolio pages
├── components/         # Reusable UI components
│   ├── ui/            # Base UI components (Shadcn)
│   ├── layout/        # Layout components
│   ├── sections/      # Page sections
│   ├── forms/         # Form components
│   ├── project/       # Project-related components
│   ├── profile/       # Profile components
│   └── providers/     # Context providers
├── lib/               # Utilities and configurations
│   ├── appwrite.ts    # Appwrite client setup
│   ├── utils.ts       # Utility functions
│   └── hooks/         # Custom React hooks
├── services/          # API service classes
│   ├── auth.ts        # Authentication service
│   ├── projects.ts    # Projects service
│   └── users.ts       # Users service
├── types/             # TypeScript type definitions
└── constants/         # App constants and configurations

scripts/               # Setup and utility scripts
├── setup-appwrite.js  # Automated Appwrite setup
├── verify-setup.js    # Setup verification
└── README.md          # Scripts documentation

docs/                  # Documentation
└── APPWRITE_SETUP.md  # Detailed setup guide
```

## 🚀 Deployment

### Vercel (Recommended)

1. Push your code to GitHub
2. Connect your repository to Vercel
3. Configure environment variables
4. Deploy!

### Other Platforms

The app can be deployed to any platform that supports Next.js:
- Netlify
- Railway
- DigitalOcean App Platform
- AWS Amplify

## 📖 Usage

### For Developers

1. **Sign up** for a Crafted account
2. **Complete your profile** with bio, skills, and links
3. **Add projects** with descriptions, images, and tech stacks
4. **Publish your portfolio** at `crafted.dev/@yourusername`
5. **Discover and engage** with other developers' work

### For Visitors

1. **Browse portfolios** at `/@username`
2. **Discover projects** by technology or tags
3. **Like and bookmark** interesting projects
4. **Follow creators** for updates

## 🤝 Contributing

We welcome contributions! Please see our [Contributing Guide](CONTRIBUTING.md) for details.

1. Fork the repository
2. Create a feature branch
3. Make your changes
4. Add tests if applicable
5. Submit a pull request

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

- **Documentation**: [docs.crafted.dev](https://docs.crafted.dev)
- **Discord**: [Join our community](https://discord.gg/crafted)
- **Issues**: [GitHub Issues](https://github.com/your-username/crafted/issues)
- **Email**: support@crafted.dev

## 🙏 Acknowledgments

- [Next.js](https://nextjs.org/) for the amazing React framework
- [Appwrite](https://appwrite.io/) for the backend infrastructure
- [Tailwind CSS](https://tailwindcss.com/) for the utility-first CSS
- [Shadcn UI](https://ui.shadcn.com/) for the beautiful component library
- [Radix UI](https://radix-ui.com/) for accessible primitives

---

**Built with ❤️ by [Alaric Senpai](https://devcharles.me)**


    "paths": {
      "@/*": [
        "./src/*"
      ],
      "@/components/*": [
        "./src/components/*"
      ],
      "@/lib/*": [
        "./src/lib/*"
      ],
      "@/services/*": [
        "./src/services/*"
      ],
      "@/types/*": [
        "./src/types/*"
      ],
      "@/constants/*": [
        "./src/constants/*"
      ]
    }