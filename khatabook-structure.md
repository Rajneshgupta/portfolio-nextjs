khata-book/

Frontend (Next.js)
├── public/                     # Static assets (logos, icons, images)
├── src/
│   ├── app/                    # (Next.js 13+) App router pages
│   │   ├── layout.tsx
│   │   ├── page.tsx
│   │   └── dashboard/
│   │       ├── page.tsx
│   │       ├── components/
│   │       └── hooks/
│   ├── components/             # Shared UI components
│   ├── contexts/               # Context API (Auth, Theme, Ledger state)
│   ├── hooks/                  # Custom React hooks
│   ├── lib/                    # Utils (axios instance, API config)
│   ├── styles/                 # Tailwind / SCSS files
│   ├── types/                  # TypeScript interfaces
│   └── utils/                  # Helper functions
├── .env.local
└── package.json
