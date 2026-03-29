
let container = document.getElementById('container');

const toggle = () => {
    container.classList.toggle('sign-in');
    container.classList.toggle('sign-up');
}

window.onload = () => {
    // Clear inputs and set initial state
    document.querySelectorAll('input').forEach(i => i.value = "");
    container.classList.add('sign-up');
};


