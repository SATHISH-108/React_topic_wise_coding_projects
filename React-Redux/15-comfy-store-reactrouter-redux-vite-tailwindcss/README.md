# React + Vite

//In the Redux useDispatch() method is used for the function calling.


//npm install react-router dom --save
// npm install react-redux
//npm install @reduxjs/toolkit --save 
you can install through direct command
//npm install @redux/tookit react-redux --save

//npm install nanoid --save 
//npm install react-icons --save
//npm install axios --save 
//npm install react-toastify --save
//npm install dayjs --save

1. basically write create react app by using below command
npx create-react-app 15-comfy-store

here we are implementing the project with the combination of Tailwindcss with Vite
you can get the commands in tailwindcss offical website. and create the react project environment.


npm i -D daisyui@latest
npm install @tailwindcss/typography

2.main.jsx (index.js)
npm install react-toastify --save (you can get in npm)
import { Provider } from "react-redux";
import store from "./features/store.jsx";
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";

  <Provider store={store}>
     <ToastContainer position="top-center" autoClose={1000}/>
    <App />
  </Provider>


3.  Navbar.jsx
import {useNavigation} from "react-router-dom"
const navigation=useNavigation()
const isLoading= nacvigation.state === "loading"

4. utils/index.jsx

const productionUrl = "https://strapi-store-server.onrender.com/api";
export const customFetch= axios.create({
  baseURL:productionUrl
})

4. Landing.jsx
import {loader} from "react-router-dom
loader:LandingLoader
const url = "/products?featured=true";
const loader= async ()=>{
  let response= await customFetch(url)
  let data= await response.data
  return {data}
}
const Landing=()=>{
  return(
    <div>
    <Hero/>
    <FeaturedProducts>
    </div>
  )
}

5.Hero.jsx
<div className="grid grid-cols-2">
//Hero

//carousel
<div className="hidden lg:carousel carousel-center rounded-box">
<div key={image} className="carousel-item">
<image className="object-cover rounded-box>
</div>
</div>
</div>

6. Products.jsx
const loader=({request})=>{
   const params = Object.fromEntries([
    ...new URL(request.url).searchParams.entries(),
  ]);
  const response= await customFetch("/products")
  const data= await response.data.data;
  const meta= await response.data.meta
  return {data, meta, params}
}
const Products=()=>{
  return (
    <>
    <Filters>
    <ProductsContainer>
    <PaginationContainer>
    </>
  )
}

7.Filters.jsx

<Form>
input input-sm className=`input input-bordered ${size}
size="select-sm" className=`select select-bordered ${size} <select>{list.map(()=>{.... <option></option>})}
size="range-sm"  className=`range range-sm ${size}` input type="range" maxPrice=1,00,000 min={0} max={maxPrice} 
size="checkbox-sm"
</Form>


9. import {useNavigate} from "react-router-dom" 
const navigate=useNavigate()
const handleLogout=()=>{
navigate("/)
dispatch(clearCart())
dispatch(logoutUser())
}

10.SingleProduct.jsx

  const handleAmount = (e) => {
    setAmount(parseInt(e.target.value));
  };
 const dispatch = useDispatch();
  // console.log(dispatch);
  const addToCart = () => {
    dispatch(addItem({ product: cartProduct }));
  };

  // AMOUNT
            <select
              className="select select-secondary select-bordered select-md"
              id="amount"
              value={amount}                                      
              onChange={handleAmount}
            >
              {generateAmountOptions(20)}
            </select>
        
11.PaginationContainer.jsx
there is no loader in this page bcz it is not a router component 
pagination===> 
const pages= Array.from({length:pageCount}, (_, index)=>{return index+1}) [1, 2,3]
const {pathname, search}=useLocation()===> const searchParams=new URLSearchparams(search)
===> searchParams.set("page", pageNumber) 
===>navigate(`${pathname}?${searchParams}`)


  const { page, pageCount, pageSize, total } = meta.pagination;
  const pages = Array.from({ length: pageCount }, (_, index) => {
    // return index // [0,1, 2]
    // return index+1 //[1, 2,3]
    return index + 1;
  });
  // console.log(pages); //[1, 2, 3]
   const { pathname, search } = useLocation(); //{pathname: "/products", search:"?page=2"}
  const navigate = useNavigate();
  const handlePageChange = (pageNumber) => {
    let searchParams = new URLSearchParams(search);  //{size:1}
    searchParams.set("page", pageNumber);
    // navigate(`${pathname}?${searchParams}`)
  };


12. Checkout.jsx
loader:checkoutLoader(store)
action:checkoutForm(store) // action is used in the form pages.
export const loader=(store)=> ()=>{
  const user= store.getState().user.user
  // console.log(user) {id:4, username:"demo user", email:test@test.com",
  // token:"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NCwiaWF0IjoxNzM1NTU1Njg1LCJleHAiOjE3MzgxNDc2ODV9.cz9Vl0yZeZq3GbZ1dLnS4cxsTAyyVkAoJBoIXSKQsZ8",
}
  if(!user){
    toast.warn("You must be logged in to checkout")
    return redirect("/login")
  }
  return null;
}

13.checkoutForm.jsx
<!-- form means formData(), Object.fromEntries(formData)  here we get the input values-->
    export const action =(store)=>async ({request})=>{
    const formData= await  request.formData()
    console.log(formData) //FormData {}
    const {name, address}= Object.fromEntries(formData)
    const {cartItems, cartTotal, numItemsInCart, orderTotal, shipping, tax}= store.getState().cart
    const {id, username, email, token}= store.getState().user.user
    // const {id:4, username:"demo user", email:"test@test.com", tokens}= store.getState().user.user-
    const info={
        name, address, 
        chargeTotal:orderTotal, 
        orderTotal:formatPrice(orderTotal), 
        cartItems, 
        numItemsInCart
    }
   try{
    <!-- post(url, userDetails) -->
    let response = await customFetch.post("/orders", {data:info}, 
        {headers:{
            Authorization: `Bearer ${token}`
        }}
    )
    // console.log(response) 
    //data:{address : "Smile Street, Quipville",
    // cartItems: [{ amount:1, cartID:"6#FF5733", company:"Modenza", image: "https://images.pexels.com/photos/3679601/pexels-photo-3679601.jpeg?auto=compress&cs=tinysrgb&w=1260&h=750&dpr=2", 
// price: "17999",productColor:"#FF5733", productID :6, title:"coffee table"..}],
    // createdAt :"2025-01-06T17:14:43.230Z", 
    // id :12471
    // name:"Funnybones Fred", 
    // numItemsInCart:1,
    // orderTotal:"$202.99"
    // publishedAt: "2025-01-06T17:14:43.226Z"
    // updatedAt :"2025-01-06T17:14:43.230Z"
    // }

    store.dispatch(clearCart())
    toast.success("order placed successfully")
    return redirect("/orders")
   }
   catch(error){
    if(error.response.status === 400 ){
        const errorMessage= error.response.data.error.message || "there was an error placing your order"
        toast.error(errorMessage)
    }
    else if (error.response.status === 401 || 403){
        const errorMessage= error.response.data.error.message || "there was an error placing your order"
        toast.error(errorMessage)
        return redirect("/login")
    }
    return null;
   }
}

14.Orders.jsx

export const loader=(store)=>async ({request})=>{
  const user= store.getState().user.user
  const {cartItems, numItemsInCart, orderTotal}=store.getState().cart
 if(!user){
  toast.warn("You must logged in to view orders")
  return redirect("/login")
 }
 const params= Object.fromEntries([
  ...new URL(request.url).searchParams.entries()
 ])
 console.log(params) // {page:733}

 try{
  const response = await customFetch.get("/orders", {params, headers:{
    Authorization : `Bearer ${user.token}`,
  }
 })
 console.log(response) 
 // {data:[{id:12490,attributes:{address:Hyderabad, name:"sathish", numItemsCart:10, ....} },
 // {id:12488, attributes:{name:"sathish", numItemsInCart:15, ....}},{},{},....],
 //if user is demoUser =>//  meta:{pagination:{page:733, pageCount:725, pageSize:10, total:7244}}}
 //if user is logined with proper details like (email: sathishfrontend@gmail.com, password:Sathishfrontend@) //meta:{pagination:{page: 1, pageSize: 10, pageCount: 1, total: 3}}
 return {orders:response.data.data, meta:response.data.meta}
 }
 catch(error){
   if(error.response.status === 400 ){
         const errorMessage= error.response.data.error.message || "there was an error placing your order"
         toast.error(errorMessage)
     }
     else if (error.response.status === 401 || 403){
         const errorMessage= error.response.data.error.message || "there was an error placing your order"
         toast.error(errorMessage)
         return redirect("/login")
     }
     return null;
 }
}


15.Register.jsx 
(there is Form means action, formData(), Object.formEntries([...new URL(request.url).searchParams.entries()]), 
post("/auth/local/register", data)
<Form method="POST"></Form>) "You should remember above lines of code with Form Comes."


 export const action= async({request})=>{
  const formData= await request.formData()
  const data= Object.fromEntries(formData)
  // console.log(data) //{username:"sathish", email:"sathish91577@gmail.com", password:"Sathish91577@"}
  try{
    const response= await customFetch.post('/auth/local/register', data)
    console.log(response)// {data: jwt :"eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NjY4MCwiaWF0IjoxNzM1ODQwNjE1LCJleHAiOjE3Mzg0MzI2MTV9.h8Dpb_r5-8-cKJTfobfeGRxvs8zcIWNzkBZiQCdAPvA", 
//user :{id:6680,username: 'Sathish_frontend', email: 'sathishfrontend@gmail.com', provider: 'local', confirmed: true, …}}
// once you registered it returns the jwt token and user details
    toast.success("account created successfully")
    return redirect("/login")
  }
  catch(error){
    console.log(error)
    // const errorMessage = error?.response?.data?.error?.message || "please double check your credentials"
    //or
    const errorMessage = error.response.data.error.message || "please double check your credientials"
    toast.error(errorMessage)
  return null
}
}


16.loginUser.jsx 
action:loginAction(store);
Form=>formData(), Object.fromEntries([... new URL(response.url).search.entries()]), 
post("/auth/local", data)
post("/auth/local", {identifier:"test@test.com", password:"secret"})
<Form method="POST></Form>

export const action = (store)=> async ({request})=>{
  let formData= await request.formData()
  let data= Object.fromEntries(formData)
  // console.log(data) //{identifier: 'sathishfrontend@gmail.com', password: 'Sathishfrontend@'}

  // console.log(store) in the store we have dispatch function.
  // const dispatch= useDispatch() it's wont work here in child component
  try{
    let response= await customFetch.post('/auth/local', data)
    store.dispatch(loginUser(response.data))
    // console.log(response) //{data : jwt: "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NjY4MCwiaWF0IjoxNzM1ODQ0MzIzLCJleHAiOjE3Mzg0MzYzMjN9.mSofj-NfnEFd9dzrsqA5XL76fn1AfCk7N-z7bJVAZ1U", 
    // user: {id: 6680, username: 'Sathish_frontend', email: 'sathishfrontend@gmail.com', provider: 'local', confirmed: true, …}
    //here it returns the jwt token and user details like {id, username, email, provider, confirmed}
    toast.success("logged in successfully")
    return redirect("/")
  }
  catch(error){
    console.log(error)
    let errorMessage= error.response.data.error.message || "Please double check your credientials"
    toast.error(errorMessage)
    return null
  }
}


  const loginAsGuestUser=async ()=>{
    try{
      const response= await customFetch.post("/auth/local", {identifier:"test@test.com", password:"secret"})
      // console.log(response)
      console.log(response.data) //jwt: 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpZCI6NCwia…3OTF9.UrbLkgFvrS_GNfzBzi1OlRhXF2WBeH4gTH-KSP_zbZI', 
      // user: {id: 4, username: 'demo user', email: 'test@test.com', provider: 'local', confirmed: true, …}}}
      //here you can get jwt, user details like {id, uername:"demo", email:test@test.com, ...}
      dispatch(loginUser(response.data))
      toast.success("welcome guest user")
      navigate("/")
    }
    catch(error){
      // console.log(error)
      toast.error("guest user login error. please try again")
    }
  }



3.  CART LINK
          <NavLink to="/cart" className="btn btn-ghost btn-circle btn-md ml-4">
            <div className="indicator">
              <BsCart3 className="h-6 w-6" />
              <span className="badge badge-sm badge-primary indicator-item">
                {numItemsInCart}
              </span>
            </div>
          </NavLink>

4. utils/index.jsx
 import axios from "axios"
const productionUrl = "https:/strapi-store-serveronrender.com/api";
export const customFetch= axios.create({
    baseURL: productionUrl
})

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

          
5. Landing
import {loader as landingLoader} from "./Landing" (App.js)
loader:LandingLoader (App.js)
let url="/products?featured=true"
export const loader=async()=>{
    let response= await customFetch(url)
    let products= await response.data.data;
    return {products}
}
6.ErrorElement 
import {useRouteError} from "react-router-dom"
const error=useRouteError()
const {message}= error;
here message "Network Error..." 
There was an error...

7. npm install dayjs --save

import day from "dayjs"
import advancedFormat from 'dayjs/plugin/advancedFormat' 
dayjs.extend(advancedFormat)

    const {address, createdAt,name, numItemsInCart, orderTotal,  }=order.attributes
    const date= day(createdAt).format("hh:mm a - MM Do, YYYY")
    //or
     // const date= day(createdAt).format('YYYY-MM-DD HH:mm:ss');
                //hours minutes am/pm Month Day Year

                <table>
                <thead>
                <tr>=>table row
                <th>Name</th> =>table heading
                <th>Address</th>
                <th>Product</th>
                <th>Cost</th>
                <th className="hidden sm:block">Date</th>
                <thead>
                <tbody>
                {
                  <tr>=>table row
                  <td>{name}</tr>=>table data
                  <td>{address}</td>
                }
                <tbody>
                <table>


8. Register.jsx
import {Form, redirect}from "react-router-dom"
when Form comes you should use 
const action = async({request})=>{
let formData= await request.formData()
let data= Object.fromEntries(formData)
try{
  let response= await customFetch.post("/auth/local/register", data)
  //here you can get jwt, userdetails like username, email,...
  toast.success("account created successfully")
  return redirect("/login")
}
catch(error){
  ...
}
}
const Register=()=>{
  return (
    <Form method="POST">
    <FormInput type="text" name="username" label="username"/>
    ....
    </Form>
  )
}
export default Register;


9. Login.jsx
here we use Form then action, post, formData, Object.fromEntries(formData)
export const action=(store)=>({request})=>{
  let formData= .... same as well as register
  here we get data like {email:"", password:""}
  try{
    let response= await customFetch.post("/auth/local", data)
    store.dispatch(loginUser(response.data))
    toast.success("logged in successfully")
    return redirect("/")
  }
  catch(error){
    toast(errorMessage)
    return null;
  }
}

const Login=()=>{
  const dispatch=useDispatch()
  const navigate= useNavigate()
  const loginAsGuestUser=()=>{
    try{
      let response= await customFetch("/auth/local", {identifier:"test@test.com", password:"secret"})
      dispatch(loginUser(response.data))
    }
    catch(error){
      toast.error("guest user login error. please try again")
    }
  }
return(
  <Form>
  <FormInput .... />

  <button type="button" onClick={loginAsGuestUser}>Guest User</button>
  </Form>
)

}
export default Login;

10.