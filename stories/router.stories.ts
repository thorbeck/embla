import { EmblaComponent } from '../src/component';
import type { Meta, StoryObj } from '@storybook/web-components-vite';
import { embla } from '../src/embla';
import { h } from '../src/jsx-factory';
import { EmblaLink } from '../src/router/link';
import { EmblaRoute } from '../src/router/route';
import { EmblaRouter } from '../src/router/router';

embla.register(EmblaRouter);
embla.register(EmblaRoute);
embla.register(EmblaLink);

class StoryHomePage extends EmblaComponent {
  protected render() {
    this.shadowRoot?.replaceChildren(
      h('h2', null, 'Home'),
      h('embla-link', { href: '/articles' }, 'Go to articles')
    );
  }
}

class StoryArticlesPage extends EmblaComponent {
  protected render() {
    this.shadowRoot?.replaceChildren(
      h('h2', null, 'Articles'),
      h(
        'embla-link',
        { href: '/article/router' },
        'Open router article'
      )
    );
  }
}

class StoryArticlePage extends EmblaComponent {
  static get observedAttributes(): readonly string[] {
    return ['id'];
  }

  protected render() {
    const id = this.getAttribute('id') ?? 'unknown';
    this.shadowRoot?.replaceChildren(
      h('h2', null, `Article ${id}`),
      h('embla-link', { href: '/' }, 'Back home')
    );
  }
}

class StoryNotFoundPage extends EmblaComponent {
  protected render() {
    this.shadowRoot?.replaceChildren(
      h('h2', null, 'Not found'),
      h('embla-link', { href: '/' }, 'Back home')
    );
  }
}

[StoryHomePage, StoryArticlesPage, StoryArticlePage, StoryNotFoundPage].forEach(
  (component) => embla.register(component)
);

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
