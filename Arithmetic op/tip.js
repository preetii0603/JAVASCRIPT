function display(val){
    document.getElementById("enter").value += val
}

function solve(){
    let x = document.getElementById("enter").value;
    let y = eval(x);
    document.getElementById("enter").value = y
}

function cl(){
    document.getElementById("enter").value = "";
}

function per(){
    let x = document.getElementById("enter").value;
    let y = eval(x);
    let z = y/100;
    document.getElementById("enter").value = y;
}