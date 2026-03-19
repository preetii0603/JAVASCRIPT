function palindrome(){
    let a = document.getElementById("string").value;
    let b = a.split('').reverse('').join('');
    if(a===b){
        document.getElementById("result").innerHTML = "palindrome";
    }
    else{
        document.getElementById("result").innerHTML = "not palindrome"
    }

}