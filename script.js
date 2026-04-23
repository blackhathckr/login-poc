document.getElementById('signupForm').addEventListener('submit', function(event) {
    event.preventDefault();
    const username = document.getElementById('username').value;
    const password = document.getElementById('password').value;
    
    // Here you can add your signup logic, e.g., sending data to a server
    console.log('Username:', username);
    
    
    // Simulate server response
    const response = { success: true, message: 'Signup successful!' };
    console.log('Server response:', response);
    alert(response.message);
});