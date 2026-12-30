import {
  EmblaComponent,
  embla,
  h,
  Fragment,
  type JSXChildren,
} from '@thorbeck/embla';
import '@thorbeck/embla/tokens.css';
import '@thorbeck/embla/button.css';
import '@thorbeck/embla/form.css';
import '@thorbeck/embla/layout.css';
import '@thorbeck/embla/surface.css';

declare global {
  // eslint-disable-next-line @typescript-eslint/no-namespace -- Stable JSX fixture declaration.
  namespace JSX {
    interface IntrinsicElements {
      'consumer-profile-no-plugin': {
        label: string;
      };
    }
  }
}

class ConsumerProfileNoPlugin extends EmblaComponent {
  static get observedAttributes(): readonly string[] {
    return ['label'];
  }

  protected render(): void {
    this.shadowRoot?.replaceChildren(
      <button>{this.getAttribute('label') ?? 'Profile'}</button>
    );
  }
}

embla.register(ConsumerProfileNoPlugin);

const content: JSXChildren = (
  <>
    <consumer-profile-no-plugin label="Save" />
    <embla-button variant="brand" appearance="accent">Save</embla-button>
    <button className="embla-brand embla-outlined">Native button</button>
    <div className="embla-grid embla-grid-responsive">
      <article className="embla-surface">One</article>
      <section className="embla-surface">Two</section>
    </div>
  </>
);

document.body.append(content);
