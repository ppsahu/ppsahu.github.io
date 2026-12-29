const selector = '.section-top, .impact, .project, .experience-layout, .skill-card, .education-grid article, .contact';
const completed = new WeakMap<HTMLElement, WeakSet<Element>>();

export function scrollReveal(node: HTMLElement, initial: {category:string;paused:boolean}) {
const revealed=completed.get(node) ?? new WeakSet<Element>();
completed.set(node, revealed);
function setup({paused}:{category:string;paused:boolean}) {
    const elements = Array.from(node.querySelectorAll<HTMLElement>(selector));
    const preference = matchMedia('(prefers-reduced-motion: reduce)');
    const showAll = () => elements.forEach(element => {
      element.classList.remove('reveal-pending');
      element.style.removeProperty('--reveal-delay');
    });
    if (paused || preference.matches || !('IntersectionObserver' in window)) {
      showAll();
      return;
    }
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (!entry.isIntersecting) return;
        entry.target.classList.remove('reveal-pending');
        revealed.add(entry.target);
        observer.unobserve(entry.target);
      });
    }, {threshold: 0, rootMargin: '0px 0px -35px 0px'});
    const viewportHeight = window.innerHeight;
    // Completed reveals need no further layout measurements when filters change.
    const positions = elements
      .filter(element => !revealed.has(element))
      .map(element => ({element, bounds: element.getBoundingClientRect()}));
    positions.forEach(({element, bounds}) => {
      element.classList.add('scroll-reveal');
      // Keep content already on screen (including deep links) visible immediately.
      if (bounds.top < viewportHeight) {
        revealed.add(element);
        return;
      }
      const siblings = element.parentElement?.children;
      const index = siblings ? Array.from(siblings).indexOf(element) : 0;
      element.style.setProperty('--reveal-delay', `${Math.min(index % 2, 1) * 90}ms`);
      element.classList.add('reveal-pending');
      observer.observe(element);
    });
    const handlePreference = () => { if (preference.matches) {showAll(); observer.disconnect();} };
    preference.addEventListener('change', handlePreference);
    return () => {
      observer.disconnect();
      preference.removeEventListener('change', handlePreference);
      showAll();
    };
}
let cleanup=setup(initial);
return () => cleanup?.();
}
