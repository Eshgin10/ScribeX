const hamburger = document.getElementById('hamburger');
const navMenu = document.getElementById('navMenu');
const navbar = document.querySelector('.navbar');
const mobile = matchMedia('(max-width: 768px)');

function setMenu(open) {
    hamburger.classList.toggle('active', open);
    hamburger.setAttribute('aria-expanded', String(open));
    navMenu.classList.toggle('active', open);
    navMenu.inert = mobile.matches && !open;
    document.body.classList.toggle('no-scroll', open);
    if (open) navMenu.querySelector('a').focus({preventScroll: true});
}

hamburger.addEventListener('click', () => setMenu(!navMenu.classList.contains('active')));
navbar.addEventListener('click', event => {
    if (event.target.closest('a')) setMenu(false);
});
document.addEventListener('keydown', event => {
    if (!navMenu.classList.contains('active')) return;
    if (event.key === 'Escape') {
        setMenu(false);
        hamburger.focus();
    } else if (event.key === 'Tab') {
        const first = navMenu.querySelector('a');
        if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            hamburger.focus();
        } else if (!event.shiftKey && document.activeElement === hamburger) {
            event.preventDefault();
            first.focus();
        }
    }
});
mobile.addEventListener('change', () => setMenu(false));
window.addEventListener('pageshow', () => setMenu(false));
setMenu(false);
function updateHeader() {
    navbar.classList.toggle('scrolled', window.scrollY > 50);
}
window.addEventListener('scroll', updateHeader, { passive: true });
updateHeader();

const questions = document.querySelectorAll('.accordion-header');
function expand(header, open) {
    header.parentElement.classList.toggle('open', open);
    header.setAttribute('aria-expanded', String(open));
    header.nextElementSibling.hidden = !open;
}
questions.forEach((header, i) => {
    const panel = header.nextElementSibling;
    panel.id = 'answer-' + i;
    header.setAttribute('aria-controls', panel.id);
    expand(header, header.parentElement.classList.contains('open'));
    header.addEventListener('click', () => {
        const opening = panel.hidden;
        questions.forEach(button => expand(button, opening && button === header));
    });
});

const tools = document.getElementById('tools');
// Reuse the accessible directory so each tool has a single source.
const wave = document.querySelector('.icon-wave');
const icons = new Map(Array.from(tools.querySelectorAll('li'), item =>
    [item.textContent.trim(), item.querySelector('img')]));
const columns = [
    ['GitHub', 'MongoDB'], ['VS Code', 'AWS'], ['Git', 'Storybook'],
    ['React', 'JavaScript', 'PostgreSQL'], ['Figma', 'Next.js'],
    ['Slack', 'Tailwind', 'Node.js'], ['Python', 'HTML5'],
    ['Docker', 'CSS3'], ['Google', 'TypeScript']
];
for (const names of columns) {
    for (const name of names) {
        const icon = icons.get(name);
        if (!icon) continue;
        const tile = document.createElement('span');
        tile.title = name;
        tile.append(icon.cloneNode());
        wave.append(tile);
    }
}
document.getElementById('all-tools').addEventListener('click', () => tools.showModal());

const addOn = document.querySelector('.btn-add-on');
const prices = document.querySelectorAll('.price span');
const plan = document.getElementById('plan');
const amount = text => Number(text.replace(/[^0-9]/g, ''));
const extra = amount(document.querySelector('.add-on-price').textContent);
const base = Array.from(prices, el => amount(el.textContent));
addOn.addEventListener('click', () => {
    const selected = addOn.classList.toggle('selected');
    addOn.setAttribute('aria-pressed', String(selected));
    prices.forEach((el, i) => {
        el.textContent = (base[i] + (selected ? extra : 0)).toLocaleString('en-US');
    });
});
document.querySelectorAll('.pricing-card').forEach(card => {
    const name = card.querySelector('h3').textContent;
    const button = card.querySelector('button');
    button.setAttribute('aria-label', 'Plan details for ' + name);
    button.addEventListener('click', () => {
        const price = card.querySelector('.price');
        document.getElementById('plan-heading').textContent = name;
        document.getElementById('plan-total').textContent = price.querySelector('span')
            ? price.textContent + ' per month' + (addOn.classList.contains('selected') ? ' including Framer Development.' : '.')
            : 'Custom pricing. Request a quote for your project.';
        plan.showModal();
    });
});

// Keep text visible on initial load and when animation APIs are unavailable.
if ('IntersectionObserver' in window && !matchMedia('(prefers-reduced-motion: reduce)').matches) {
    const observer = new IntersectionObserver(entries => {
        for (const entry of entries) {
            if (entry.isIntersecting) {
                entry.target.classList.remove('pending');
                observer.unobserve(entry.target);
            }
        }
    });
    document.querySelectorAll('.fade-in-up').forEach(el => {
        if (el.getBoundingClientRect().top > innerHeight) {
            el.classList.add('pending');
            observer.observe(el);
        }
    });
}

// Only the first copy is announced to screen readers.
const strip = document.querySelector('.logos-track');
const repeat = strip.cloneNode(true);
repeat.setAttribute('aria-hidden', 'true');
strip.after(repeat);

const quotes = document.querySelector('.quotes');
const controls = document.querySelector('.quote-controls');
const portraits = controls.querySelectorAll('.portrait');
let currentQuote = 0;
function selectQuote(index) {
    currentQuote = (index + portraits.length) % portraits.length;
    portraits.forEach((portrait, i) => {
        portrait.setAttribute('aria-pressed', i === currentQuote);
        quotes.children[i].setAttribute('aria-hidden', i !== currentQuote);
    });
}
portraits.forEach((portrait, i) => portrait.addEventListener('click', () => selectQuote(i)));
controls.firstElementChild.addEventListener('click', () => selectQuote(currentQuote - 1));
controls.lastElementChild.addEventListener('click', () => selectQuote(currentQuote + 1));
quotes.classList.add('enhanced');
selectQuote(0);
controls.hidden = false;
