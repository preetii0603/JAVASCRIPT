const num = [];
function mapping(){
    let x= document.getElementById("num").value;
    num.push(x);
    let doubled = num.map(num => num*2)
    document.getElementById("result").innerHTML = "mapping :" + doubled;
    document.getElementById("num").value ="" ;
}