
import React from "react";
import ReactDOM from "react-dom/client";
class Footer extends React.Component{
    render()
    {
        return<>
        {
            <div className="card-container">
                <div className="card">
                        <div><img src="https://cdn.zeptonow.com/web-static-assets-prod/artifacts/14.2.0/images/pdp/place-order.svg" alt="order" /></div>
                        <h3>Open the app</h3>
                        <p>Choose from over 7000 products <br></br>across groceries,fresh fruits & veggies,<br></br> meat, pet care, beauty<br></br> items & more</p>
                    </div>
                    <div className="card">
                        <div><img src="https://cdn.zeptonow.com/web-static-assets-prod/artifacts/14.3.1/images/pdp/do-not-blink.svg" alt="order" /></div>
                        <h3>Place an order</h3>
                        <p>Add your favourite items to the cart<br></br> & avail the best offers</p>
                    </div>
                    <div className="card">
                        <div><img src="https://cdn.zeptonow.com/web-static-assets-prod/artifacts/14.3.1/images/pdp/enjoy.svg" alt="order" /></div>
                        <h3>Get free delivery</h3>
                        <p>Experience lighting-fast speed & <br></br>get all your items delivered in 10 minutes</p>
                    </div>
            </div>
        }
          
        </>
    }
}
export default Footer