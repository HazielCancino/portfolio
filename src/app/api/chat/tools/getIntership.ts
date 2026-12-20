import { tool } from 'ai';
import { z } from 'zod';

export const getInternship = tool({
  description:
    'Gives a summary of my current experience, career focus, and how to reach me. Use this tool when the user asks about my experience, availability, or hiring opportunities.',
  parameters: z.object({}),
  execute: async () => {
    return `Here’s where I’m at & what I’m open to 👇

- 🏢 **Current Role**: IT Release Management & Automation Trainee at **Tenaris TAMSA** (Oct 2026 – Present)
- 🌍 **Location**: Based in **Veracruz, Mexico** — open to **Mexico**, **US**, or **Remote** opportunities
- 🧑‍💻 **Focus**: Full-Stack Engineering, Applied AI, Data Pipelines & Enterprise Automation
- 🛠️ **Stack**: Python, TypeScript, React, Next.js, FastAPI, DuckDB, PostgreSQL, Azure DevOps, Power Automate, Office Scripts, LLM APIs
- ✅ **What I bring**: Enterprise change-control automation, end-to-end LLM products, tested data pipelines, and **C1 Bilingual** communication skills
- 🔥 I move fast, ship tested code, and I’m HUNGRYYYYY for big challenges

📬 **Contact me** via:
- Email: hazcancino@gmail.com
- LinkedIn: [linkedin.com/in/haziel-cancino](https://www.linkedin.com/in/haziel-cancino-)
- GitHub: [github.com/HazielCancino](https://github.com/HazielCancino)

Let's build cool things together ✌️
    `;
  },
});