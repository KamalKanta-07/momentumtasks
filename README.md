# Momentum Tasks

Momentum Tasks is an innovative AI-powered task management application built with Next.js, featuring advanced AI integration through Google's Genkit framework. The application combines modern UI components with intelligent task processing capabilities to enhance productivity and streamline workflow management.

## 🚀 Features

- **AI-Powered Task Management**: Leverage AI capabilities for intelligent task organization and insights
- **Modern UI Components**: Comprehensive component library built with Radix UI and Tailwind CSS
- **Genkit Integration**: Google's Genkit framework for AI development and orchestration
- **Responsive Design**: Fully responsive interface that works on all device sizes
- **TypeScript Support**: Strongly typed codebase for improved maintainability
- **Next.js 14**: Built with the latest Next.js features including App Router

## 🛠️ Tech Stack

- **Framework**: Next.js 14 (App Router)
- **Language**: TypeScript
- **Styling**: Tailwind CSS
- **UI Components**: Radix UI primitives with custom styling
- **AI Framework**: Google Genkit
- **Build Tool**: Vite/Next.js bundling
- **Package Manager**: npm

## 📁 Project Structure

```
src/
├── ai/                 # AI integration and Genkit configuration
│   ├── dev.ts          # Development-time AI utilities
│   └── genkit.ts       # Genkit framework configuration
├── app/                # Next.js application pages
│   ├── layout.tsx      # Root layout
│   ├── page.tsx        # Home page
│   └── globals.css     # Global styles
├── components/         # React components
│   ├── ui/             # Reusable UI components
│   └── MomentumTasks.tsx # Main application component
├── hooks/              # Custom React hooks
└── lib/                # Utility functions and helpers
```

## 🏗️ Installation

1. Clone the repository:
   ```bash
   git clone https://github.com/KamalKanta-07/momentumtasks.git
   cd momentumtasks
   ```

2. Install dependencies:
   ```bash
   npm install
   ```

3. Set up environment variables:
   Create a `.env.local` file in the root directory and add your configuration:
   ```
   # Genkit Configuration
   GENKIT_API_KEY=your_genkit_api_key
   
   # Other environment variables as needed
   ```

4. Run the development server:
   ```bash
   npm run dev
   ```

5. Open your browser to [http://localhost:3000](http://localhost:3000) to view the application.

## 🔧 Configuration

### Genkit Setup
The application uses Google's Genkit framework for AI capabilities. Ensure you have properly configured your API keys and services in the `src/ai/` directory.

### UI Customization
UI components are located in `src/components/ui/`. You can customize these components or create new ones following the same patterns.

## 🤖 AI Capabilities

The application integrates with Genkit to provide:
- Intelligent task categorization
- Natural language processing for task creation
- AI-powered insights and recommendations
- Automated task prioritization

## 📱 Usage

1. Launch the application
2. Create tasks using natural language
3. Utilize AI features to organize and prioritize tasks
4. Track your productivity metrics
5. Customize your workflow as needed

## 🧪 Development

To contribute to the project:

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Commit your changes (`git commit -m 'Add amazing feature'`)
5. Push to the branch (`git push origin feature/amazing-feature`)
6. Open a Pull Request

### Running Tests
```bash
npm run test
```

### Building for Production
```bash
npm run build
```

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 👥 Contributing

Contributions are welcome! Please feel free to submit a Pull Request. For major changes, please open an issue first to discuss what you would like to change.

## 🐛 Issues

If you encounter any issues, please report them in the [Issues](https://github.com/KamalKanta-07/momentumtasks/issues) section.

## 🙏 Acknowledgments

- Thanks to the Next.js team for the excellent framework
- Google Genkit for the AI development platform
- Radix UI for accessible component primitives
- Tailwind CSS for utility-first styling

---

Made with ❤️ using Next.js, TypeScript, and AI
