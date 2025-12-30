import React,{Component} from "react";
import Header from "./Classcomponentfiles/Header";
import NavBar from "./Classcomponentfiles/NavBar";
import CardInsert from "./Classcomponentfiles/CardInsert";
import Order from "./Classcomponentfiles/Order"
import Footer from "./Classcomponentfiles/Footer";
// import Cards from "./Classcomponentfiles/Cards"
export default class ClassCompRender extends Component {
    render() {
        return <>
            {/* <Cards></Cards> */}
            <Header></Header>
            <NavBar></NavBar>
            <CardInsert></CardInsert>
            <Order></Order>
            <Footer></Footer>
            
        </>
        
    }
}