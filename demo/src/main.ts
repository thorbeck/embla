import { EmblaRouter, EmblaRoute, EmblaLink } from '@thorbeck/embla';
import { DemoApp } from './components/demo-app';
import { DemoBasic } from './components/demo-basic';
import { DemoHome } from './components/demo-home';
import { DemoList } from './components/demo-list';
import { DemoArticle } from './components/demo-article';
import { DemoNotFound } from './components/demo-notfound';

// Explicitly register router elements so the registrations survive tree-shaking
// (the library's self-registration is a module-level side effect that may be
// stripped when @thorbeck/embla has "sideEffects": false in its package.json).
if (!customElements.get('embla-router')) customElements.define('embla-router', EmblaRouter);
if (!customElements.get('embla-route')) customElements.define('embla-route', EmblaRoute);
if (!customElements.get('embla-link')) customElements.define('embla-link', EmblaLink);

// Register demo custom elements
customElements.define('demo-app', DemoApp);
customElements.define('demo-basic', DemoBasic);
customElements.define('demo-home', DemoHome);
customElements.define('demo-list', DemoList);
customElements.define('demo-article', DemoArticle);
customElements.define('demo-notfound', DemoNotFound);

// Mount
const root = document.getElementById('app');
if (root) {
  root.innerHTML = '<demo-app></demo-app>';
}
