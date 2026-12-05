function login() {
    const email = document.getElementById('email').value;
    const password = document.getElementById('password').value;
    const emailStor = localStorage.getItem('email');
const passwordStor=localStorage.getItem("password");

console.log(emailStor)
    if (emailStor && email===emailStor && passwordStor && password===passwordStor) {
      
        window.location.href = 'index.html';
    } else {
        alert('Invalid email or password.');
    }
}
function home(){
      window.location.href = 'index.html';
}