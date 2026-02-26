// import { Form , Link, useLoaderData} from "react-router-dom";
// import {FormInput, FormSelect, FormRange, FormCheckbox} from "../components/index"

// const Filters=()=>{
//     const{meta, params}=useLoaderData()
// const {companies, categories, pagination}=meta
// console.log(params)
// const {search, category, company, order, price, shipping}=params;
//     return (
//         <Form className=" bg-base-200 rounded-md px-8 grid gap-x-4 gap-y-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
//             <FormInput type="search" name="search" label="Search Product" size="input input-sm" placeholder="Search.." defaultValue={search}/>
//             <FormSelect name="category" label="select category" size="select-sm"  list={meta.categories}  defaultValue={category}/>
//             <FormSelect name="company" label="select company" size="select-sm"   list={meta.companies}  defaultValue={company}/>
//             <FormSelect name="order" label="sort BY"  size="select-sm" list={["a-z", "z-a", "high", "low"]} defaultValue={order}/>
//             <FormRange name="price" label="Select Price" size="range-md" value={price}/>
//             <FormCheckbox
//         name="shipping"
//         label="free shipping"
//         size="checkbox-sm"
//         defaultValue={shipping}/>
//             <button type="submit" className="btn btn-primary">Submit</button>
//             <Link to="/products" className="btn btn-primary">Reset</Link>
//         </Form>

//     )
// }
// export default Filters;



import { Form, useLoaderData , Link} from "react-router-dom";
import { FormCheckbox, FormInput, FormSelect, FormRange } from "./index"
const Filters = () => {
    const { meta , params} = useLoaderData()
    const { pagination, categories, companies } = meta;
    const {search, category, company, range, price, shipping}=params;
    return (
        <Form className="grid sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4">
            <FormInput type="search" name="search" label="search input" placeholder="Type here.." size="input input-border input-sm bg-base-300" defaultValue={search} />
            <FormSelect name="category" label="category Input" size="select select-sm select-border bg-base-300 w-56" list={categories}  defaultValue={category}/>
            <FormSelect name="company" label="company Input" size="select select-sm select-border bg-base-300 w-56" list={companies} defaultValue={company}/>
            <FormSelect name="range" label="Sort By" size="range range-sm range-border bg-base-300 w-56" list={["a-z", "z-a", "high", "low"]} defaultValue={range}/>
            <FormRange type="range" name="price" label="select price" size="range range-sm bg-base-300 range-border w-56" value={price}/>
            <FormCheckbox type="checkbox" label="free shipping" name="shipping" size="checkbox checkbox-sm checkbox-primary" defaultValue={shipping}/>
            <button type="submit" className="btn btn-primary mr-4">Search</button>
            <Link to="/products" className="btn btn-secondary">Reset</Link>
        </Form>
    )
}
export default Filters;