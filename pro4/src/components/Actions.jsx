import React, { Component } from "react";

// The options that the playerד has to choose how to update their number.
class Actions extends Component {
  
  // Define the styles for the buttons
  stylesG = {
    border: "2px solid lightblue",
    margin: "2px 10px 10px 10px",
    color: "darkcyan",
    fontWeight: "bold",
  }
  
  // Define the styles for the individual buttons 
  stylesP = {
    border: "4px solid lightblue",
    margin: "3px",
    color: "darkcyan",
    fontWeight: "bold",
  }

  // Render the component with buttons that call the parent component's handleActions method when clicked
  render() { 
    return (
      <div style={this.stylesG}>
        <button style={this.stylesP} onClick={(evt)=>this.props.handleActions(evt)} value="+1">+1</button>
        <button style={this.stylesP} onClick={(evt)=>this.props.handleActions(evt)} value="-1" >-1</button>
        <button style={this.stylesP} onClick={(evt)=>this.props.handleActions(evt)} value="*2" >*2</button>
        <button style={this.stylesP} onClick={(evt)=>this.props.handleActions(evt)} value="/2" >/2</button>
      </div>
    );
  }
}

export default Actions;
