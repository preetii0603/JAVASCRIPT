function prime(){
    let a = parseInt(document.getElementById("num").value);
    let isprime = true;
    for(let i=2; i<a; i++)
    {
        if(a%i === 0)
        {
            isprime=false;
            break;
        }
    }

    if(isprime === true)
    {
        document.getElementById("result").innerHTML = "prime";
    }
    else{
        document.getElementById("result").innerHTML = "not prime";
    }
}