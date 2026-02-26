import axios from "axios";

const productionUrl = "https://strapi-store-server.onrender.com/api";

export const customFetch = axios.create({
  baseURL: productionUrl,
});



//Direct method 
// export const formatPrice = (price) => {
//   //USD => United Statte's Dollar
//   // console.log(price)//15999
//   const dollarsAmount = new Intl.NumberFormat("en-US", {
//     style: "currency",
//     currency: "USD",
//   }).format((price / 100).toFixed(2));
//   return dollarsAmount;
// };

//OR 

//My code (working)
export const formatPrice = (price) => {
  //USD => United Statte's Dollar
  // console.log(price)//15999

  // Syntax:- 
  // const formatterObject = new Intl.NumberFormat([locales[, options]])

  let dollarsAmount = new Intl.NumberFormat("en-US", {
    style: "currency",
    currency: "USD",
  })
  dollarsAmount=dollarsAmount.format((price / 100).toFixed(2));
  // dollarsAmount=dollarsAmount.format(price)
  return dollarsAmount;
};



export const generateAmountOptions=(number)=>{
  // console.log(number)//20
   return Array.from({length:number}, (_, index)=>{
     // console.log(index)
    // here it is gives their index like 0,1,2,3,4, 5,....18,19 because i am doing here index+1 
    // so it's returns 1,2,3,4,5,6....19,20
    let amount= index+1
    // console.log(amount)
    return <option key={amount} value={amount}>{amount}</option>
  })
}