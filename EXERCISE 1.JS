const email = "keza.divine@sos.rw";

// Check email methods
console.log(email.includes("@"));
console.log(email.indexOf("@"));
console.log(email.startsWith("keza"));
console.log(email.endsWith(".rw"));

// Extract and print the username
const username = email.slice(0, email.indexOf("@"));
console.log(username);