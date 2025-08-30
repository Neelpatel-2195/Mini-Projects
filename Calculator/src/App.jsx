import { useState } from "react";
import "./App.css";
import Button from "./Components/Button.jsx";
import Display from "./Components/Display.jsx";

function App() {
  const [calVal, setCalVal] = useState("");

  const onButtonClick = (buttonText) => {
    if (buttonText === "C") {
      setCalVal("");
    } else if (buttonText === "=") {
      let result = eval(calVal);
      setCalVal(result);
    } else {
      let newDisplayValue = calVal + buttonText;
      setCalVal(newDisplayValue);
    }
  };
  return (
    <>
      <div className="calculator-container">
        <Display displayValue={calVal}></Display>
        <Button onButtonClick={onButtonClick}></Button>
      </div>
    </>
  );
}

export default App;
