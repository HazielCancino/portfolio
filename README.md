![image](assets/readme-photo.png)
 
# World's first AI portfolio 🤖✨  

**Static portfolios are dead.**  
So I built [https://haziel.dev](https://haziel.dev)  

Instead of making you scroll endlessly, my portfolio adapts to *you*.  
Ask a question — my AI avatar replies instantly.

## 👇 What can you ask?

- 🧠 **Tech recruiter?** Ask about my stack & results  
- 💻 **Dev?** Dive into my code & mindset  
- 🧑‍🤝‍🧑 **Friend or family?** See what I’ve been working on  

---

This is not a portfolio.  
It’s a **conversation tailored to your curiosity**.

➡️ **Try it now:** [https://haziel.dev](https://haziel.dev) 
*What will you ask?*

## 🛠️ Tech Stack

- **Framework**: Next.js 15 (App Router), React 19, TypeScript
- **Styling & Motion**: Tailwind CSS v4, shadcn/ui, Framer Motion
- **AI & Tool Calling**: Vercel AI SDK (`ai` v4) + Google Gemini (`@ai-sdk/google`, default `gemini-3.5-flash-lite`), with a built-in deterministic offline fallback if no API key is configured
- **Interactive Tool Cards**: Renders live React views for projects, downloadable PDF resume, skills, experience, hobbies, and contact links

## 🚀 How to run

Want to run this project locally? Here's what you need:

### Prerequisites
- **Node.js** (v18 or higher)
- **pnpm** package manager
- **Google Gemini API key** *(optional — free tier via Google AI Studio; without a key the chat runs in offline fallback mode)*
- **GitHub token** *(optional — increases GitHub API rate limits for the star button)*

### Setup
1. **Clone the repository**
   ```bash
   git clone https://github.com/HazielCancino/portfolio.git
   cd portfolio
   ```

2. **Install dependencies**
   ```bash
   pnpm install
   ```

3. **Environment variables**
   Copy `.env.example` to `.env` in the root directory and fill in your key:
   ```env
   GOOGLE_GENERATIVE_AI_API_KEY=your_gemini_api_key_here
   GEMINI_MODEL=gemini-3.5-flash-lite
   GITHUB_TOKEN=your_github_token_here
   ```

4. **Run the development server**
   ```bash
   pnpm dev
   ```

5. **Open your browser**
   Navigate to `http://localhost:3000`

### Getting your **tokens**
- **Google Gemini API Key**: Get a free-tier key from [aistudio.google.com](https://aistudio.google.com/apikey)
- **GitHub Token**: Generate one at [github.com/settings/personal-access-tokens](https://github.com/settings/personal-access-tokens) (optional for public repos)



#### 🔖 Tags

`#AIPortfolio` `#InnovationInTech` `#DigitalResume` `#JobSearch` `#TechInnovation` `#WebDevelopment` `#FutureTech`
