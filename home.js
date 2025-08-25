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

    // Transaction Successful messages:
    document.getElementById("message").innerText = "✅ Your Add Money Transaction Successful";
    document.getElementById("message").style.color = "green";
    setTimeout(() => {
        message.innerText = "";
    }, 2000);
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
    if(isNaN(cashOutAmount) || cashOutAmount<100 || cashOutAmount>10000){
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

    
    // Transaction Successful messages:
    document.getElementById("message").innerText = "✅ Your Cash Out Transaction Successful";
    document.getElementById("message").style.color = "green";
    setTimeout(() => {
        message.innerText = "";
    }, 2000);

})

// Send Money Function
document.getElementById("send-money-btn").addEventListener('click',function(e){ 
    e.preventDefault()
    // console.log('send money');

    const sendAccount = document.getElementById("send-account").value
    const sendMoneyAmount = parseInt(document.getElementById("send-money-amount").value)
    const sendPin = parseInt(document.getElementById("send-pin").value)
    // console.log(sendAccount, sendMoneyAmount, sendPin);

    const availableBalance = parseInt(document.getElementById("available-balance").innerText)
    // console.log(availableBalance);

    // Condition field**************
    if(sendAccount.length!==11){
        alert('Invalid Account Number: Must be 11 Digit Number');
        return;
    }
    if(isNaN(sendMoneyAmount) || sendMoneyAmount<100 || sendMoneyAmount>10000){
        alert('Enter Amount:min-100$ or max-10000$')
        return;
    }
    
    if(availableBalance===0 ||sendMoneyAmount > availableBalance){
        alert('Insufficient balance')
        return;
    }
    if(sendPin!==validPin){
        alert('Invalid Pin')
        return;
    }

    const newAvailableBalance = availableBalance - sendMoneyAmount
    document.getElementById("available-balance").innerText=newAvailableBalance

    // Transaction Successful messages:
    document.getElementById("message").innerText = "✅ Your Send Money Transaction Successful";
    document.getElementById("message").style.color = "green";
    setTimeout(() => {
        message.innerText = "";
    }, 2000);
})

// Bonus Function
document.getElementById("bonus-btn").addEventListener('click',function(e){ 
    e.preventDefault()
    alert('No Available Bonus')
})

// Pay Bill Function
document.getElementById('bill-pay-btn').addEventListener('click',function(e){ 
    e.preventDefault()
    console.log('Bill pay')

    const selectOrganization = document.getElementById("select-organized").value
    const payAccount = document.getElementById("pay-account").value
    const payAmount = parseInt(document.getElementById("pay-amount").value)
    const payPin = parseInt(document.getElementById("pay-pin").value)
    console.log(selectOrganization, payAccount, payAmount, payPin);

    const availableBalance = parseInt(document.getElementById("available-balance").innerText)

    // condition field
    if(selectOrganization===""){
        alert('Select A Organization')
        return;
    }
    if(payAccount===""){
        alert('Enter Biller Account');
        return;
    }
    if(isNaN(payAmount) || payAmount<=0){
        alert('Enter Valid Amount')
        return;
    }
    
    if(availableBalance===0 ||payAmount > availableBalance){
        alert('Insufficient balance')
        return;
    }
    // if(cashOutPin!==validPin){
    //     alert('Invalid Pin')
    //     return;
    // }

    const newAvailableBalance = availableBalance - payAmount
    document.getElementById("available-balance").innerText=newAvailableBalance


    // Transaction Successful messages:
    document.getElementById("message").innerText = "✅ Your Pay Bill Transaction Successful";
    document.getElementById("message").style.color = "green";
    setTimeout(() => {
        message.innerText = "";
    }, 2000);
})