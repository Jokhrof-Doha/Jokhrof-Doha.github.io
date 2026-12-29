(() => {
  const links = [...document.querySelectorAll('.row-of a')], box = document.createElement('dialog');
  box.className = 'viewer';
  box.innerHTML = '<img alt=""><div><button value="-1">Previous</button><button value="1">Next</button><button value="0">Close</button></div>';
  document.body.append(box);
  const img = box.querySelector('img'); let i = 0;
  const show = k => { i = (k + links.length) % links.length; img.src = links[i].href; img.alt = links[i].firstElementChild.alt; };
  links.forEach((a, k) => a.addEventListener('click', e => { if (e.ctrlKey || e.metaKey) return; e.preventDefault(); show(k); box.showModal(); }));
  box.addEventListener('click', e => { const v = e.target.value; v === '0' || e.target === box ? box.close() : v && show(i + +v); });
  box.addEventListener('keydown', e => { if (e.key === 'ArrowRight') show(i + 1); if (e.key === 'ArrowLeft') show(i - 1); });
})();
