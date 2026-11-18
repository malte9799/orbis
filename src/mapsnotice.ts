/** Hint on the map page: Orbis Maps moved to maps.maltee.dev – redirect or keep using this version. */

const TARGET = 'https://maps.maltee.dev';
let shown = false;

export function showMapsNotice(): void {
  if (shown) return;
  shown = true;

  const scrim = document.createElement('div');
  scrim.className = 'mn-scrim';
  scrim.innerHTML = `
    <div class="mn-dialog" role="dialog" aria-modal="true" aria-labelledby="mn-title">
      <h2 id="mn-title">Orbis Maps ist umgezogen</h2>
      <p>Orbis Maps wurde komplett umgebaut und liegt jetzt auf einer eigenen Domain:
        <strong>maps.maltee.dev</strong>.</p>
      <div class="mn-actions">
        <a class="mn-primary" href="${TARGET}">Zur neuen Version</a>
        <button type="button" class="mn-secondary">Alte Version weiter nutzen</button>
      </div>
    </div>`;
  document.body.appendChild(scrim);

  const primary = scrim.querySelector<HTMLAnchorElement>('.mn-primary')!;
  const close = () => {
    scrim.remove();
    document.removeEventListener('keydown', onKey);
    shown = false;
  };
  const onKey = (e: KeyboardEvent) => {
    if (e.key === 'Escape') close();
  };
  scrim.querySelector('.mn-secondary')!.addEventListener('click', close);
  document.addEventListener('keydown', onKey);
  primary.focus();
}
