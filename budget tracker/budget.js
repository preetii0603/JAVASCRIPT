function BT(){
    let text = document.getElementById("text").value;
    let amount = document.getElementById("amount").value;
    let type;
    if(amount < 0){
        type = "expense";
    }else{

        type = "income";
    }

     let transaction = JSON.parse(localStorage.getItem("items"));
     if(transaction == null){
        transaction = []
     }
    transaction.push({
        text : text,
        amount: amount,
        type:  type
    });

    localStorage.setItem("items", JSON.stringify(transaction));
    let total = 0;
    let income = 0;
    let expense = 0;

    transaction.forEach((x) => {
        total += parseInt(x.amount)
        if (x.type == "income"){
            income += parseInt(x.amount);
        }else{
            expense += parseInt(x.amount);
        }
    });

    document.getElementById("total").innerHTML =  total;
    document.getElementById("income").innerHTML =  income;
    document.getElementById("expense").innerHTML = expense;

    let list = document.getElementById("list");

    let li = document.createElement("li");

    let txt = document.createTextNode(text + " " + amount);

    li.appendChild(txt);

    list.appendChild(li);


}