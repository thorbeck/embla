import {
  EmblaComponent,
  embla,
  Fragment,
  h,
  setIconRegistry,
  type JSXChildren,
} from '@thorbeck/embla';
import '@thorbeck/embla/layout.css';
import '@thorbeck/embla/surface.css';
import '@thorbeck/embla/form.css';
import '@thorbeck/embla/vite';
import { iconRegistry, type TablerIconName } from 'virtual:embla-icons';

const outlineIcon: TablerIconName = 'heart';
const filledIcon: TablerIconName = 'heart-filled';
// @ts-expect-error This name is not a Tabler filled icon.
const missingFilledIcon: TablerIconName = 'a-b-filled';
void [outlineIcon, filledIcon, missingFilledIcon];
setIconRegistry(iconRegistry);

declare global {
  namespace JSX {
    interface IntrinsicElements {
      'consumer-profile': {
        label: string;
        disabled?: boolean;
      };
    }
  }
}

class ConsumerProfile extends EmblaComponent {
  static get observedAttributes(): readonly string[] {
    return ['label', 'disabled'];
  }

  protected render(): void {
    this.shadowRoot?.replaceChildren(
      <button disabled={this.hasAttribute('disabled')}>
        {this.getAttribute('label')}
      </button>
    );
  }
}

embla.register(ConsumerProfile);

const label: JSXChildren = 'Save';
const content = (
  <>
    <consumer-profile label="Profile" disabled />
    <embla-button type="button" variant="brand">
      {label}
    </embla-button>
    <div className="embla-grid embla-grid-responsive">
      <article>Grid item</article>
    </div>
    <section className="embla-stack embla-stack-equal">
      <p>Stack item</p>
    </section>
    <article className="embla-surface">Surface card</article>
    <div className="embla-field">
      <label className="embla-label" htmlFor="consumer-name">Name</label>
      <input id="consumer-name" className="embla-control" name="name" />
    </div>
  </>
);

document.body.append(content);
