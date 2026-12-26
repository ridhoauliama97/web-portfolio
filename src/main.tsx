import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import './styles/base.css';
import './styles/home.css';
import './styles/story.css';
import './styles/process.css';
import './styles/sections.css';
import './styles/contact.css';
import './styles/mockups.css';
import './styles/pages.css';
import './styles/low-height.css';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <App />
  </StrictMode>,
);
