import React from "react"
import { UserContext } from "../App";
const Hook3 = () => {
  return ( 

    <div>
    <UserContext.Consumer>
    {value => <div>{value}</div>}
    </UserContext.Consumer>
    </div>
  )
}

export default Hook3