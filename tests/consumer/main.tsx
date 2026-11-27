import {
  EmblaComponent,
  embla,
  Fragment,
  h,
  type JSXChildren,
} from '@thorbeck/embla';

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
    <embla-button type="button" variant="primary">
      {label}
    </embla-button>
  </>
);

document.body.append(content);
