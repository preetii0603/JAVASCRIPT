const arr1 = [];
const arr2 = [];
function intersection(){
    let x = document.getElementById("num").value;
    let y = document.getElementById("num1").value;
    if (x !== "") arr1.push(x);
    if (y !== "") arr2.push(y);
    let inter = arr1.filter(value => arr2.includes(value));
    document.getElementById("result").innerHTML = "intersection:" + inter ;

    document.getElementById("num").value = "";
    document.getElementById("num1").value = "";

}