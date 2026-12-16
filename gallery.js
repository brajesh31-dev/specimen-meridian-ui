for (const button of document.querySelectorAll('button[data-install-copy]')) {
  const id = button.dataset.installCopy;
  const source = document.getElementById(id);
  const status = document.getElementById(id + '-status');
  if (!source || !status || !navigator.clipboard?.writeText) continue;
  button.hidden = false;
  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(source.textContent.trim());
      status.textContent = 'Install command copied.';
    } catch {
      source.focus();
      status.textContent = 'Copy permission wasn’t available. Select and copy the command above.';
    }
  });
}
