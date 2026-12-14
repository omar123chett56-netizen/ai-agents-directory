export const categories = [
  { id: "all", label: "الكل" },
  { id: "chat", label: "محادثة" },
  { id: "coding", label: "برمجة" },
  { id: "images", label: "صور" },
  { id: "productivity", label: "إنتاجية" },
  { id: "automation", label: "أتمتة" },
  { id: "search", label: "بحث" },
];

export const agents = [
  { id: "chatgpt", name: "ChatGPT", description: "مساعد ذكاء اصطناعي للمحادثة والكتابة والتحليل والبرمجة.", category: "chat", url: "https://chatgpt.com/", icon: "💬", tags: ["عربي", "إنجليزي", "متعدد"], featured: true },
  { id: "claude", name: "Claude", description: "مساعد محادثة من Anthropic للمهام النصية والبرمجة والتحليل.", category: "chat", url: "https://claude.ai/", icon: "🤖", tags: ["إنجليزي", "متعدد"], featured: true },
  { id: "gemini", name: "Gemini", description: "مساعد ذكاء اصطناعي من Google للبحث والإبداع والإنتاجية.", category: "chat", url: "https://gemini.google.com/", icon: "✨", tags: ["عربي", "إنجليزي", "متعدد"], featured: true },
  { id: "perplexity", name: "Perplexity", description: "محرك إجابات ذكي يعتمد على البحث والمصادر.", category: "search", url: "https://www.perplexity.ai/", icon: "🔎", tags: ["إنجليزي", "متعدد", "بحث"], featured: true },
  { id: "copilot", name: "Microsoft Copilot", description: "مساعد ذكاء اصطناعي من Microsoft للعمل والكتابة والبحث.", category: "productivity", url: "https://copilot.microsoft.com/", icon: "🧭", tags: ["عربي", "إنجليزي", "متعدد"], featured: false },
  { id: "github-copilot", name: "GitHub Copilot", description: "مساعد برمجة يقترح الشيفرة ويشرحها ويساعد في إنجاز المهام.", category: "coding", url: "https://github.com/features/copilot", icon: "🐙", tags: ["إنجليزي", "برمجة"], featured: true },
  { id: "midjourney", name: "Midjourney", description: "منصة لتوليد الصور الفنية من الأوصاف النصية.", category: "images", url: "https://www.midjourney.com/", icon: "🎨", tags: ["إنجليزي", "صور"], featured: true },
  { id: "cursor", name: "Cursor", description: "محرر شيفرة يعتمد على الذكاء الاصطناعي لتسريع تطوير البرمجيات.", category: "coding", url: "https://cursor.com/", icon: "⚡", tags: ["إنجليزي", "برمجة"], featured: true },
  { id: "replit-agent", name: "Replit Agent", description: "وكيل برمجي يساعد في بناء التطبيقات وتشغيلها ونشرها.", category: "coding", url: "https://replit.com/ai", icon: "🛠️", tags: ["إنجليزي", "برمجة", "نشر"], featured: false },
  { id: "v0", name: "v0", description: "أداة من Vercel لإنشاء واجهات وتطبيقات ويب من خلال الأوامر النصية.", category: "coding", url: "https://v0.dev/", icon: "🚀", tags: ["إنجليزي", "واجهات", "برمجة"], featured: true },
  { id: "notion-ai", name: "Notion AI", description: "مساعد مدمج في Notion للكتابة والبحث والتنظيم وأتمتة المهام.", category: "productivity", url: "https://www.notion.com/product/ai", icon: "📝", tags: ["إنجليزي", "متعدد", "إنتاجية"], featured: false },
  { id: "jasper", name: "Jasper", description: "منصة ذكاء اصطناعي لإنشاء المحتوى التسويقي وإدارة الحملات.", category: "productivity", url: "https://www.jasper.ai/", icon: "📣", tags: ["إنجليزي", "تسويق", "كتابة"], featured: false },
  { id: "zapier-ai", name: "Zapier AI", description: "أتمتة سير العمل وربط التطبيقات باستخدام الذكاء الاصطناعي.", category: "automation", url: "https://zapier.com/ai", icon: "🔗", tags: ["إنجليزي", "أتمتة", "تكاملات"], featured: false },
  { id: "autogpt", name: "AutoGPT", description: "إطار مفتوح المصدر لبناء وكلاء مستقلين ينفذون أهدافاً متعددة الخطوات.", category: "automation", url: "https://github.com/Significant-Gravitas/AutoGPT", icon: "🧠", tags: ["إنجليزي", "وكلاء", "مفتوح المصدر"], featured: false },
  { id: "agentgpt", name: "AgentGPT", description: "أداة تجريبية لتشغيل وكلاء ذكاء اصطناعي من المتصفح.", category: "automation", url: "https://agentgpt.reworkd.ai/en", icon: "🧩", tags: ["إنجليزي", "وكلاء", "تجريبي"], featured: false },
  { id: "crewai", name: "CrewAI", description: "منصة لبناء وإدارة فرق من وكلاء الذكاء الاصطناعي لأتمتة المهام.", category: "automation", url: "https://crewai.com/", icon: "👥", tags: ["إنجليزي", "وكلاء", "أتمتة"], featured: false },
  { id: "langchain-agents", name: "LangChain Agents", description: "إطار لبناء تطبيقات ووكلاء ذكاء اصطناعي يستخدمون أدوات وسياقات.", category: "automation", url: "https://www.langchain.com/", icon: "🦜", tags: ["إنجليزي", "وكلاء", "مطورون"], featured: false },
  { id: "huggingface-chat", name: "Hugging Face Chat", description: "مساعد محادثة مفتوح من Hugging Face يعتمد على نماذج مفتوحة.", category: "chat", url: "https://huggingface.co/chat/", icon: "🤗", tags: ["إنجليزي", "متعدد", "مفتوح المصدر"], featured: false },
  { id: "lovable", name: "Lovable", description: "منصة تبني تطبيقات ويب كاملة من وصف نصي دون كتابة شيفرة.", category: "coding", url: "https://lovable.dev/", icon: "💜", tags: ["إنجليزي", "برمجة", "واجهات"], featured: false },
  { id: "bolt-new", name: "Bolt", description: "أداة لإنشاء تطبيقات ويب وتشغيلها ونشرها مباشرة من المتصفح.", category: "coding", url: "https://bolt.new/", icon: "🔩", tags: ["إنجليزي", "برمجة", "نشر"], featured: false },
  { id: "n8n", name: "n8n", description: "منصة مفتوحة المصدر لأتمتة سير العمل وبناء وكلاء ذكاء اصطناعي.", category: "automation", url: "https://n8n.io/", icon: "🔀", tags: ["إنجليزي", "أتمتة", "مفتوح المصدر"], featured: false },
  { id: "runway", name: "Runway", description: "أدوات ذكاء اصطناعي لتوليد الفيديو والصور وتحريرها.", category: "images", url: "https://runwayml.com/", icon: "🎬", tags: ["إنجليزي", "فيديو", "صور"], featured: false },
];

export const categoryLabels = Object.fromEntries(
  categories.map((category) => [category.id, category.label])
);
