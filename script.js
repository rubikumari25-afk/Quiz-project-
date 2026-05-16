
function checkAnswer(button, isCorrect) {
    
    let allButtons = button.parentElement.querySelectorAll('button');
    allButtons.forEach(btn => btn.disabled = true);

    
    allButtons.forEach(btn => {
        if(btn.getAttribute('data-correct') === 'true'){
            btn.style.backgroundColor = '#4CAF50'; 
            btn.style.color = '#fff';
        }
    });

    
    let score = localStorage.getItem('score') || 0;
    if(isCorrect) score = parseInt(score) + 1;
    localStorage.setItem('score', score);

    
    const pages = ['quiz_1.html','quiz_2.html','quiz_3.html','quiz_4.html','result.html'];

    
    let current = window.location.pathname.split("/").pop(); 
    let idx = pages.indexOf(current);


    let next = pages[idx + 1] || 'result.html';


    setTimeout(() => {
        window.location.href = next;
    }, 700);
}
