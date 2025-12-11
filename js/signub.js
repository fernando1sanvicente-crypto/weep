const signupForm = document.querySelector('#signupForm')
signupForm.addEventListener('submit', (e)=>{
    e.preventDefault()
    
    const name = document.querySelector('#name').value
    const email = document.querySelector('#email').value
    const password = document.querySelector('#password').value

    // Recupera la lista actual de usuarios
    const Users = JSON.parse(localStorage.getItem('users')) || []
    
    // Verifica si el email ya está registrado
    const isUserRegistered = Users.find(user => user.email === email)
    if(isUserRegistered){
        return alert('¡El usuario ya está registrado!')
    }

    // Agrega el nuevo usuario al array
    Users.push({name: name, email: email, password: password})
    
    // Guarda el array actualizado en localStorage
    localStorage.setItem('users', JSON.stringify(Users))
    
    alert('¡Registro Exitoso!')
    
    // Redirige a la página de login
    window.location.href = 'login.html'
})