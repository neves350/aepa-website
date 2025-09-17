function toggle() {
    var blur = document.getElementById('blur');
    blur.classList.toggle('active')

    var popup = document.getElementById('popup');
    popup.classList.toggle('active')
}

// ACCORDION RESPONSIVE
const buttons = document.querySelectorAll('button');

buttons.forEach(button => {
    button.addEventListener('click',()=>{
        const faq = button.nextElementSibling;
        const icon = button.children[1];

        faq.classList.toggle('show');
        icon.classList.toggle('rotate');
    })
} )