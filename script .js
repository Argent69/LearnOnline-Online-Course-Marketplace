const courses = [
  { id: 1, title: "JavaScript for Beginners", price: 30 },
  { id: 2, title: "React Masterclass", price: 50 },
  { id: 3, title: "Python & Flask Backend", price: 40 }
];

const courseList = document.getElementById("courseList");

courses.forEach(course => {
  const div = document.createElement("div");
  div.className = "course";
  div.innerHTML = `
    <h3>${course.title}</h3>
    <p>Price: $${course.price}</p>
    <button onclick="enroll('${course.title}')">Enroll</button>
  `;
  courseList.appendChild(div);
});

function enroll(courseName) {
  alert("You enrolled in " + courseName);
  document.getElementById("year").innerText = new Date().getFullYear();

}