function getPassword(){
    let length = document.getElementById('length').value || 16;
    const lengthInput = document.getElementById('length');


    //  Length validation
    if (length < 4 || length > 50) {
        toastr.warning("Password length must be between 4 and 50 characters");
        lengthInput.focus();
        return;
    }


    const lowercaseEl = document.getElementById('lowercase').checked;
    const uppercaseEl = document.getElementById('uppercase').checked;
    const symbolsEl = document.getElementById('symbols').checked;
    const numbersEl = document.getElementById('numbers').checked;

      // Character sets
    const lowercase = "abcdefghijklmnopqrstuvwxyz";
    const uppercase = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    const symbols = "!@#$%&";
    const numbers ="0123456789"

    let chars = '';
    let password = '';

    if(lowercaseEl) chars+= lowercase;
    if(uppercaseEl) chars+= uppercase;
    if(symbolsEl) chars+= symbols;
    if(numbersEl) chars+= numbers;

    //Check box validation
    if(chars.length === 0){
         toastr.warning("Please Select At least one character type!", "Warning", { timeOut: 2000 });
        return;
    }

    //Generate random password
    for (let i = 0 ; i <length ; i++){
        const randomIndex = Math.floor(Math.random()*chars.length);
        password += chars[randomIndex];
    }
    document.getElementById('password').value = password;
}


function copyPassword(){
    const passwordField = document.getElementById('password');
    const password = passwordField.value;

    // Prevent copying if password is empty
  if (!password) {
    toastr.warning("There is no password!", "Warning", { timeOut: 2000 });
    return;
}
// Copy password to clipboard

navigator.clipboard.writeText(password)
    .then(() => {
        toastr.success("Password copied!", "Success", { timeOut: 2000 });
    })
    .catch(() => {
        toastr.error("Failed to copy password!", "Error", { timeOut: 2000 });
    });

    
}