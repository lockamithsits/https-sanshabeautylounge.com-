const categories = {
  hair: 'HAIR',
  nails: 'NAILS',
  'brows-lashes': 'BROWS & LASHES',
  makeup: 'MAKEUP',
  waxing: 'WAXING',
};
const bookingUrl = 'https://wa.me/923139333377';
const groupsNav = document.querySelector('.price-groups');
const groupHeading = document.querySelector('#group-heading');
const treatments = document.querySelector('#treatments');
const status = document.querySelector('.price-status');

function element(tag, text, className) {
  const node = document.createElement(tag);
  if (text) node.textContent = text;
  if (className) node.className = className;
  return node;
}

function renderGroup(index) {
  const group = catalogue[index];
  for (const button of groupsNav.children) {
    button.setAttribute('aria-pressed', String(Number(button.dataset.index) === index));
  }
  groupHeading.textContent = group.name;
  status.textContent = `${group.services.length} treatments`;
  treatments.replaceChildren(...group.services.map(service => {
    const treatment = element('article', '', 'treatment');
    treatment.append(element('h4', service.name));
    for (const variant of service.variants) {
      const row = element('div', '', 'variant');
      const label = variant.name || 'Request a PKR quote';
      const booking = element('a', 'Request PKR quote', 'variant-book');
      const treatmentName = [service.name, variant.name].filter(Boolean).join(' · ');
      booking.href = bookingUrl + '?text=' + encodeURIComponent('Hello SanSha, could you confirm the price in PKR and availability for ' + treatmentName + '?');
      booking.setAttribute('aria-label', 'Ask SanSha about ' + treatmentName);
      row.append(element('span', label), booking);
      treatment.append(row);
    }
    return treatment;
  }));
}

const params = new URLSearchParams(location.search);
const requestedGroup = params.get('group');
const matchingGroup = catalogue.findIndex(group => group.name === requestedGroup);
const matchingCategory = catalogue.findIndex(group => group.category === categories[params.get('category')]);

catalogue.forEach((group, index) => {
  const button = element('button');
  button.type = 'button';
  button.dataset.index = index;
  button.append(element('span', group.name), element('span', String(group.services.length), 'group-count'));
  button.addEventListener('click', () => {
    const url = new URL(location.href);
    url.searchParams.delete('category');
    url.searchParams.set('group', group.name);
    history.replaceState(null, '', url.href);
    renderGroup(index);
    if (matchMedia('(max-width: 720px)').matches) {
      groupHeading.focus({ preventScroll: true });
      groupHeading.scrollIntoView({ block: 'start' });
    }
  });
  groupsNav.append(button);
});
groupsNav.hidden = false;
renderGroup(Math.max(0, matchingGroup === -1 ? matchingCategory : matchingGroup));
const selected = groupsNav.querySelector('[aria-pressed="true"]');
groupsNav.scrollTop = selected.getBoundingClientRect().top - groupsNav.getBoundingClientRect().top;

