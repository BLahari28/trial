import React,{Component} from "react";
import "./index.css";
import ClassCompRender from "./ClassCompRender";
import FunctionComRender from "./FunctionComRender";
import Kfc from "./Kfc";
//syntax of class based approach
/*Class filename extends React.Component
{
    render()
    {
      return 
    }
}*/
class App extends Component{
    render()
    {
        return<>
           {/* <ClassCompRender></ClassCompRender> */}
           {/* <FunctionComRender></FunctionComRender> */}
           <Kfc></Kfc>
        </>
    }
}
export default App