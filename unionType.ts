type PaymentMethod="UPI"|"CreditCard"|"PayPal"

function makePayment(paymethod:PaymentMethod){

    if(paymethod === "UPI"){
        console.log("pay through UPI")
    }
    else if(paymethod === "CreditCard"){
        console.log("pay through CreditCard")
    }
    else if(paymethod === "PayPal"){
        console.log("pay through PayPal")
    }
    else{
        console.log("pay through Cash")
    }

}
makePayment("UPI")
makePayment("CreditCard")