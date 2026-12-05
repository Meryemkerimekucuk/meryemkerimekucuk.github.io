const previousSection = window.location.hash.slice(1);
const movedSections = ['hakkimda', 'projeler', 'yazilar'];

if (movedSections.includes(previousSection)) {
  window.location.replace('/' + previousSection + '/');
}
