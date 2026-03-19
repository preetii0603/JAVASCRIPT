let numbers = [];
function number(){
    let input = document.getElementById("num").value;

    numbers.push(input);

    let ass = numbers.sort(
        function(a,b){
            return a - b;
        }
    );

     document.getElementById("result").innerHTML ="Ascending: " + ass ;

    let des = numbers.sort(
        function(a,b){
            return b - a;
        }
    );
    
      document.getElementById("results").innerHTML ="Deccending: " +  des ;
     

    document.getElementById("num").value = " ";
}