import { Component } from "react";
class SaveOrder extends Component
{
    constructor(props)
    {
        super(props)
    }
    render()
    {
        console.log(this.props);
        console.log(Object.keys(this.props))
        return(
            <div>
                 <img src={this.props.banner} alt={this.props.title} style={{width:"340px",height:"300px"}} />
                 <p>{this.props.badge}</p>
                 <h4>{this.props.title}</h4>
                 <p>{this.props.ordervalue}</p>
                 <button>{this.props.cta}</button>
                <p><a href="">{this.props.details}</a></p>
            </div>
        )
    }
}
export default SaveOrder