import React from "react";
import Person from './Person'

function NameList(){
//     const names = ['Bruce','Clark','Diana']
//     const nameList=names.map(name => <h2>{name}</h2>)
//     return(
//         <div>
// {/* <h2>{names[0]}</h2>
// <h2>{names[1]}</h2>
// <h2>{names[2]}</h2> */
// nameList

// }
//         </div>
//     )
const names=['Bruce','Clark','Diana']
const persons =[
    {
        id:1,
        name:'Bruce',
        age:30,
        skill:'Angular'
    },
    {
        id:2,
        name:'lark',
        age:33,
        skill:'React'
    },
    {
        id:3,
        name:'Diana',
        age:22,
        skill:'Angular'
    },
]
const NameList = names.map((names,index) => <h2 key={index}>{index} {names}</h2>) 

return (
    <div>
        {NameList}
    </div> 
)

}
export default NameList 