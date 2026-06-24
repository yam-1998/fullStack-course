import React, { Component } from "react";
import Actions from "./Actions";

class PlayerInfo extends Component {
  constructor(props) {
    super(props);
    //binding of this to the function
    this.handleActions = this.handleActions.bind(this);
    this.formatActor = this.formatActor.bind(this);
    this.state = {
      // Set initial state
      endGame: this.props.theEnd
    };
  }


  handleActions(event) {
    if(this.props.theEnd===true){
      alert("באפשרותך להתחיל משחק חדש")
    }
    else{
      // Check if it's the player's turn
    if (this.props.myIndex === this.props.current) {
      this.setState({ endGame: true });
      // Get the action that was clicked
      const myAct = event.target.value;
      let num = this.props.info.currentNumber;
      // Check which action was clicked and update 'num' accordingly
      switch (myAct) {
        case "+1":
          num = num + 1;
          break;
        case "-1":
          num = num - 1;
          break;
        case "/2":
          num = num / 2;
          break;
        case "*2":
          num = num * 2;
          break;
      }
      //update the sum of the steps
      let newSteps = this.props.info.steps;
      newSteps = newSteps + 1;
      this.setState({ steps: newSteps });
      // Call the 'didIWin' and 'moveToNext' methods
      this.props.didIWin(num, this.props.myIndex);
      this.props.moveToNext(this.props.myIndex, newSteps);
      // Check if the game has ended for update the flag
      if (num === 100) {
        this.setState({ endGame: true });
      } else {
        this.props.moveToNext(this.props.myIndex, newSteps);
        this.setState({ endGame: false });
      }
    } else {
      alert("נא להמתין לתורך");
    }

    }
    
  }

  formatActor() {
    // Check if it's the player's turn and format the text accordingly
    return this.props.myIndex === this.props.current ? (
      <h4>תורך</h4>
    ) : (
      <h4>נא להמתין לתורך</h4>
    );
  }
  // Inline styles for the component
  styles = {
    fontSize: "30px",
    fontWeight: "bold",
    color: "yellowgreen"
  };

  render() {
    //display all the player details
    return (
      <div style={{ border: "3px solid yellowgreen", margin: "6%", display:"-ms-grid"}}>
        <span style={{ fontSize: "20px", fontWeight: "bold" ,color:"darkcyan"}}>שחקן: {this.props.info.name}</span>
        <span style={this.styles}>{this.formatActor()}</span>
        <p>צעדים: {this.props.info.steps}</p>
        <p
          style={{
            fontSize: "40px",
            border: "2px solid lightblue",
            margin: "10px 10px 0px 10px",
            color: "darkcyan",
            fontWeight: "bold",
          }}
        >
          {this.props.info.currentNumber}
        </p>
        <Actions handleActions={this.handleActions} />
        {this.props.info.scores.length&&<p>:מספר הצעדים שאיתם ניצחת</p>}
        <p> {this.props.info.scores.map((s, w) => (
            <span key={w}> |{s}| </span>
          ))}</p>
         
      
         {this.state.endGame && <div style={this.styles}>!אתה המנצח כל הכבוד</div>}
        <button
          style={{backgroundColor:"Highlight", 
          color:"azure",
          fontWeight: "bold",
          margin:"2%"}}
          
          onClick={() => {
            this.props.deleteActor(this.props.info.idActor);
          }}
        >
          צא מהמשחק
        </button>
      </div>
    );
  }
}

export default PlayerInfo;