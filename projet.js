const form = document.querySelector('#demande');
const service = document.querySelector('#travail');
const result = document.querySelector('#resultat');
const recap = document.querySelector('#recap');
const status = document.querySelector('#statut');

document.querySelectorAll('[data-travail]').forEach((link) => {
  link.addEventListener('click', () => {
    service.value = link.dataset.travail;
    result.hidden = true;
    status.textContent = '';
  });
});

form.addEventListener('input', (event) => {
  if (event.target === recap) return;
  result.hidden = true;
  status.textContent = '';
});

form.addEventListener('submit', (event) => {
  event.preventDefault();
  const town = form.elements.commune.value.trim();
  const description = form.elements.description.value.trim();
  if (!town || !description) {
    status.textContent = 'Renseignez la commune et décrivez votre projet.';
    form.elements[town ? 'description' : 'commune'].focus();
    return;
  }
  recap.value = [
    'Bonjour, je souhaite obtenir un devis pour des travaux de toiture.',
    '',
    'Type de travaux : ' + service.value,
    'Commune : ' + town,
    '',
    description,
    '',
    'Merci.'
  ].join('\n');
  result.hidden = false;
  status.textContent = 'Votre message est prêt à copier.';
  recap.focus();
});

document.querySelector('#copier').addEventListener('click', async () => {
  try {
    await navigator.clipboard.writeText(recap.value);
    status.textContent = 'Message copié.';
  } catch {
    recap.focus();
    recap.select();
    status.textContent = 'Le texte est sélectionné. Vous pouvez le copier.';
  }
});
