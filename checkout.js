const QUERY =window.location.search;
const PARAMS = new URLSearchParams(QUERY);

function processData(){
    let name = PARAMS.get("name");
    document.getElementById("greetings").innerText = `Hello, ${name}!`;

    let payment = Number(PARAMS.get("payment"));

    let biscuit = PARAMS.get("biscuit");
    document.getElementById("biscuit").innerText = `Your bought this many biscuits: ${biscuit}`;


    let milk = PARAMS.get("milk");
    document.getElementById("milk").innerText = `Your bought this much milk: ${milk}`;
   

   let cash = (((milk) * (90)) + ((biscuit) * (40)));
    document.getElementById("cash").innerText = `Your payment : ${cash}`;

    let change = ((payment) - Number(cash));

    if (change < 0) {
        document.getElementById("change").innerText = 'You dont have enough money for all this (broke).'
    } else {
        document.getElementById("change").innerText = `Thank you for buying here. Your change is : ${change}`;
    }

   
}