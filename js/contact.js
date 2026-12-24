// Copies the email address, and says so where screen readers hear it too.
{
  const button = document.getElementById('copyEmail');
  const status = document.getElementById('copyStatus');
  let timer;

  button.addEventListener('click', async () => {
    try {
      await navigator.clipboard.writeText(window.SITE.email);
      button.textContent = 'Copied';
      status.textContent = 'Email address copied';
    } catch {
      button.textContent = "Couldn't copy";
      status.textContent = 'Copying failed. Select the address and copy it instead.';
    }
    clearTimeout(timer);
    timer = setTimeout(() => { button.textContent = 'Copy email'; status.textContent = ''; }, 2500);
  });
}
