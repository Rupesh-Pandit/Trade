import React from 'react'
import BuyActionWindows from './BuyActionWindows'
import SellActionWindows from "./SellActionWindows";
import { useState } from 'react';

const GeneralContext = React.createContext({
    openBuyWindow:() => {},
    closeBuyWindow:()=> {},
});

export const GeneralContextProvider = (props)=> {

    const [isBuyWindowOpen, setIsBuyWindowOpen] = useState(false);
    const [isSellWindowOpen, setIsSellWindowOpen] = useState(false);
    const [selectedStock, setSelectStocK] = useState("");
   
   const handleCloseSellWindow = ()=>{
    setIsSellWindowOpen(false);
    setSelectStocK("");
   }
   const handleOpenSellWindow =(stock)=>{
    setIsSellWindowOpen(true);
    setSelectStocK(stock);
   }

    const handleOpenBuyWindow=(stock)=>{
        setIsBuyWindowOpen(true);
        setSelectStocK(stock);

    }
    const handleCloseBuyWindow=()=>{
        setIsBuyWindowOpen(false);
        setSelectStocK("");
    }

    return(
        <GeneralContext.Provider
        value={{
            openBuyWindow: handleOpenBuyWindow,
            closeBuyWindow: handleCloseBuyWindow,
            openSellWindow:handleOpenSellWindow,
            closeSellWindow:handleCloseSellWindow,
        }}
        >
         {props.children}
         {isBuyWindowOpen && <BuyActionWindows stock={selectedStock}/>}
         {isSellWindowOpen && <SellActionWindows stock={selectedStock}/>}
        </GeneralContext.Provider>
        
    )
}

export default GeneralContext;