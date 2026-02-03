export interface RouteParams {
  [key: string]: string;
}

export interface RouteContext {
  params: RouteParams;
  query: URLSearchParams;
  path: string;
}

export interface RouteConfig {
  path: string;
  component?: string;
  title?: string;
  element?: HTMLElement;
}

export class EmblaRouter extends HTMLElement {
  private routes: RouteConfig[] = [];
  private notFoundRoute: RouteConfig | null = null;
  private baseRoute: RouteConfig | null = null;

  constructor() {
    super();
    this.attachShadow({ mode: 'open' });
  }

  connectedCallback() {
    this.collectRoutes();
    this.setupNavigationListeners();
    this.navigate(window.location.pathname);
  }

  disconnectedCallback() {
    window.removeEventListener('popstate', this.handlePopState);
  }

  private collectRoutes() {
    const routeElements = Array.from(this.querySelectorAll('embla-route'));
    
    for (const routeEl of routeElements) {
      const path = routeEl.getAttribute('path');
      const component = routeEl.getAttribute('component');
      const title = routeEl.getAttribute('title');
      const base = routeEl.hasAttribute('base');
      const notfound = routeEl.hasAttribute('notfound');

      const config: RouteConfig = {
        path: path || '/',
        component: component || undefined,
        title: title || undefined,
        element: routeEl as HTMLElement
      };

      if (base) {
        this.baseRoute = config;
      } else if (notfound) {
        this.notFoundRoute = config;
      } else {
        this.routes.push(config);
      }
    }
  }

  private setupNavigationListeners() {
    window.addEventListener('popstate', this.handlePopState);
    
    // Listen for navigation events from embla-link
    window.addEventListener('embla:navigate', this.handleNavigationEvent as EventListener);
  }

  private handlePopState = () => {
    this.navigate(window.location.pathname);
  };

  private handleNavigationEvent = (event: CustomEvent<{ path: string; replace?: boolean }>) => {
    const { path, replace } = event.detail;
    this.navigate(path, replace);
  };

  navigate(path: string, replace = false) {
    // Handle base route (empty or root path)
    if ((path === '/' || path === '') && this.baseRoute) {
      this.renderRoute(this.baseRoute, {});
      this.updateHistory(path, replace);
      return;
    }

    // Try to match a route
    const match = this.matchRoute(path);

    if (match) {
      this.renderRoute(match.route, match.params);
      this.updateHistory(path, replace);
    } else if (this.notFoundRoute) {
      this.renderRoute(this.notFoundRoute, {});
      this.updateHistory(path, replace);
    }
  }

  private matchRoute(path: string): { route: RouteConfig; params: RouteParams } | null {
    for (const route of this.routes) {
      const params = this.matchPattern(route.path, path);
      if (params !== null) {
        return { route, params };
      }
    }
    return null;
  }

  private matchPattern(pattern: string, path: string): RouteParams | null {
    // Convert pattern like "/article/:id" to regex
    const paramNames: string[] = [];
    const regexPattern = pattern.replace(/:[^/]+/g, (match) => {
      paramNames.push(match.substring(1)); // Remove the ':'
      return '([^/]+)';
    });

    const regex = new RegExp(`^${regexPattern}$`);
    const match = path.match(regex);

    if (!match) {
      return null;
    }

    const params: RouteParams = {};
    paramNames.forEach((name, index) => {
      params[name] = match[index + 1] || '';
    });

    return params;
  }

  private updateHistory(path: string, replace: boolean) {
    if (replace) {
      window.history.replaceState({}, '', path);
    } else if (window.location.pathname !== path) {
      window.history.pushState({}, '', path);
    }
  }

  private renderRoute(route: RouteConfig, params: RouteParams) {

    // Update document title
    if (route.title) {
      document.title = route.title;
    }

    // Clear shadow root
    if (this.shadowRoot) {
      this.shadowRoot.innerHTML = '';
    }

    // Render the component
    if (route.component) {
      const component = document.createElement(route.component);
      
      // Pass route context to the component
      if ('params' in component) {
        (component as any).params = params;
      }
      if ('query' in component) {
        (component as any).query = new URLSearchParams(window.location.search);
      }
      
      // Set params as attributes for web components
      Object.entries(params).forEach(([key, value]) => {
        component.setAttribute(key, value);
      });

      this.shadowRoot?.appendChild(component);
    } else if (route.element) {
      // Clone the route element's content
      const content = route.element.cloneNode(true) as HTMLElement;
      this.shadowRoot?.appendChild(content);
    }

    // Dispatch route change event
    this.dispatchEvent(new CustomEvent('route-change', {
      detail: {
        path: window.location.pathname,
        params,
        route: route
      },
      bubbles: true,
      composed: true
    }));
  }
}

customElements.define('embla-router', EmblaRouter);
