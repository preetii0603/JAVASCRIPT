function fibonacci(){
    let z= parseInt(document.getElementById("num").value);
    let a=0;
    let b=1;
    let n ;

    for ( let i=2; i<=z; i++){
        n = a + b;
        a = b;
        b = n;
    }
    document.getElementById("result").innerHTML =  " " + n;
}