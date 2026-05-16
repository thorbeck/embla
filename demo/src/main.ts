import { EmblaRouter, EmblaRoute, EmblaLink, EmblaButton } from '@thorbeck/embla';
import { DemoBasic } from './components/demo-basic';
import { DemoHome } from './components/demo-home';
import { DemoList } from './components/demo-list';
import { DemoArticle } from './components/demo-article';
import { DemoNotFound } from './components/demo-notfound';
import { DemoButton } from './components/demo-button';

// Explicitly register router elements so the registrations survive tree-shaking
// (the library's self-registration is a module-level side effect that may be
// stripped when @thorbeck/embla has "sideEffects": false in its package.json).
if (!customElements.get('embla-router')) customElements.define('embla-router', EmblaRouter);
if (!customElements.get('embla-route')) customElements.define('embla-route', EmblaRoute);
if (!customElements.get('embla-link')) customElements.define('embla-link', EmblaLink);

if (!customElements.get('embla-button')) customElements.define('embla-button', EmblaButton);

// Register demo custom elements
customElements.define('demo-basic', DemoBasic);
customElements.define('demo-home', DemoHome);
customElements.define('demo-list', DemoList);
customElements.define('demo-article', DemoArticle);
customElements.define('demo-notfound', DemoNotFound);
customElements.define('demo-button', DemoButton);
