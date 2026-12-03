// import { Component } from "react";

// export default class Child extends Component {
//   render(){
//     console.log(this.props);
//     return (
//       <>
//         <h1>This is Child Component</h1>
//         <h1>{this.props.data}</h1>
//       </>
//     )
//   }
// }

import React from 'react'

const Child = (props) => {
  const s="Hi"
  return (
    <div>{props.data}</div>
  )
}

export default Child