import { h } from '@thorbeck/embla';

export class DemoApp extends HTMLElement {
  connectedCallback() {
    this.render();
  }

  render() {
    this.innerHTML = '';

    const app = h(
      'embla-router',
      null,
      h('embla-route', { path: '/', component: 'demo-home', title: 'Embla Demo' }),
      h('embla-route', { path: '/articles', component: 'demo-list', title: 'Embla Demo — Articles' }),
      h('embla-route', { path: '/article/:id', component: 'demo-article', title: 'Embla Demo — Article' }),
      h('embla-route', { notfound: true, component: 'demo-notfound', title: '404 — Not Found' }),
    ) as HTMLElement;

    this.appendChild(app);
  }
}
