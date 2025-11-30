import React, { Component } from "react";
import Greet from 'Components/Greet';
// import Button from 'Components/Button';

class App extends Component {
  state = { loading: false };

  render() {
    return (
      <div>
        <Greet />
        <Button onClick={() => console.log("button clicked")} />
      </div>
    );
  }
}

export default App;