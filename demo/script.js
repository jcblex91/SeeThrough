document.addEventListener('DOMContentLoaded', () => {
  const tiles = document.querySelectorAll('.tile');
  let activeTile = null;

  function closeActiveTile() {
    if (!activeTile) return;
    activeTile.classList.remove('enlarged');
    activeTile.setAttribute('aria-pressed', 'false');
    const poll = activeTile.querySelector('.poll');
    poll.setAttribute('aria-hidden', 'true');
    activeTile = null;
  }

  function openTile(tile) {
    if (activeTile && activeTile !== tile) closeActiveTile();
    tile.classList.add('enlarged');
    tile.setAttribute('aria-pressed', 'true');
    const poll = tile.querySelector('.poll');
    poll.setAttribute('aria-hidden', 'false');
    // restore vote counts
    renderResults(tile);
    activeTile = tile;
    // focus first radio option
    const firstRadio = tile.querySelector('input[type=radio]');
    if (firstRadio) firstRadio.focus();
  }

  function renderResults(tile) {
    const tileId = tile.getAttribute('data-id');
    const storageKey = `poll-data-${tileId}`;
    const defaultCounts = { yes: 0, no: 0 };
    const data = JSON.parse(localStorage.getItem(storageKey) || JSON.stringify(defaultCounts));
    const yesSpan = tile.querySelector('.result.yes .count');
    const noSpan = tile.querySelector('.result.no .count');
    yesSpan.textContent = data.yes;
    noSpan.textContent = data.no;
    const resultsDiv = tile.querySelector('.results');
    const votedKey = `voted-${tileId}`;
    const hasVoted = !!localStorage.getItem(votedKey);
    resultsDiv.setAttribute('aria-hidden', String(!hasVoted));
    // disable submit if already voted and update label
    const submit = tile.querySelector('.vote-button');
    submit.disabled = hasVoted;
    submit.textContent = hasVoted ? 'Voted!' : 'Vote';
    // hide radio inputs if already voted
    const radios = tile.querySelectorAll('input[type=radio]');
    radios.forEach(r => { r.disabled = hasVoted; });
  }

  tiles.forEach(tile => {
    tile.addEventListener('click', () => {
      const pressed = tile.getAttribute('aria-pressed') === 'true';
      if (pressed) { closeActiveTile(); } else { openTile(tile); }
    });
    tile.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        const pressed = tile.getAttribute('aria-pressed') === 'true';
        if (pressed) { closeActiveTile(); } else { openTile(tile); }
      }
    });

    // attach poll handler
    const form = tile.querySelector('.poll-form');
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const tileId = tile.getAttribute('data-id');
      const radios = form.querySelectorAll('input[type=radio]');
      let choice = null;
      radios.forEach(r => { if (r.checked) choice = r.value; });
      if (!choice) { alert('Please choose an option before voting.'); return; }
      const storageKey = `poll-data-${tileId}`;
      const data = JSON.parse(localStorage.getItem(storageKey) || JSON.stringify({ yes: 0, no: 0 }));
      data[choice] = (data[choice] || 0) + 1;
      localStorage.setItem(storageKey, JSON.stringify(data));
      // mark user as voted for this tile
      localStorage.setItem(`voted-${tileId}`, choice);
      // update UI
      renderResults(tile);
      // show animation tiny confirmation
      const submit = form.querySelector('.vote-button');
      submit.textContent = 'Voted!';
    });

    // On load, set counts
    renderResults(tile);
  });

  // Close when clicking outside any tile
  document.addEventListener('click', (e) => {
    if (!e.target.closest('.tile')) {
      closeActiveTile();
    }
  });

  // Close on escape
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeActiveTile();
  });
});
