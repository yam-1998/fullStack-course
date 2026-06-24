import React, { Component } from "react";
import "./App.css";
import PlayerInfo from "./components/PlayerInfo";
// Helper function to get a random number
const getRandomNumber = () => {
  return Math.floor(Math.random() * 100);
};
class App extends Component {
  constructor(props) {
    super(props);
    this.state = {
      // Initial winners
      winners: [
        { nameWinner: "", personalRecord: 0 },
        { nameWinner: "", personalRecord: 0 },
        { nameWinner: "", personalRecord: 0 },
      ],
       // Index of the player who is currently taking their turn
      whoIsTurn: 0,
       // Flag indicating if the game is over
      theEnd: false,
    };
    // Bind methods to `this`
    this.reset = this.reset.bind(this);
    this.moveToNext = this.moveToNext.bind(this);
    this.didIWin = this.didIWin.bind(this);
    this.deleteActor = this.deleteActor.bind(this);
    this.startNewGame = this.startNewGame.bind(this);
  }
    // Function to delete a player from the game
  deleteActor(idAct) {
    // If the game is still ongoing, show an alert and don't allow the player to quit
    if(this.state.theEnd===false){
      alert("תוכל לפרוש רק בסוף המשחק")

    }
    else
    {// Otherwise, remove the player from the list and start a new game with the updated list
      let tempList = [...this.props.thePlayers];
      let currentActorIndex = tempList.findIndex(
        (actor) => actor.idActor === idAct
      );
      delete tempList[currentActorIndex]
      let updateList=[]
      
      //let newList=[...tempList.slice(0, currentActorIndex), ...tempList.slice(currentActorIndex+1)];
      for(let i=0; i<tempList.length; i++)
      {
        if(i!==currentActorIndex){
          let player = tempList[i];
          player.idActor = i;
          tempList[i]=player;
          updateList.push(tempList[i])
        }
        
      }
      this.props.nextGame(updateList);
    }
   
  }
  // Function to check if a player has won the game
  didIWin(currentNumber, thisTurn) {
    let tempPlayers = this.props.thePlayers;
    tempPlayers[thisTurn].currentNumber = currentNumber;
    this.props.nextGame(tempPlayers);
    // If the current player has reached 100, update their personal record and the leaderboard
    if (currentNumber === 100) {
      this.setState({ theEnd: true });
      tempPlayers[thisTurn].personalRecord = tempPlayers[thisTurn].personalRecord + 1;
      tempPlayers[thisTurn].scores.push(tempPlayers[thisTurn].steps+1);
      this.props.nextGame(tempPlayers);
      const currentPlayer = tempPlayers[thisTurn];
      const currentWinnerIndex = this.state.winners.findIndex(
        (winner) => winner.nameWinner === currentPlayer.name
      );

      if (currentWinnerIndex === -1) {
        // the current player is not in the winners list
        const newWinner = {
          nameWinner: `${currentPlayer.name}`,
          personalRecord: 1,
          key: Math.random(),
        };
        const newWinners = [...this.state.winners, newWinner];
        newWinners.sort((a, b) => b.personalRecord - a.personalRecord);
        const topThreeWinners = newWinners.slice(0, 3);
        this.setState({ winners: topThreeWinners });
      } else {
        // the current player is already in the winners list
        const newWinners = [...this.state.winners];
        newWinners[currentWinnerIndex].personalRecord += 1;
        newWinners.sort((a, b) => b.personalRecord - a.personalRecord);
        const topThreeWinners = newWinners.slice(0, 3);
        this.setState({ winners: topThreeWinners });
      }
      this.reset();
    }
  }
 // Function to reset the game
  reset() {
    this.setState({ theEnd: true });
    let tempPlayers = this.props.thePlayers;
    for (let i = 0; i < tempPlayers.length; i++) {
      tempPlayers[i].currentNumber = "";
      tempPlayers[i].steps = 0;
    }
    this.props.nextGame(tempPlayers);
    this.setState({whoIsTurn:0, theEnd:true})
  }

  startNewGame() {
    this.setState({theEnd:false})
    let tempPlayers = this.props.thePlayers;
    for (let i = 0; i < tempPlayers.length; i++) {
      tempPlayers[i].currentNumber = getRandomNumber();
      tempPlayers[i].steps = 0;
    }
    this.props.nextGame(tempPlayers);
    this.setState({whoIsTurn:0})
  }

 //Move the game to the next turn and update the player's steps.

moveToNext(thisTurn, newSteps) {
  let tempPlayers = this.props.thePlayers;

  // Update the current player's steps with the new number of steps
  tempPlayers[thisTurn].steps = newSteps;

  // Calculate the index of the next player in the list
  const lengList = this.props.thePlayers.length;
  const nextPlace = (thisTurn + 1) % lengList;

  // Update the state to indicate whose turn it is now
  this.setState({ whoIsTurn: nextPlace });

  // Update the game with the new list of players, including the updated steps
  this.props.nextGame(tempPlayers);
}


  render() {
    return (
      <div className="App">
         {this.props.thePlayers.length > 0 && (
          <button style=
          {{backgroundColor:"Highlight", 
          color:"azure",margin:"3% 25% 0% 0%",
            fontSize:"20px",
            fontWeight: "bold" }}
           onClick={this.startNewGame}>התחל משחק חדש</button>
        )}
        <div style={{border:"solid 5px lightGray", color:"GrayText" , float:"left", margin:"2% 1% 0% 7%"}}>
          <p>:טבלת השיאים של המנצחים שלנו</p>
          {this.state.winners.map((x, i) => (
            <span style={{display:"flex-box", fontWeight: "bold" }} key={i}>
              {x.personalRecord&& <span><span> | {x.nameWinner}</span>
              <span > Score: {x.personalRecord} | </span> </span>}
              
            </span>
        ))}
        </div>
        
        {this.props.thePlayers.map((actor, index) => (
          <>
            <PlayerInfo
              key={index}
              info={actor}
              current={this.state.whoIsTurn}
              myIndex={index}
              moveToNext={this.moveToNext}
              didIWin={this.didIWin}
              deleteActor={this.deleteActor}
              theEnd={this.state.theEnd}
            />
          </>
        ))}
       
      </div>
    );
  }
}

export default App;