const btn = document.getElementById('Join');
const form = document.getElementById('joinForm');

btn.addEventListener('click', () => {
    if (form.style.display === 'none' || getComputedStyle(form).display === 'none') {
        form.style.display = 'block';
    } else {
        form.style.display = 'none';
        btn.textContent = 'Join our Hive';
    }
});

function getFirstName() {
    return document.getElementById('name').value.trim();
}

function getLastName() {
    return document.getElementById('lname').value.trim();
}

function saveToLocalStorage(fname, lname) {
    localStorage.setItem('First Name', fname);
    localStorage.setItem('Last Name', lname);
}

function showMessage(messageText) {
    const successMessage = document.getElementById('test');
    const formElement = document.getElementById('joinForm');
    const joinButton = document.getElementById('Join');
    
    successMessage.textContent = messageText;
    successMessage.style.display = 'block';
    
    if (formElement) {
        formElement.style.display = 'none';
    }
    
    if (joinButton && messageText === 'Successfully logged in!') {
        joinButton.style.display = 'none';
    }

    setTimeout(() => {
        successMessage.style.display = 'none';
        successMessage.textContent = 'Success.';
        
        if (joinButton) {
            joinButton.style.display = 'block';
            joinButton.textContent = 'Join our Hive ' + String.fromCodePoint(0x1F41D);
        }
    }, 3000);
}

function handleJoin() {
    const fname = getFirstName();
    const lname = getLastName();
    
    if (fname !== '' && lname !== '') {
        saveToLocalStorage(fname, lname);
        showMessage('Successfully logged in!');
        
        document.getElementById('name').value = '';
        document.getElementById('lname').value = '';

    } else {
        showMessage('Try again - Please enter your first and last name.');
    }
    
    return false;
}