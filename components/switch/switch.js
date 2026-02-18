((Drupal, once) => {
  Drupal.behaviors.sdcnSwitch = {
    attach(context) {
      once('sdcn-switch', '.sdcn-switch', context).forEach((btn) => {
        btn.addEventListener('click', () => {
          const checked = btn.getAttribute('aria-checked') === 'true';
          const next = !checked;
          btn.setAttribute('aria-checked', String(next));
          btn.setAttribute('data-state', next ? 'checked' : 'unchecked');
          btn.querySelector('.sdcn-switch__thumb').dataset.state = next ? 'checked' : 'unchecked';
          const input = btn.querySelector('input[type="hidden"]');
          if (input) input.value = next ? '1' : '0';
        });
      });
    },
  };
})(Drupal, once);
