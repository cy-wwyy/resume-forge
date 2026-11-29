import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { App } from './app/App';
import { ExportPage } from './export/ExportPage';
// 只装 400 / 700 两个静态字重：可变字体在 Chromium 里会被整体转成 Type3 轮廓，
// 反而导致 PDF 文字提取异常
import '@fontsource/noto-sans-sc/chinese-simplified-400.css';
import '@fontsource/noto-sans-sc/chinese-simplified-700.css';
import './styles/app.css';
import './styles/resume.css';

const isExport = window.location.hash.startsWith('#/export');

createRoot(document.getElementById('root')!).render(
  <StrictMode>{isExport ? <ExportPage /> : <App />}</StrictMode>,
);
