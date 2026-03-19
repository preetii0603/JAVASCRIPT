function addition(){
    let a = parseInt(document.getElementById("num1").value);
    let b = parseInt(document.getElementById("num2").value);
    let c = a+b;
    document.getElementById("result").innerHTML = "addition:"  + c;
}

function subtraction(){
    let a = parseInt(document.getElementById("num1").value);
    let b = parseInt(document.getElementById("num2").value);
    let c = a-b;
    document.getElementById("result").innerHTML = "subtraction:"  + c;
}

function multiplication(){
    let a = parseInt(document.getElementById("num1").value);
    let b = parseInt(document.getElementById("num2").value);
    let c = a*b;
    document.getElementById("result").innerHTML = "multiplication:"  + c;
}

function divison(){
    let a = parseInt(document.getElementById("num1").value);
    let b = parseInt(document.getElementById("num2").value);
    let c = a/b;
    document.getElementById("result").innerHTML = "divison:" + c;
}

function modulo(){
    let a = parseInt(document.getElementById("num1").value);
    let b = parseInt(document.getElementById("num2").value);
    let c = a%b;
    document.getElementById("result").innerHTML = "modulo:" + c;
}