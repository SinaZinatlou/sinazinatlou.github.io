(() => {
  const button = document.querySelector('.menu-toggle');
  const nav = document.querySelector('.nav');
  if (button && nav) {
    button.addEventListener('click', () => {
      const open = nav.classList.toggle('open');
      button.setAttribute('aria-expanded', String(open));
      button.textContent = open ? 'Close' : 'Menu';
    });
    document.addEventListener('keydown', e => {
      if(e.key === 'Escape' && nav.classList.contains('open')) {
        nav.classList.remove('open'); button.setAttribute('aria-expanded','false'); button.textContent='Menu'; button.focus();
      }
    });
  }
  const query = document.getElementById('pub-search');
  const year = document.getElementById('pub-year');
  const topic = document.getElementById('pub-topic');
  const rows = [...document.querySelectorAll('.pub-row')];
  function filterPublications() {
    const words = query.value.toLowerCase().trim().split(/\s+/).filter(Boolean);
    let shown = 0;
    rows.forEach(row => {
      const text = row.textContent.toLowerCase();
      const match = words.every(word => text.includes(word)) && (!year.value || row.dataset.year === year.value) && (!topic.value || row.dataset.topics.split(' ').includes(topic.value));
      row.hidden = !match; if (match) shown++;
    });
    document.getElementById('pub-count').textContent = shown + ' of ' + rows.length + ' publications';
    document.getElementById('no-results').hidden = shown > 0;
  }
  if(query && year && topic) {
    const selectedTopic = new URLSearchParams(location.search).get('topic');
    if(selectedTopic && [...topic.options].some(o=>o.value===selectedTopic)) topic.value=selectedTopic;
    query.addEventListener('input', filterPublications); year.addEventListener('change', filterPublications); topic.addEventListener('change', filterPublications);
    filterPublications();
  }
})();
