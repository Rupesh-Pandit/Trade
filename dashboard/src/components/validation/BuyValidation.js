const BuyValidation = (stockQty, stockPrice)=>{
    const errors ={};

    const qty = Number(stockQty);
    const price = Number(stockPrice);

    if(stockQty ===""){
        errors.qty = "Quantity is required";
    } else if(!Number.isSafeInteger(qty) || qty<=0){
        errors.qty = "Quantity must be a positive whole number";
    }

    if(stockPrice === ""){
        errors.price = "Price is required";
    }
     else if(!Number.isFinite(price) || price <= 0){
        errors.price = "Price must be greater than zero";
    }

    return errors;
};

export default BuyValidation;