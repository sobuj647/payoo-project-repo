// Add Money function Start
const validPin= 1234;

document.getElementById("add-money-btn").addEventListener('click',function(e){ 
    e.preventDefault();
    console.log('add money');
    const bank = document.getElementById("bank").value
    const accountNumber = document.getElementById("account-number").value
    const addAmount = parseInt(document.getElementById("add-amount").value)
    const addPinNumber = parseInt(document.getElementById("add-pin").value)
    // console.log(bank,selectBank,accountNumber,addAmount,addPinNumber);

    // condition field*****************
    if(bank===""){
        alert('Select A Bank')
        return;
    }
    if(accountNumber.length!==11){
        alert('Invalid Account Number: Must be 11 Digit Number');
        return;
    }
    if(isNaN(addAmount) || addAmount<100 || addAmount>10000){
        alert('Enter Amount:min-100$ or max-10000$')
        return;
    }
    if(addPinNumber!==validPin){
        alert('Invalid Pin')
        return;
    }

    const availableBalance = parseInt(document.getElementById("available-balance").innerText)
    // console.log(availableBalance);

    const newAvailableBalance = availableBalance + addAmount
    // console.log(newAvailableBalance);

    document.getElementById("available-balance").innerText= newAvailableBalance
})

// Cash-out function
document.getElementById("cash-out-btn").addEventListener('click',function(e){ 
    e.preventDefault()
    // console.log('cash out click')

    const cashOutBank = document.getElementById("select-cash-out-bank").value
    const cashOutAccount = document.getElementById("cash-out-account").value
    const cashOutAmount = parseInt(document.getElementById("cash-out-amount").value)
    const cashOutPin = parseInt(document.getElementById("cash-out-pin").value)
    // console.log(cashOutBank, cashOutAccount, cashOutAmount, cashOutPin);

    const availableBalance = parseInt(document.getElementById("available-balance").innerText)
    // console.log(availableBalance);

    //  condition field*****************
    if(cashOutBank===""){
        alert('Select A Bank')
        return;
    }
    if(cashOutAccount.length!==11){
        alert('Invalid Account Number: Must be 11 Digit Number');
        return;
    }
    if(cashOutAmount<100 || cashOutAmount>10000){
        alert('Enter Amount:min-100$ or max-10000$')
        return;
    }
    if(cashOutPin!==validPin){
        alert('Invalid Pin')
        return;
    }
    if(availableBalance===0 ||cashOutAmount > availableBalance){
        alert('Insufficient balance')
        return;
    }
    
    const newAvailableBalance = availableBalance - cashOutAmount;
    // console.log(newAvailableBalance);
    document.getElementById("available-balance").innerText=newAvailableBalance

})
