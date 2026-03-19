const num = [];
function filternumbers(){
    let x= document.getElementById("num").value;
    num.push(x);
    let even = num.filter((x) => x%2 == 0);
    document.getElementById("result").innerHTML = "even:" + even ;
    let odd = num.filter((x) => x%2 !== 0);
    document.getElementById("results").innerHTML = "odd:" + odd ;


    document.getElementById("num").value = " ";


}