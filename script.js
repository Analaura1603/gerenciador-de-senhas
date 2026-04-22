function getSecurePassword(passwordLength = 16) {
    const chars =
      "0123456789abcdefghijklmnopqrstuvwxyzABCDEFGHIJKLMNOPQRSTUVWXYZ!@#$%^&*()_+-=[]{}|;:,.<>?";
  
    let password = "";
    let array = new Uint8Array(passwordLength);
  
    window.crypto.getRandomValues(array);
  
    for (let i = 0; i < passwordLength; i++) {
      password += chars[array[i] % chars.length];
    }
  
    document.getElementById("password").value = password;
  }
  