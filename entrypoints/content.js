export default defineContentScript({
  matches: ['https://github.com/*'],
  async main(ctx) {
    const s = await browser.storage.local.get(['stars', 'sidebar', 'reactions', 'bots']);
    let css = '';
    if (s.stars) css += '.starring-container, li:has([data-testid*="star-button"]) { display: none !important; }';
    if (s.sidebar) css += '.Layout-sidebar, [class*="sidebarSection__"] { display: none !important; }';
    if (s.reactions) css += '.comment-reactions { display: none !important; }';
    // bot authors link to /apps/<name> instead of a user profile
    if (s.bots) css += '.js-timeline-item:has(a.author[href^="/apps/"]), [data-testid="timeline-item"]:has(a[data-testid="avatar-link"][href^="/apps/"]), article:has(a[data-testid="avatar-link"][href^="/apps/"]) { display: none !important; }';
    const style = document.createElement('style');
    style.textContent = css;
    document.head.append(style);

    const box = document.createElement('div');
    box.style.cssText = 'position: fixed; bottom: 16px; right: 16px; z-index: 9999; display: flex; gap: 4px;';
    document.body.append(box);
    render(box);
    // GitHub changes pages without reloading (and sometimes replaces <body>), so check every second
    let url = location.href;
    ctx.setInterval(() => {
      if (!box.isConnected) document.body.append(box);
      if (location.href !== url) {
        url = location.href;
        render(box);
      }
    }, 1000);
  },
});

function render(box) {
  box.replaceChildren();
  const path = location.pathname;

  const issue = path.match(/^\/[^/]+\/[^/]+\/(issues|pull)\/(\d+)/);
  if (issue) {
    addButton(box, 'Copy link', () => {
      const title = document.title.split(' · ')[0].replace(/ by \S+$/, '');
      return `[#${issue[2]} ${title}](${location.origin}${issue[0]})`;
    });
  }

  if (issue && issue[1] === 'pull') {
    addButton(box, 'Copy branch', () => getBranch());
    addButton(box, 'Copy checkout', () => `git fetch origin && git switch ${getBranch()}`);
  }

  if (path.includes('/blob/')) {
    addButton(box, 'Copy permalink', () => {
      // latest commit that touched this file, so the content is the same as now
      const sha = document.querySelector('a[href*="/commit/"]').getAttribute('href').split('/commit/')[1];
      const [repo, rest] = path.split('/blob/');
      // assumes the branch name has no "/" in it
      const file = rest.slice(rest.indexOf('/'));
      return `${location.origin}${repo}/blob/${sha}${file}${location.hash}`;
    });
  }
}

function getBranch() {
  // the second branch link in the PR header is the head branch ("into main from <branch>")
  const link = document.querySelectorAll('a[data-component="BranchName"]')[1];
  return decodeURIComponent(link.getAttribute('href').split('/tree/')[1]);
}

function addButton(box, label, getText) {
  const button = document.createElement('button');
  button.textContent = label;
  button.className = 'btn btn-sm';
  button.onclick = () => navigator.clipboard.writeText(getText());
  box.append(button);
}
