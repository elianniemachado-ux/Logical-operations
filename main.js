// 1. grade and attendance
let grade = prompt("Enter your grade:");
let attendance = prompt("Enter your attendance percentage:");

if (grade > 70 && attendance > 80) {
  console.log("passes");
} else {
  console.log("fails");
}

// 2. user role
let role = prompt("Enter your role (admin/moderator/user):");

if (role === "admin" || role === "moderator") {
  console.log("has access");
} else {
  console.log("no access");
}

// 3. divide if not zero
let num = prompt("Enter a number:");

if (num != 0) {
  console.log(100 / num);
} else {
  console.log("can't divide by 0");
}