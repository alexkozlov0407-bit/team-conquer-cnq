const veyloLinks = {
  "website": "https://teamveylo.com",
  "discord": "https://discord.gg/K52B6VZ9bx"
};
for (const link of document.querySelectorAll('[data-veylo-link]')) {
  link.href = veyloLinks[link.dataset.veyloLink];
}
