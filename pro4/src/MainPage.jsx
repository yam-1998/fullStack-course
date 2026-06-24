import React, { Component } from "react";
import App from "./App";

// Function to generate a random number between 0-99
const getRandomNumber = () => {
  return Math.floor(Math.random() * 100);
};

// Global variable for unique actor IDs
let ID = -1;

class MainPage extends Component {
  constructor(props) {
    super(props);
    // Binding "this" to methods
    this.addActor = this.addActor.bind(this);
    this.nextGame = this.nextGame.bind(this);
    this.handleInputChange = this.handleInputChange.bind(this);
    // Initializing component state
    this.state = {
      intro: true,
      people: [], // List of actors with their attributes
      stylesAdd: { display: "none" }, // CSS style for adding new actor fields
      inputValue: "", // Value of input field for adding new actors
    };
  }

  // Method to show input fields for adding new actors
  show() {
    let newStyle = { display: "inline" };
    this.setState({ stylesAdd: newStyle });
  }

  // Handler for input change
  handleInputChange(event) {
    this.setState({ inputValue: event.target.value });
  }

  // Method to add a new actor to the list
  addActor() {
    let newPers = {
      name: this.state.inputValue,
      personalRecord: 0,
      currentNumber: getRandomNumber(),
      steps: 0,
      scores: [],
      idActor: ++ID // Incrementing global ID for each new actor
    };
    let newPersons = this.state.people;
    newPersons.push(newPers);
    this.setState({ people: newPersons, inputValue: "" });
  }

  // Method to update the list of players
  nextGame(persons) {
    this.setState({ people: persons });
  }

  // Rendering the main page
  render() {
    return this.state.intro === true ? (
      <div>
        <h1 style={{ margin: "10% 2% 10% 45%" }}>
          <button style={{ color: "aquamarine" }} onClick={() => this.show()}>
            הוסף שחקן
          </button>
        </h1>
        <span style={{ margin: "2% 2% 2% 40%" }}>
          <button
            style={this.state.stylesAdd}
            onClick={() => this.addActor(this.state.inputValue)}
          >
            הוסף
          </button>
          <span style={{ margin: "2% 2% 2% 2%" }}>
            <input
              style={this.state.stylesAdd}
              type="text"
              value={this.state.inputValue}
              onChange={this.handleInputChange}
            />
          </span>
        </span>

        <h1 style={{ margin: "10% 2% 20% 45%" }}>
          <button
            style={{ color: "aquamarine" }}
            onClick={() => this.setState({ intro: false })}
          >
            התחל לשחק
          </button>
        </h1>
      </div>
    ) : (
      <App thePlayers={this.state.people} nextGame={this.nextGame} />
    );
  }
}

export default MainPage;
