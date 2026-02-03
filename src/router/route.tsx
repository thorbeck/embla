export class EmblaRoute extends HTMLElement {
  // This component is purely declarative - it doesn't render anything
  // The embla-router reads its attributes to build the route table
  
  connectedCallback() {
    // Hide this element as it's only used for configuration
    this.style.display = 'none';
  }
}

customElements.define('embla-route', EmblaRoute);
