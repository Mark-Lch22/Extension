const keys = ['stars', 'sidebar', 'reactions', 'bots'];

browser.storage.local.get(keys).then((saved) => {
  for (const key of keys) {
    const box = document.getElementById(key);
    box.checked = !!saved[key];
    box.onchange = () => browser.storage.local.set({ [key]: box.checked });
  }
});
