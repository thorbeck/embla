import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { embla } from '../src/embla';
import { EmblaLink } from '../src/router/link';
import { EmblaRoute } from '../src/router/route';
import { EmblaRouter } from '../src/router/router';

embla.register(EmblaRouter);
embla.register(EmblaRoute);
embla.register(EmblaLink);

class StoryHomePage extends HTMLElement {
  connectedCallback() {
    this.innerHTML = '<h2>Home</h2><embla-link href="/articles">Go to articles</embla-link>';
  }
}

class StoryArticlesPage extends HTMLElement {
  connectedCallback() {
    this.innerHTML = '<h2>Articles</h2><embla-link href="/article/router">Open router article</embla-link>';
  }
}

class StoryArticlePage extends HTMLElement {
  static get observedAttributes() {
    return ['id'];
  }

  connectedCallback() {
    this.render();
  }

  attributeChangedCallback() {
    this.render();
  }

  private render() {
    const id = this.getAttribute('id') ?? 'unknown';
    this.innerHTML = `<h2>Article ${id}</h2><embla-link href="/">Back home</embla-link>`;
  }
}

class StoryNotFoundPage extends HTMLElement {
  connectedCallback() {
    this.innerHTML = '<h2>Not found</h2><embla-link href="/">Back home</embla-link>';
  }
}

const defineOnce = (tagName: string, ctor: CustomElementConstructor) => {
  if (!customElements.get(tagName)) {
    customElements.define(tagName, ctor);
  }
};

defineOnce('story-home-page', StoryHomePage);
defineOnce('story-articles-page', StoryArticlesPage);
defineOnce('story-article-page', StoryArticlePage);
defineOnce('story-not-found-page', StoryNotFoundPage);

type RouterArgs = {
  initialPath: string;
};

const meta: Meta<RouterArgs> = {
  title: 'Router/EmblaRouter',
  render: ({ initialPath }) => {
    const wrapper = document.createElement('div');
    wrapper.innerHTML = `
      <embla-router>
        <embla-route path="/" component="story-home-page" title="Storybook Router Home"></embla-route>
        <embla-route path="/articles" component="story-articles-page" title="Storybook Router Articles"></embla-route>
        <embla-route path="/article/:id" component="story-article-page" title="Storybook Router Article"></embla-route>
        <embla-route notfound component="story-not-found-page" title="Storybook Router Not Found"></embla-route>
      </embla-router>
    `;

    const router = wrapper.querySelector('embla-router') as EmblaRouter | null;
    if (router) {
      requestAnimationFrame(() => {
        router.navigate(initialPath, true);
      });
    }

    return wrapper;
  },
  args: {
    initialPath: '/',
  },
  argTypes: {
    initialPath: {
      control: { type: 'text' },
    },
  },
  parameters: {
    docs: {
      description: {
        component:
          'Router stories set an explicit initial route because Storybook runs in an iframe path context.',
      },
    },
  },
};

export default meta;

type Story = StoryObj<RouterArgs>;

export const HomeRoute: Story = {};

export const DynamicRouteParam: Story = {
  args: {
    initialPath: '/article/router',
  },
};

export const NotFoundRoute: Story = {
  args: {
    initialPath: '/does-not-exist',
  },
};
