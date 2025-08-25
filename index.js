// Login button function====>
document.getElementById("loginBtn").
addEventListener('click',function(e){ 
    e.preventDefault()
    // console.log('btn clicked')
    const mobileNumber = 01788031351;
    const pinNumber = 1122;

    const mobileNumberValue = document.getElementById("mobile-number").value
    const mobileNumberValueConvert = parseInt(mobileNumberValue)

    const pinNumberValue = document.getElementById("pin-number").value
    const pinNumberValueConvert = parseInt(pinNumberValue)

    console.log(mobileNumberValueConvert,pinNumberValueConvert);

    if(mobileNumberValueConvert===mobileNumber && pinNumberValueConvert===pinNumber){
        window.location.href="./home.html"
    }
    else{
        alert('Invalid Info')
    }
})