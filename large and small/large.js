let numbers = [];
function largest(){
    let input = document.getElementById("num").value;

    numbers.push(input);

    let ass = numbers.sort((a,b) => a-b);
    document.getElementById("result").innerHTML ="Ascending: " + ass ;

    let small = ass[0];
    document.getElementById("results").innerHTML ="smallest: " + small ;
    let large = ass[ass.length - 1];
    document.getElementById("resultss").innerHTML ="largest: " + large;
    
    document.getElementById("num").value = " ";

}
