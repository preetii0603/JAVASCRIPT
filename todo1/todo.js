function openForm() {
  document.getElementById("formBox").style.display = "flex";
}

function closeForm() {
  document.getElementById("formBox").style.display = "none";
}

function addtolist() {
  closeForm();

  let name = document.getElementById("membername").value;
  let task = document.getElementById("taskdescription").value;
  let date = document.getElementById("date").value;
  let priority = document.getElementById("priority").value;

  let data = JSON.parse(localStorage.getItem("items")) || [];

  data.push({ name, task, date, priority });

   localStorage.setItem("items", JSON.stringify(data));

  displayData();
}

function displayData() {
  let data = JSON.parse(localStorage.getItem("items")) || [];
  let tbody = document.getElementById("tbody");
  tbody.innerHTML = "";

  data.forEach(item => {
    let row = document.createElement("tr");

    let pClass = "";
    if(item.priority === "High") pClass = "priority-high";
    if(item.priority === "Medium") pClass = "priority-medium";
    if(item.priority === "Low") pClass = "priority-low";

    row.innerHTML = `
      <td>${item.name}</td>
      <td>${item.task}</td>
      <td class="${pClass}">${item.priority}</td>
      <td>${item.date}</td>
    `;

    tbody.appendChild(row);
  });
}
  window.onload = displayData;