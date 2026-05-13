/** inject css by taking the file url and file name */
export function injectCSS(href, name) {
  if (document.querySelector(`link[data-component="${name}"]`)) return;
  const link = document.createElement('link');
  link.rel  = 'stylesheet';
  link.href = href;
  link.dataset.component = name;
  document.head.appendChild(link);
}
