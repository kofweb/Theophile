function copyEmail(e) {
    e.preventDefault();
    navigator.clipboard.writeText('theophilekoffieklu@email.com').then(() => {
      const t = document.getElementById('toast');
      t.classList.add('show');
      setTimeout(() => t.classList.remove('show'), 2200);
    });
  }