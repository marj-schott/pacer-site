const siteHeader = document.querySelector('.site-header');
const siteBase = new URL('.', document.currentScript.src);
const navItems = [
  { label: 'Home', path: './', icon: 'home' },
  { label: 'Capabilities', path: './#capabilities', icon: 'info' },
  { label: 'Active Work', path: './#active-work', icon: 'info' },
  { label: 'Timeline', path: './timeline.html', icon: 'info', page: 'timeline' },
  { label: 'Scale', path: './scales.html', icon: 'info', page: 'scale' },
  { label: 'Virtual Tour', path: './#virtual-tour', icon: 'tour' },
];
const iconPaths = {
  home: 'M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z',
  info: 'M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm1 15h-2v-6h2v6zm0-8h-2V7h2v2z',
  tour: 'M18 5V2l-5 5 5 5V9h3v10H3V9h3v3l5-5-5-5v3H3c-1.1 0-2 .9-2 2v12c0 1.1.9 2 2 2h18c1.1 0 2-.9 2-2V7c0-1.1-.9-2-2-2h-3z',
};

const brand = document.createElement('a');
brand.className = 'site-brand';
brand.href = new URL('./', siteBase).href;
brand.textContent = 'PACER';
siteHeader.append(brand);

const navigation = document.createElement('nav');
navigation.className = 'site-navigation';
navigation.setAttribute('aria-label', 'Main navigation');

for (const item of navItems) {
  const link = document.createElement('a');
  link.href = new URL(item.path, siteBase).href;
  if (item.page === siteHeader.dataset.page) link.setAttribute('aria-current', 'page');

  const icon = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
  icon.setAttribute('viewBox', '0 0 24 24');
  icon.setAttribute('aria-hidden', 'true');
  const path = document.createElementNS('http://www.w3.org/2000/svg', 'path');
  path.setAttribute('d', iconPaths[item.icon]);
  icon.append(path);

  const label = document.createElement('span');
  label.textContent = item.label;
  link.append(icon, label);
  navigation.append(link);
}

siteHeader.append(navigation);
