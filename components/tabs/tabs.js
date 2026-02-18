((Drupal, once) => {
  Drupal.behaviors.sdcnTabs = {
    attach(context) {
      once('sdcn-tabs', '.sdcn-tabs', context).forEach((tabs) => {
        const triggers = [...tabs.querySelectorAll('.sdcn-tabs__trigger')];

        const activate = (trigger) => {
          triggers.forEach((t) => {
            const active = t === trigger;
            t.setAttribute('aria-selected', String(active));
            t.setAttribute('tabindex', active ? '0' : '-1');
            t.classList.toggle('sdcn-tabs__trigger--active', active);
            const panel = tabs.querySelector(`#${t.getAttribute('aria-controls')}`);
            if (panel) panel.hidden = !active;
          });
        };

        triggers.forEach((trigger) => {
          trigger.addEventListener('click', () => activate(trigger));

          trigger.addEventListener('keydown', (e) => {
            const idx = triggers.indexOf(trigger);
            if (e.key === 'ArrowRight') activate(triggers[(idx + 1) % triggers.length]);
            if (e.key === 'ArrowLeft')  activate(triggers[(idx - 1 + triggers.length) % triggers.length]);
            if (e.key === 'Home')       activate(triggers[0]);
            if (e.key === 'End')        activate(triggers[triggers.length - 1]);
          });
        });
      });
    },
  };
})(Drupal, once);
