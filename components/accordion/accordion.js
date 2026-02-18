((Drupal, once) => {
  Drupal.behaviors.sdcnAccordion = {
    attach(context) {
      once('sdcn-accordion', '.sdcn-accordion', context).forEach((accordion) => {
        const type = accordion.dataset.type || 'single';

        accordion.querySelectorAll('.sdcn-accordion__trigger').forEach((trigger) => {
          trigger.addEventListener('click', () => {
            const isExpanded = trigger.getAttribute('aria-expanded') === 'true';
            const panel = accordion.querySelector(`#${trigger.getAttribute('aria-controls')}`);

            if (type === 'single') {
              // Collapse all others
              accordion.querySelectorAll('.sdcn-accordion__trigger[aria-expanded="true"]').forEach((t) => {
                if (t !== trigger) {
                  t.setAttribute('aria-expanded', 'false');
                  const p = accordion.querySelector(`#${t.getAttribute('aria-controls')}`);
                  if (p) p.hidden = true;
                }
              });
            }

            trigger.setAttribute('aria-expanded', String(!isExpanded));
            if (panel) panel.hidden = isExpanded;
          });
        });
      });
    },
  };
})(Drupal, once);
