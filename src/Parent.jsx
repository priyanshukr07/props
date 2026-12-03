import { Component } from "react";
import Child from "./Child";

export default class Parent extends Component{
  render(){
    return (<Child data={"Welcome to react"}/>)
  }
}

