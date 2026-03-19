function TC(){
    let amt = parseInt(document.getElementById("amt").value);
    let tipp = document.getElementById("tipp").value;

    document.getElementById("amount").innerHTML = "Amount:" + amt ;

   let tip = amt * tipp/100 ;
    document.getElementById("tip").innerHTML = "Tip:" + tip ;

   let gst = amt * 18/100 ;
    document.getElementById("gst").innerHTML = "Gst:" + gst ;

   let total = parseInt(amt + tip + gst );
    document.getElementById("total").innerHTML= "Total:" + total ;

}