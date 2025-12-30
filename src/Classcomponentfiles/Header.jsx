import React,{Component} from "react";
import ReactDOM from "react-dom/client";
 export default class Header extends Component {
    render() {
        return (
        <>
            <div className="HeaderContainer">
                <div><img src="https://cdn.zeptonow.com/web-static-assets-prod/artifacts/14.1.2/images/header/primary-logo.svg"></img></div>
                <div className="search-bar">
                    <div><span><i class="bi bi-search"></i></span></div>
                    <input type="text" placeholder="Search for"></input>
                </div>
                <div className="login">
                     <i class="bi bi-person-circle"></i>
                     <span>Login</span>
                </div>
                <div className="cart">
                            <i class="bi bi-cart3"></i>
                            <span>Cart</span>
                </div>
            </div>

        </>
        )
    }
}
//export default Header