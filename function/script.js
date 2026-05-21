// ! function
function makeTea() {
  console.log("Boil water");
  console.log("Put tea bag in cup");
  console.log("stir & enjoy");
}

makeTea();
makeTea();

//! deklarasi function
function createUser() {
  console.log("Steven");
  console.log(21);
}

createUser();

//! variable lokal
function createAdmin() {
  let name = "Admin"; //*variable local

  console.log(name);
}

console.log(name); //! tdk bs diakses karena 'name' adalah variable lokal

createAdmin();

//! variable luar / Global
let userName = "Steven"; //* variable global

function syateer() {
  userName = "Syateer"; //? update
  console.log(userName); //? Syateer
}
console.log(userName); //? Steven

syateer();

//! parameter / param
function createStudent(studentName, studentAge) {
  console.log(studentName);
  console.log("studentAge");
}
createStudent("Alex", 20);

//! buatkan function dengan nama userLogin dengan 2 parameter yang menampilkan console

function userLogin(email, password) {
  console.log("Email" + email);
  console.log("Password" + password);
}
userLogin("ikhwah@exemple.com, 12345");

//! login dengan input
function login() {
  let email = document.getElementById("email").value;
  loginButton.addEventListener("click", function () {
    let emailInput = document.getElementById("emailInput").value;

    let passwordInput = document.getElementById("passwordInput").value;
    userLogin(emailInput, passwordInput);
  });
}
