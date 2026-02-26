import  axios from "axios"
let productionURL="https://strapi-store-server.onrender.com/api";

export const customFetch=  axios.create({
    baseURL :productionURL
})


export const formatPrice=(price)=>{

    let USDollar = new Intl.NumberFormat('en-US', {
        style: 'currency',
        currency: 'USD',
    });
    
   USDollar= USDollar.format((price/100).toFixed(2))
   return USDollar
}


export const generateAmountOptions=(number)=>{
    return Array.from({length:number}, (_, index)=>{
        let amount= index+1;
        return <option key={amount} value={amount}>{amount}</option>
    })
}