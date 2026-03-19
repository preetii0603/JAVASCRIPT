const array = [];
function sorting(){
    let input = document.getElementById("num").value;
    array.push(input);
    let ass = array.sort((a,b) => a.localeCompare(b));
    document.getElementById("result").innerHTML = "ascending:" + ass ;
    let des = array.sort((a,b) => b.localeCompare(a));
    document.getElementById("results").innerHTML = "descending:" + des ;

    document.getElementById("num").value = "" ;
}