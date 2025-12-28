const langBtn = document.getElementById('button-lang')
const langText = document.getElementById('lang-text')

langBtn.addEventListener('click', () => {
    if (langText.textContent === 'English') {
        langText.textContent = 'Deutsch'
    } else {
        langText.textContent = 'English'
    }
})