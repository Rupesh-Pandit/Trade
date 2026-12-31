const EditOrderValidation=(stockName, qty, price)=>{
    const errors ={};

     stockName = stockName.trim();
    

    if(stockName === "")
        errors.stockName = "Stock name is required!";


    if(qty === ""){
        errors.qty ="Quantity is required!"
    }
    else if(!Number.isSafeInteger(Number(qty)) || qty<=0){
        errors.qty = "Enter valid number";
    } 
    
    if(price === ""){
        errors.price = "Price is required!";
    } else if(!Number.isFinite(Number(price)) || price <=0){
        errors.price = "Enter valid number";
    }

    return errors
}
export default EditOrderValidation;