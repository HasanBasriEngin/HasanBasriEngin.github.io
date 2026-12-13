export type Lang = "en" | "tr";

export interface Bilingual {
  en: string;
  tr: string;
}

export interface Project {
  name: string;
  desc: Bilingual;
  tags: string[];
  // Leave out for private repositories: the card is then shown without a link.
  href?: string;
  // Short context line under the title, e.g. team size and contribution.
  role?: Bilingual;
  demo?: string;
}

export const SITE_URL = "https://hasanbasri.me/";

export const profile = {
  name: "Hasan Basri Engin",
  // Local file in public/. Swap it there (keep the name) to change the photo,
  // or point this at a URL. Falls back to initials if it fails to load.
  avatar: "/avatar.png",
  role: {
    en: "Software Engineering student — AI & Machine Learning",
    tr: "Yazılım Mühendisliği öğrencisi — Yapay Zeka ve Makine Öğrenmesi",
  } satisfies Bilingual,
  university: {
    en: "Ankara Science University · 4th year",
    tr: "Ankara Bilim Üniversitesi · 4. sınıf",
  } satisfies Bilingual,
  focus: {
    en: "AI · ML · Cybersecurity",
    tr: "YZ · ML · Siber Güvenlik",
  } satisfies Bilingual,
  bio: {
    en: "A software engineering student focused on AI and machine learning: deep learning, speech and audio models, and LLM-powered applications. I take models from training and evaluation all the way into working full-stack products. On the side I work on cybersecurity, mainly blue team and SOC, and I am preparing for the HTB CDSA and CCNA certifications.",
    tr: "Yapay zeka ve makine öğrenmesine odaklanan bir yazılım mühendisliği öğrencisiyim: derin öğrenme, ses ve konuşma modelleri, LLM tabanlı uygulamalar. Modelleri eğitip değerlendirmekten çalışan tam yığın ürünlere dönüştürmeye kadar uçtan uca geliştiriyorum. Yan alan olarak siber güvenlikle, özellikle blue team ve SOC tarafıyla ilgileniyorum; HTB CDSA ve CCNA sertifikalarına hazırlanıyorum.",
  } satisfies Bilingual,
};

export const socials = [
  {
    label: "GitHub",
    href: "https://github.com/HasanBasriEngin",
    icon: "github" as const,
  },
  {
    label: "Hack The Box",
    href: "https://profile.hackthebox.com/profile/019fa249-02c8-70af-b61b-51e1c9e1d1a3",
    icon: "htb" as const,
  },
  {
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/hasan-basri-engin-732060276/",
    icon: "linkedin" as const,
  },
  {
    label: "Instagram",
    href: "https://www.instagram.com/hsn_bsri_engn/",
    icon: "instagram" as const,
  },
  {
    label: "Credly",
    href: "https://www.credly.com/users/hasan-basri-engin",
    icon: "credly" as const,
  },
  {
    label: "hasanbasriengin61@gmail.com",
    // Opens the visitor's own default mail app with the address pre-filled
    // in the To field.
    href: "mailto:hasanbasriengin61@gmail.com",
    icon: "mail" as const,
  },
];

// Shown in this order: team projects first, then my own projects.
export const projects: Project[] = [
  {
    name: "Student Information System (OBS)",
    role: {
      en: "Team project · 91 commits · 16 merged PRs",
      tr: "Ekip projesi · 91 commit · 16 birleştirilmiş PR",
    },
    desc: {
      en: "Ankara Science University's student information system, built by a team of six. I worked on course registration, academic term activation and the security pipeline: gitleaks secret scanning and automated security validation.",
      tr: "Ankara Bilim Üniversitesi için altı kişilik bir ekiple geliştirdiğimiz öğrenci bilgi sistemi. Ders kaydı, akademik dönem aktivasyonu ve güvenlik hattı üzerinde çalıştım: gitleaks ile gizli anahtar taraması ve otomatik güvenlik doğrulaması.",
    },
    tags: [".NET 10", "C#", "React", "PostgreSQL", "gitleaks"],
    href: "https://github.com/sertugser/abu-sis",
  },
  {
    name: "Voice Translation Meeting Assistant",
    role: {
      en: "Team project · 148 commits · private repository",
      tr: "Ekip projesi · 148 commit · özel repo",
    },
    desc: {
      en: "A local-first meeting assistant that captures microphone and browser-tab audio, shows live transcription and translation, and saves transcripts and meeting notes.",
      tr: "Mikrofon ve tarayıcı sekmesi sesini yakalayıp canlı transkripsiyon ve çeviri gösteren, toplantı dökümünü ve notlarını kaydeden yerel öncelikli bir toplantı asistanı.",
    },
    tags: ["TypeScript", "Node.js", "Speech Recognition", "Machine Translation"],
  },
  {
    name: "SupportDesk AI",
    role: {
      en: "Team project · 13 merged PRs",
      tr: "Ekip projesi · 13 birleştirilmiş PR",
    },
    desc: {
      en: "A multi-business AI customer support assistant. I built the multi-provider LLM client (Claude, Gemini, OpenRouter, self-hosted), the chat API with conversation logging and the business admin panel.",
      tr: "Birden çok işletmeye hizmet veren yapay zeka destekli müşteri destek asistanı. Çok sağlayıcılı LLM istemcisini (Claude, Gemini, OpenRouter, kendi sunucu), konuşma kaydı tutan sohbet API'sini ve işletme panelini geliştirdim.",
    },
    tags: ["Python", "LLM", "Claude", "Gemini", "OpenRouter"],
    href: "https://github.com/sertugser/supportdesk-ai",
  },
  {
    name: "GenApp .NET",
    role: {
      en: "Team project · 11 merged PRs",
      tr: "Ekip projesi · 11 birleştirilmiş PR",
    },
    desc: {
      en: "Test-driven modernization of IBM's CICS General Insurance Application from COBOL to ASP.NET Core. I analysed and rebuilt the home, commercial and life policy operations and moved the sample data to PostgreSQL.",
      tr: "IBM'in CICS Genel Sigorta Uygulamasının COBOL'dan ASP.NET Core'a test güdümlü modernizasyonu. Konut, ticari ve hayat sigortası poliçe işlemlerini analiz edip yeniden yazdım, örnek verileri PostgreSQL'e taşıdım.",
    },
    tags: ["C#", "ASP.NET Core", "COBOL", "PostgreSQL"],
    href: "https://github.com/sertugser/genapp-dotnet",
  },
  {
    name: "Fig LMS",
    role: {
      en: "Team project · 5 merged PRs",
      tr: "Ekip projesi · 5 birleştirilmiş PR",
    },
    desc: {
      en: "AI-assisted modernization of selected Moodle subsystems. I wrote the security KPI baseline, extracted Moodle's login and role rules, ran load tests against Moodle and redesigned the frontend.",
      tr: "Moodle'ın seçili alt sistemlerinin yapay zeka destekli modernizasyonu. Güvenlik KPI temelini yazdım, Moodle'ın giriş ve rol kurallarını çıkardım, Moodle ile yük testleri yaptım ve arayüzü yeniden tasarladım.",
    },
    tags: ["Java", "TypeScript", "Load Testing", "Security"],
    href: "https://github.com/sertugser/fig-lms",
  },
  {
    name: "Flower Classifier",
    role: {
      en: "My project · private repository",
      tr: "Kendi projem · özel repo",
    },
    desc: {
      en: "Recognizes 102 flower species, for a course competition scored on accuracy, CPU speed and model size. I distilled large teachers (DINOv2, BioCLIP 2, ConvNeXt) into an 8.5 MB EfficientNet-B0 that reaches 99% top-1 on the Oxford 102 test set at about 12 ms per image on CPU.",
      tr: "Doğruluk, CPU hızı ve model boyutuyla puanlanan bir ders yarışması için 102 çiçek türünü tanıyan bir model. Büyük öğretmen modellerden (DINOv2, BioCLIP 2, ConvNeXt) knowledge distillation ile 8,5 MB'lık bir EfficientNet-B0 eğittim; Oxford 102 testinde %99 top-1 doğruluğa, CPU'da görüntü başına yaklaşık 12 ms'ye ulaşıyor.",
    },
    tags: ["PyTorch", "Knowledge Distillation", "DINOv2", "EfficientNet", "TorchScript"],
  },
  {
    name: "OmniSpeech",
    role: {
      en: "My project · team of five",
      tr: "Kendi projem · beş kişilik ekip",
    },
    desc: {
      en: "A hybrid DSP and deep-learning desktop app for speech transformation: emotion conversion, voice cloning, gender and age morphing, and singing voice synthesis.",
      tr: "DSP ve derin öğrenmeyi birleştiren bir ses dönüştürme masaüstü uygulaması: duygu aktarımı, ses klonlama, cinsiyet ve yaş değiştirme, şarkı sesi sentezi.",
    },
    tags: ["PyTorch", "Transformers", "librosa", "ONNX Runtime", "FastAPI", "Tauri"],
    href: "https://github.com/HasanBasriEngin/OmniSpeech-A-Hybrid-DSP-Voice-Transformation",
  },
  {
    name: "Automated Assessment Website",
    role: {
      en: "My project · team of four",
      tr: "Kendi projem · dört kişilik ekip",
    },
    desc: {
      en: "An AI-powered English learning platform with writing analysis, speaking assessment and quiz generation, using several LLM providers with automatic failover.",
      tr: "Yazma analizi, konuşma değerlendirmesi ve quiz üretimi yapan yapay zeka destekli bir İngilizce öğrenme platformu; birden çok LLM sağlayıcısını otomatik yedeklemeyle kullanır.",
    },
    tags: ["Gemini", "Groq", "React", "TypeScript", "Node.js"],
    href: "https://github.com/HasanBasriEngin/Automated-Assessment-Website",
  },
  {
    name: "Screen Share Privacy Guard",
    role: {
      en: "My project",
      tr: "Kendi projem",
    },
    desc: {
      en: "A Chrome extension that detects and blurs personal data while you share your screen: card numbers (Luhn-validated), national IDs, IBANs, phone numbers, addresses and secrets.",
      tr: "Ekran paylaşırken kişisel verileri bulup bulanıklaştıran bir Chrome eklentisi: kart numaraları (Luhn doğrulamalı), TC kimlik, IBAN, telefon, adres ve gizli anahtarlar.",
    },
    tags: ["JavaScript", "Chrome Extension", "Privacy"],
    href: "https://github.com/HasanBasriEngin/screen-share-privacy-guard",
  },
  {
    name: "PrintShop",
    role: {
      en: "My project · live at bulut3dbaski.com",
      tr: "Kendi projem · bulut3dbaski.com'da yayında",
    },
    desc: {
      en: "A fully featured e-commerce site built for selling 3D-printed products, with payment infrastructure, a database layer and Google authentication.",
      tr: "3D baskı ürünlerinin satışı için geliştirilmiş, tam işlevli bir e-ticaret sitesi; ödeme altyapısı, veritabanı ve Google Auth bağlantılarını içerir.",
    },
    tags: ["React", "TypeScript", "Supabase", "Tailwind CSS"],
    href: "https://github.com/HasanBasriEngin/printshop-ecommerce-web-site",
  },
];

export const skillGroups: { title: Bilingual; items: string[] }[] = [
  {
    title: { en: "Machine Learning", tr: "Makine Öğrenmesi" },
    items: ["PyTorch", "TensorFlow", "scikit-learn", "Hugging Face Transformers", "ONNX Runtime", "NumPy", "Pandas", "SciPy", "Jupyter"],
  },
  {
    title: { en: "Speech, Vision & LLMs", tr: "Ses, Görüntü ve LLM" },
    items: ["librosa", "Speech Recognition", "Voice Conversion", "OpenCV", "Knowledge Distillation", "Quantization", "Claude API", "Gemini API", "Groq", "OpenRouter"],
  },
  {
    title: { en: "Languages", tr: "Diller" },
    items: ["Python", "TypeScript", "JavaScript", "C#", "Java", "C++", "SQL"],
  },
  {
    title: { en: "Backend & Web", tr: "Backend ve Web" },
    items: ["FastAPI", ".NET", "Node.js", "React", "Next.js", "Tailwind CSS", "Vite", "Streamlit"],
  },
  {
    title: { en: "Security", tr: "Güvenlik" },
    items: ["Kali Linux", "Wireshark", "Burp Suite", "Metasploit", "OWASP", "gitleaks"],
  },
  {
    title: { en: "Infra & Tools", tr: "Altyapı & Araçlar" },
    items: ["Linux", "Git", "GitHub Actions", "VMware", "PostgreSQL", "SQL Server", "Supabase", "Firebase", "Vercel", "Raspberry Pi"],
  },
];
