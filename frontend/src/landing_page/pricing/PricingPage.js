import React from 'react'
import Hero from './Hero';
import Brokerage from "./Brokerage"
import OpenAccount from "../OpenAccount";
import Table from './Table';

function PricingPage() {
    return ( 
        <>
        
        <Hero/>
        <Table/>
        <OpenAccount/>
        <Brokerage/>
        </>
     );
}

export default PricingPage;