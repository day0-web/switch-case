
const list = document.getElementById("list");
const students = ["Daniel", "Raymond", "Victor"];

students.map(student=> {
    const listitem = document.createElement("p");
    listitem.textContent = student;
    list.appendChild(listitem)
})

const isAvailable = students.includes("Daniel");
console.log(isAvailable)

