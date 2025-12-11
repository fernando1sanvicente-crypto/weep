// Comprueba si hay una sesión activa en localStorage
const user = JSON.parse(localStorage.getItem('login_success')) || false

// Si no hay usuario, redirige a login
if(!user){
    window.location.href = 'login.html'
}

// Lógica de Logout
const logout = document.querySelector('#logout')

logout.addEventListener('click', ()=>{
    alert('¡Hasta pronto!')
    // Elimina la sesión de localStorage
    localStorage.removeItem('login_success')
    // Redirige a login
    window.location.href = 'login.html'
})