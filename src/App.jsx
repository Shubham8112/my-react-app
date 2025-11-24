import React from "react";
import Navbar from "./component/Navbar";
import "./App.css";
import Form from "./component/Form";
import About from "./component/About";
function App() {
  return (
    <div>
      {/* Example: passing props */}
      {/* <Navbar title="textUtils" aboutText="About TextUtils" /> */}

      {/* Or use the default props by uncommenting the next line */}
      <Navbar title="TextUtil"/>
      <div className="container my-3">
      <Form heading="Enter the text to analyze"/>
      <About/>
      </div>     
    </div>
  );
}

export default App;
