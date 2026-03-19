const exchangeRates = {
    USD: 1,
    EUR: 0.85,
    INR: 90,
};

function CC(){
    let number = parseFloat(document.getElementById("num").value);
    let from = document.getElementById("fromCurrency").value;
    let to = document.getElementById("toCurrency").value;

    const amount = number / exchangeRates[from];
    const convertedAmount = amount * exchangeRates[to];
    document.getElementById("result").innerHTML = number + from + "=" + convertedAmount + to;
}