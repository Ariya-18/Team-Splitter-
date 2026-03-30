async function loadEmployees() {
  const res = await fetch("http://localhost:5000/employees");
  const data = await res.json();

  const list = document.getElementById("list");
  list.innerHTML = "";

  data.forEach(emp => {
    const li = document.createElement("li");
    li.textContent = emp.name + " - " + emp.role;
    list.appendChild(li);
  });
}