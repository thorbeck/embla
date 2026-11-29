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

type RoutedElement = HTMLElement & Partial<RouteContext>;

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
    window.removeEventListener(
      'embla:navigate',
      this.handleNavigationEvent as EventListener
    );
  }

  private collectRoutes() {
    this.routes = [];
    this.notFoundRoute = null;
    this.baseRoute = null;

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
    const destination = new URL(path, window.location.href);
    const pathname = destination.pathname;

    // Handle base route (empty or root path)
    if ((pathname === '/' || pathname === '') && this.baseRoute) {
      this.renderRoute(this.baseRoute, {}, pathname, destination.searchParams);
      this.updateHistory(path, replace);
      return;
    }

    // Try to match a route
    const match = this.matchRoute(pathname);

    if (match) {
      this.renderRoute(
        match.route,
        match.params,
        pathname,
        destination.searchParams
      );
      this.updateHistory(path, replace);
    } else if (this.notFoundRoute) {
      this.renderRoute(
        this.notFoundRoute,
        {},
        pathname,
        destination.searchParams
      );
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
    } else if (
      `${window.location.pathname}${window.location.search}${window.location.hash}` !==
      path
    ) {
      window.history.pushState({}, '', path);
    }
  }

  private renderRoute(
    route: RouteConfig,
    params: RouteParams,
    path: string,
    query: URLSearchParams
  ) {

    // Update document title
    if (route.title) {
      document.title = route.title;
    }

    // Render the component
    if (route.component) {
      const component = document.createElement(route.component);
      const routedComponent = component as RoutedElement;

      routedComponent.params = params;
      routedComponent.query = query;
      routedComponent.path = path;

      // Set params as attributes for web components
      Object.entries(params).forEach(([key, value]) => {
        component.setAttribute(key, value);
      });

      this.shadowRoot?.replaceChildren(component);
    } else if (route.element) {
      const content = Array.from(route.element.childNodes, (node) =>
        node.cloneNode(true)
      );
      this.shadowRoot?.replaceChildren(...content);
    }

    // Dispatch route change event
    this.dispatchEvent(new CustomEvent('route-change', {
      detail: {
        path,
        params,
        route: route
      },
      bubbles: true,
      composed: true
    }));
  }
}
