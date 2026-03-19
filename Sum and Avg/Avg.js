let number = [];
function SumandAvg(){
    let x =document.getElementById("num").value;
    number.push(x);
    document.getElementById("result").innerHTML = "Array :" + number ;
    let sum = 0;

    for(let i=0; i < number.length; i++)
    {
        sum += parseInt(number[i]);
    }
    document.getElementById("results").innerHTML = "sum :" + sum ;

    let avg = sum / number.length;
    document.getElementById("resultss").innerHTML = "avg :" + avg ;
    document.getElementById("num").value = "";
}