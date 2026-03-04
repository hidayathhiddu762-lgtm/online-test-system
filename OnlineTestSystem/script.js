function login() {
  const role = document.getElementById("role").value;
  const userid = document.getElementById("userid").value;
  const password = document.getElementById("password").value;

  if(role === "student" && userid === "student1" && password === "123") {
    window.location.href = "student.html";
  }
  else if(role === "faculty" && userid === "faculty1" && password === "123") {
    window.location.href = "faculty.html";
  }
  else if(role === "admin" && userid === "admin1" && password === "123") {
    window.location.href = "admin.html";
  }
  else {
    alert("Invalid Login");
  }
}