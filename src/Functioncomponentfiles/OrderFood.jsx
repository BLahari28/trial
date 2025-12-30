
function OrderFood()
{
    return<>
       <div>
         <div className="ordered">
            <p>Order food & groceries. Discover<br></br> best restaurants. Swiggy it!</p>
        </div>
        <div className="box"> 
            {/*<i class="bi bi-geo-alt"></i>*/}
            <input className="in"type="text" placeholder="select the location"></input>
             <input className="in" type="text" placeholder="Search for restaurant, item or more"></input>
        </div>
       </div>
    </>
}
export default OrderFood