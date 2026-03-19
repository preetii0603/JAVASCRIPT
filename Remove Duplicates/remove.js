const numbers = [];
function duplicates(){
    let x = document.getElementById("num").value;
    numbers.push(x);

    let uniquenumbers = [ ...new Set(numbers)];
    document.getElementById("result").innerHTML = "original :" + numbers;
    document.getElementById("results").innerHTML = "unique :" + uniquenumbers ;
}