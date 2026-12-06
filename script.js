const menu = document.getElementById('menu');
const links = document.getElementById('links');
function setMenu(open) {
    links.classList.toggle('open', open);
    menu.setAttribute('aria-expanded', String(open));
}
menu.addEventListener('click', function () {
    setMenu(menu.getAttribute('aria-expanded') === 'false');
});
links.addEventListener('click', function (event) {
    if (event.target.tagName === 'A') setMenu(false);
});
document.addEventListener('keydown', function (event) {
    if (event.key === 'Escape' && menu.getAttribute('aria-expanded') === 'true') {
        setMenu(false);
        menu.focus();
    }
});
const theme = document.getElementById('theme');
theme.addEventListener('click', function () {
    let dark = document.body.classList.toggle('dark');
    theme.textContent = dark ? 'Light mode' : 'Dark mode';
    theme.setAttribute('aria-pressed', String(dark));
});
const projects = [
    {title: 'Student Grade Manager', description: 'A Java program that manages student names and grades using an ArrayList.', image: 'project1.jpg', alt: 'Illustration of a student grade list'},
    {title: 'Number Guessing Game', description: 'A Python program that uses loops and feedback to guess a number.', image: 'project2.jpg', alt: 'Illustration of a number guessing prompt'},
    {title: 'HTML and CSS Website', description: 'A web design exercise using HTML structure and external CSS.', image: 'project3.jpg', alt: 'Illustration of a basic web page layout'}
];
function showProjects(items) {
    const gallery = document.getElementById('gallery');
    for (let project of items) {
        const card = document.createElement('article');
        card.className = 'card';
        card.innerHTML = `<img src="images/${project.image}" alt="${project.alt}" width="600" height="340" loading="lazy"><h3>${project.title}</h3><p>${project.description}</p>`;
        gallery.appendChild(card);
    }
}
const projectJSON = JSON.stringify(projects);
showProjects(JSON.parse(projectJSON));
const form = document.getElementById('contact-form');
const feedback = document.getElementById('feedback');
form.addEventListener('submit', function (event) {
    event.preventDefault();
    let firstError = null;
    let errors = [];
    for (let field of form.querySelectorAll('input, textarea, select')) {
        field.removeAttribute('aria-invalid');
        field.removeAttribute('aria-describedby');
        if (!field.validity.valid || (field.id === 'name' && field.value.trim().length < 2) || (field.id === 'message' && field.value.trim().length < 10)) {
            field.setAttribute('aria-invalid', 'true');
            field.setAttribute('aria-describedby', 'feedback');
            errors.push(field.id + ': ' + (field.validationMessage || 'Please enter more text.'));
            if (!firstError) firstError = field;
        }
    }
    if (firstError) {
        feedback.textContent = errors.join(' ');
        firstError.focus();
    } else {
        feedback.textContent = 'Thank you! Your form passed validation. No message was sent.';
        form.reset();
    }
});
