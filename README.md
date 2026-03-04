# Digital Resume with Matcher

A modern, interactive digital resume featuring an AI-powered resume matcher that analyzes job descriptions against your resume to identify skill gaps and alignment.

## 🚀 Features

### Core Resume
- **Interactive Resume**: Modern, responsive design built with Next.js and Tailwind CSS
- **Tech Stack Showcase**: Visual display of technical skills and technologies
- **Project Portfolio**: Experience and projects displayed using the STAR (Situation, Action, Result) methodology
- **Contact Integration**: Easy access to email, GitHub, LinkedIn, and other contact methods

### AI Resume Matcher
- **Smart Analysis**: Compares job descriptions against your resume using keyword matching
- **Gemini AI Integration**: Optional AI-powered analysis for deeper insights
- **Visual Feedback**: Radial gauge showing compatibility score
- **Gap Analysis**: Identifies missing keywords and skills
- **Actionable Insights**: Provides specific recommendations for improvement
- **Multiple Input Methods**: 
  - Manual text input
  - PDF upload
  - Use Charlotte's profile (pre-configured professional profile)

## 🛠 Tech Stack

### Frontend
- **Next.js 16** - React framework with App Router
- **TypeScript** - Type-safe JavaScript
- **Tailwind CSS 4** - Utility-first CSS framework
- **Radix UI** - Accessible component primitives
- **Lucide React** - Beautiful SVG icons

### Backend
- **Next.js API Routes** - Serverless API endpoints
- **Google Generative AI** - AI-powered analysis (optional)
- **TypeScript** - Server-side type safety

### Development Tools
- **ESLint** - Code linting
- **PostCSS** - CSS processing
- **Vercel** - Deployment platform

## 📦 Installation

### Prerequisites
- Node.js (version 18 or higher)
- npm or yarn package manager

### Setup Instructions

1. **Clone the repository**
   ```bash
   git clone https://github.com/CharlotteGuo05/digital-resume-with-matcher.git
   cd digital-resume-with-matcher
   ```

2. **Install dependencies**
   ```bash
   npm install
   # or
   yarn install
   ```

3. **Environment Configuration**
   
   Copy the example environment file:
   ```bash
   cp .env.local.example .env.local
   ```

   **For Basic Functionality (Keyword Matching Only):**
   No additional configuration required. The resume matcher will work with basic keyword analysis.

   **For AI-Powered Analysis (Optional):**
   - Get a Gemini API key from [Google AI Studio](https://makersuite.google.com/app/apikey)
   - Add your API key to `.env.local`:
     ```
     GEMINI_API_KEY=your_api_key_here
     ```

4. **Start the development server**
   ```bash
   npm run dev
   # or
   yarn dev
   ```

5. **Open your browser**
   Visit [http://localhost:3000](http://localhost:3000) to view the application

## 🎯 Usage

### Viewing the Resume
The main page displays Charlotte's professional resume with:
- Hero section with contact information
- Experience & Projects section using STAR methodology
- Tech Stack visualization
- Contact links and social media

### Using the Resume Matcher

1. **Navigate to the Resume Matcher Section**
   Scroll down to find the "Resume Matcher" section on the main page.

2. **Input Job Description**
   - Paste the full job posting in the left text area
   - The system will analyze the description for technical keywords

3. **Provide Your Resume**
   Choose one of three options:
   
   **Option A: Use Charlotte's Profile (Recommended for Demo)**
   - Toggle the switch to "Use Charlotte's Profile"
   - The system automatically uses the professional profile from this site
   - No manual input required

   **Option B: Manual Input**
   - Toggle the switch to manual mode
   - Paste your resume text in the right text area

   **Option C: PDF Upload**
   - Toggle the switch to manual mode
   - Click "Upload PDF Resume" and select your resume file
   - The system will extract text from the PDF

4. **Analyze Compatibility**
   - Click "Compare & Analyze"
   - The system will process both documents and provide results

5. **Review Results**
   The analysis provides:
   - **Compatibility Score**: Radial gauge showing percentage match
   - **Matched Skills**: Technical keywords found in both documents
   - **Missing Keywords**: Important skills from the job description not found in your resume
   - **Actionable Insights**: Specific recommendations for improvement
   - **AI Analysis** (if Gemini API is configured): Detailed assessment from AI

## 🔧 Configuration

### Environment Variables

| Variable | Required | Description |
|----------|----------|-------------|
| `GEMINI_API_KEY` | No | Google Gemini API key for AI-powered analysis |

### Customization

**Adding New Projects:**
Edit `components/projects-section.tsx` and add new items to the `projects` array following the existing structure.

**Modifying Tech Stack:**
Update the `techStack` array in `components/tech-stack-section.tsx` to reflect your skills.

**Customizing Profile Data:**
Modify the `extractProfileData()` function in `components/resume-matcher-section.tsx` to change what information is used when "Charlotte's Profile" is selected.

## 🚀 Deployment

### Vercel (Recommended)
This project is optimized for Vercel deployment:

1. Push your code to a Git repository
2. Connect your repository to [Vercel](https://vercel.com/)
3. Vercel will automatically detect the Next.js project and configure the build
4. For AI features, add your `GEMINI_API_KEY` in the Vercel environment variables

### Other Platforms
The project can be deployed on any platform that supports Node.js applications. Ensure you have the required environment variables configured.

## 🤖 AI Features

### How It Works
The resume matcher uses two analysis methods:

1. **Keyword Matching (Always Available)**
   - Scans job descriptions for technical keywords
   - Compares against resume content
   - Provides basic compatibility scoring

2. **Gemini AI Analysis (Optional)**
   - Uses Google's Gemini model for deeper analysis
   - Provides more nuanced insights and recommendations
   - Requires API key configuration

### Analysis Process
1. Extract technical keywords from job description
2. Compare against resume content
3. Calculate compatibility score
4. Generate actionable recommendations
5. (Optional) Provide AI-powered detailed analysis

## 📱 Responsive Design

The application is fully responsive and works on:
- Desktop computers
- Tablets
- Mobile devices

All components adapt to different screen sizes for optimal viewing experience.

## 🎨 Design Features

- **Dark/Light Mode**: Automatic theme detection
- **Accessibility**: Built with accessibility best practices
- **Performance**: Optimized for fast loading and smooth interactions
- **Modern UI**: Clean, professional design suitable for professional use

## 🤝 Contributing

Contributions are welcome! Please feel free to submit a Pull Request.

## 📄 License

This project is open source and available under the [MIT License](LICENSE).

## 🙏 Acknowledgments

- Built with [Next.js](https://nextjs.org/) and [Tailwind CSS](https://tailwindcss.com/)
- Icons from [Lucide](https://lucide.dev/)
- Components from [Radix UI](https://www.radix-ui.com/)
- AI analysis powered by [Google Gemini](https://ai.google.dev/gemini-api)
