const allMenu = document.querySelectorAll('ul li a');

allMenu.forEach(menu=> {
    menu.addEventListener('click',(e) => {
        e.preventDefault();
    })   
});

const mainForm = document.querySelector('.input-btn')
const emailInput = document.getElementById('email');
const errorMsg = document.querySelector('.error-text');

mainForm.addEventListener('submit',(e) => {
    const emailPattern = /^[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}$/;
    
    if (!emailPattern.test(emailInput.value.trim())) {
        errorMsg.style.opacity ='1';   
        emailInput.style.borderColor ='hsl(0, 100%, 63%)';
        e.preventDefault();

    } else {
        errorMsg.style.opacity ='0'; 
        emailInput.style.borderColor ='hsl(176, 68%, 64%)';                    
    }
        
    emailInput.addEventListener('input',() => {
        if(!emailInput.value ){
            errorMsg.style.opacity ='1';   
            emailInput.style.borderColor ='hsl(0, 100%, 63%)';
        }else{
            errorMsg.style.opacity ='0'; 
            emailInput.style.borderColor ='hsl(176, 68%, 64%)';
        }
    })
})


