import React from 'react'
function UsEquity() {
    return (  
       <div style={{padding:"2rem"}}>
        <table style={{width:"100%"}}>
            <tbody>
                <tr>
                    <td>Brokerage</td>
                    <td>0.10% (Min $0.01, Max $10 on Buy/Sell)</td>
                </tr>
                <tr>
                    <td>Transaction charges</td>
                    <td>SEC Fees: 0.00206% on sell trade value <br />FINRA fee: $0.000195 per share (max $9.79) on sell quantity* <br />IFSCA Turnover Fee: 0.005% on trade value (Buy & Sell)</td>
                </tr>
                <tr>
                <td>GST</td>
                 <td>18% on brokerage amount</td>    
                </tr>
            </tbody>
        </table>
        <p style={{fontSize:"0.9rem", color:"#2c3e50", marginTop:"1rem"}}>*The FINRA Trading Activity Fee (TAF) is paused from 1st October to 31st December 2026.</p>

        <p className='text-muted text-center mt-4' style={{fontSize:"1.25rem"}}> <a href="" style={{textDecoration:"none"}}>Calculate your costs upfront</a> using our brokerage calculator</p>
       </div>
    );
}

export default UsEquity;