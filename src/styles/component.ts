import componentStyles from './component.css?inline';

export const componentSheet = new CSSStyleSheet();
componentSheet.replaceSync(componentStyles);
