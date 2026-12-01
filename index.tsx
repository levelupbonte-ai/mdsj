/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
*/

import React from 'react';
import { createRoot } from 'react-dom/client';
import App from './App';
import { NotFound } from './components/NotFound';
import { SHOP_CATEGORIES } from './constants';

const rawPath = (() => {
  try {
    return decodeURIComponent(window.location.pathname);
  } catch {
    return window.location.pathname;
  }
})();
const path = (rawPath.replace(/\/+$/, '') || '/').toLowerCase();
const known = ['/', '/index.html', '/tastings', '/concierge', '/journal', '/checkout'].includes(path) || SHOP_CATEGORIES.some((c) => '/' + c.toLowerCase() === path);

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

const root = createRoot(rootElement);
root.render(
  <React.StrictMode>
    {known ? <App /> : <NotFound name='MDSJ' source='mdsj.levelup-ecosystem.com' bg='#ffffff' fg='#18181b' accent='#18181b' />}
  </React.StrictMode>
);