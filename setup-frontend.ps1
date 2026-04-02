$ErrorActionPreference = 'Stop'
Set-Location -Path "Frontend"

npm install
npm install -D tailwindcss postcss autoprefixer
npx tailwindcss init -p
npm install react-router-dom lucide-react clsx tailwind-merge
