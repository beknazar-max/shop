// Элементы логина
const loginModal = document.getElementById('login-modal');
const loginBtn = document.getElementById('login-btn');
const closeLogin = document.querySelector('.close-login');
const loginForm = document.getElementById('login-form');
const userGreeting = document.getElementById('user-greeting');

// Открытие/закрытие модалки
loginBtn.onclick = () => {
    if (loginBtn.innerText === 'Выйти') {
        logout();
    } else {
        loginModal.style.display = "block";
    }
};

closeLogin.onclick = () => loginModal.style.display = "none"
loginForm.onsubmit = (e) => {
    e.preventDefault();
    const email = document.getElementById('email').value;
    

    const username = email.split('@')[0];
    localStorage.setItem('user', username);
    
    checkAuth();
    loginModal.style.display = "none";
};


function checkAuth() {
    const savedUser = localStorage.getItem('user');
    if (savedUser) {
        userGreeting.innerText = `Привет, ${savedUser}!`;
        loginBtn.innerText = 'Выйти';
        loginBtn.style.background = '#2f3542';
    } else {
        userGreeting.innerText = '';
        loginBtn.innerText = 'Войти';
        loginBtn.style.background = '#ff4757';
    }
}

function logout() {
    localStorage.removeItem('user');
    checkAuth();
}


checkAuth();