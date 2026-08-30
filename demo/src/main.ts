import '@thorbeck/embla/reset.css';
import { EmblaRouter, EmblaRoute, EmblaLink, EmblaButton, embla } from '@thorbeck/embla';
import { DemoBasic } from './components/demo-basic';
import { DemoHome } from './components/demo-home';
import { DemoList } from './components/demo-list';
import { DemoArticle } from './components/demo-article';
import { DemoNotFound } from './components/demo-not-found';
import { DemoButton } from './components/demo-button';

// Register all custom elements (embla.register is idempotent — safe to call
// even for elements that self-register as module-level side effects).
embla.register(EmblaRouter);
embla.register(EmblaRoute);
embla.register(EmblaLink);
embla.register(EmblaButton);

embla.register(DemoBasic);
embla.register(DemoHome);
embla.register(DemoList);
embla.register(DemoArticle);
embla.register(DemoNotFound);
embla.register(DemoButton);
