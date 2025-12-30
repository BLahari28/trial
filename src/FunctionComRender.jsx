import Home from "./Functioncomponentfiles/Home"
import OrderFood from "./Functioncomponentfiles/OrderFood"
import Items from "./Functioncomponentfiles/Items"
import Banner from "./Functioncomponentfiles/Banner"
//in three ways we can write the function
//General function
/*function FunctionComRender()
{
    return <>
        <Home></Home>
        <OrderFood></OrderFood>
        <Items></Items>
        <Banner></Banner>
    </>
    
}*/
//function Expression
/*let FunctionComRender=function()
{
    
    return <>
        <Home></Home>
        <OrderFood></OrderFood>
        <Items></Items>
        <Banner></Banner>
    </>
}*/
//Arrow Function(this is best way because of code consise)
let FunctionComRender=() =>
{
     return <>
        <Home></Home>
        <OrderFood></OrderFood>
        <Items></Items>
        <Banner></Banner>
    </>
}
export default FunctionComRender