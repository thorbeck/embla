declare module '*.module.css?inline' {
  const styles: string;
  export default styles;
}

declare module '*.css?inline' {
  const styles: string;
  export default styles;
}

declare module '*.lean?raw' {
  const source: string;
  export default source;
}
