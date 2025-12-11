const loginForm = document.querySelector('#loginForm')
loginForm.addEventListener('submit', (e)=>{
    e.preventDefault()
    
    const email = document.querySelector('#email').value
    const password = document.querySelector('#password').value
    
    // Recupera la lista de usuarios registrados
    const Users = JSON.parse(localStorage.getItem('users')) || []
    
    // Busca un usuario que coincida con email y password
    const validUser = Users.find(user => user.email === email && user.password === password)
    
    if(!validUser){
        return alert('Usuario y/o contraseña incorrectos!')
    }
    
    alert(`¡Bienvenido ${validUser.name}!`)
    
    // Establece la sesión de éxito
    localStorage.setItem('login_success', JSON.stringify(validUser))
    
    // Redirige a la página principal
    window.location.href = 'index.html'
})