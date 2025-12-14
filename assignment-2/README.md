# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
# Transaction Dashboard (React + TypeScript + Vite)

โปรเจกต์นี้สร้างด้วย **React**, **TypeScript**, และ **Vite** ใช้สำหรับแสดงยอดรายได้ รายจ่าย และยอดคงเหลือ พร้อมรายการธุรกรรม

## คุณสมบัติ

- สรุปยอด Income, Expense และ Balance
- แสดง/ซ่อนรายการธุรกรรม
- รองรับ Responsive Design บน Desktop และ Mobile
- แสดงค่าเงินในรูปแบบ THB

## เทคโนโลยี

- React + TypeScript
- Vite (HMR เร็ว)
- TailwindCSS
- ESLint สำหรับ TypeScript และ React

## การติดตั้ง

```bash
git clone <your-repo-url>
cd <project-folder>
npm install
npm run dev
```

เปิดเบราว์เซอร์: [http://localhost:5173](http://localhost:5173)

## โครงสร้างไฟล์

```
src/
 ├─ components/
 │   ├─ SummaryCard.tsx
 │   └─ TransactionItem.tsx
 ├─ data/
 │   └─ transactions.ts
 ├─ App.tsx
 └─ main.tsx
```

## การปรับแต่ง

- ข้อมูลธุรกรรม: `src/data/transactions.ts`
- ปรับแต่งสไตล์: `SummaryCard.tsx`, `TransactionItem.tsx`
- ปรับ ESLint: `eslint.config.js`

## เวลาที่ใช้

ประมาณ 1.30 ชั่วโมง


