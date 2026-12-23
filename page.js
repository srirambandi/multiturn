const form = document.querySelector('#verifier');
function grade() {
  const tests = new FormData(form);
  const file = tests.has('file1') && tests.has('file2');
  const features = Number(file) + Number(tests.has('block'));
  const regressions = Number(tests.has('existing'));
  document.querySelector('#feature-score').textContent = features + ' / 2';
  document.querySelector('#regression-score').textContent = regressions + ' / 1';
  document.querySelector('#total').textContent = String(features / 2 * regressions);
}
form.addEventListener('change', grade);
form.addEventListener('reset', () => requestAnimationFrame(grade));
window.addEventListener('pageshow', grade);

const viewer = document.querySelector('#viewer');
if (viewer.showModal) {
  const image = viewer.querySelector('img');
  const pane = viewer.querySelector('div');
  for (const link of document.querySelectorAll('.zoom')) {
    link.addEventListener('click', event => {
      if (event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      event.preventDefault();
      image.src = link.href;
      image.alt = link.querySelector('img').alt;
      image.classList.toggle('vertical', link.classList.contains('flow'));
      viewer.showModal();
      pane.scrollTo(0, 0);
    });
  }
  viewer.addEventListener('click', event => {
    if (event.target === viewer) viewer.close();
  });
}
