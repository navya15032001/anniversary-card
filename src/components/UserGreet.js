import React, {Component } from "react"
class UserGreet extends Component {
    constructor(props) {
        super(props)

        this.state={
            isLoggedIn: true
        }
    }
    render(){
    //     let message
    //(method-2) if(this.state.isLoggedIn){
    //     message = (
    //         <p>
    //             Welcome navya
    //         </p>
    //     )
    // }
    // else {
    //     message = (
    //         <p>
    //             Welcome Guest
    //         </p>
    //     )
    // }
    // return (
    //     <div>
    //         {message}
    //     </div>
    // ) 
// (method-1)    if(this.state.isLoggedIn){
//         return(
//             <div>
//                 Welcome navya
//             </div>
//         )
//     }
//     else{
//         return(
// <div> Welcome Guest</div>
//         )
//     }
return this.state.isLoggedIn ?
(
    <div> Welcome navya</div>
    ):(<div>Welcome Guest</div>
    
)
        
}
    
//     return(
//         <div>
//             <div>Welcome Naya</div>
//             <div>Welcome Guest</div>
//             </div>
// )
}


export default UserGreet
    