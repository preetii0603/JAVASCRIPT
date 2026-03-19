function ctof() {
    let c = document.getElementById("c").value;
    let f =  (c - 32) * 5/9;
    document.getElementById("f").value = f ;
}

function ftoc() {
    let f = document.getElementById("f").value;
    let c =  (f * 9/5) + 32;
    document.getElementById("c").value = c ;

}
