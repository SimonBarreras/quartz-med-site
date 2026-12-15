// Hide entries added more than 24 hours ago, since the site is only rebuilt
// when the vault syncs and the list would otherwise go stale between builds.
document.addEventListener("nav", () => {
  const cutoff = Date.now() / 1000 - 24 * 60 * 60
  for (const section of document.querySelectorAll<HTMLElement>(".added-today")) {
    let visible = 0
    for (const item of section.querySelectorAll<HTMLElement>("li[data-added]")) {
      const fresh = Number(item.dataset.added) >= cutoff
      item.style.display = fresh ? "" : "none"
      if (fresh) visible++
    }
    const empty = section.querySelector<HTMLElement>(".added-today-empty")
    if (empty) empty.style.display = visible === 0 ? "" : "none"
  }
})
