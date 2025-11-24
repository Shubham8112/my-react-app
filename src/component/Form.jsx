import React,{useState} from 'react'

export default function Form(props) {
    const handleUpClick = ()=>{
        // console.log("UpperCase Was clicked" + text);
        let newtext = text.toUpperCase();
        settext(newtext);
    }
    const handleDownClick = ()=>{
        let newtext = text.toLowerCase();
        settext(newtext);
    }
    const cleartext = ()=>{
        let newtext = '';
        settext(newtext);
    }
    const Italic = ()=>{
        let newtext = text.italics();
        settext(newtext);
    }
     const speak = () => {
        let msg = new SpeechSynthesisUtterance();
        msg.text = text;
        window.speechSynthesis.speak(msg);
    }
    const handleOnChange = (event) =>{
        settext(event.target.value)
    }
    // text = "new text"; //wrong way to change the state
    // settext("New text"); // correct way to change the state
    const [text, settext] = useState('Enter text here');
    return (
    <>
        <div>
            <h1>{props.heading}</h1>
            <div className="mb-3">
            <textarea className="form-control" value={text} onChange={handleOnChange} id="mybox" rows="8"></textarea>
            </div>
            <button className="btn btn-primary mx-2" onClick={handleUpClick}>Convert to Uppercase</button>
            <button className="btn btn-primary mx-2" onClick={handleDownClick}>Convert to Lowercase</button>
            <button className="btn btn-primary mx-2" onClick={cleartext}>ClearText</button>
            <button className="btn btn-primary mx-2" onClick={Italic}>Italic</button>
            <button type="submit" onClick={speak} className="btn btn-warning mx-2 my-2">Speak</button>
        </div>
        <div className="container">
            <h2>Your text summary</h2>
            <p> {text.split(" ").length} words and {text.length} characters</p>
            <p> {0.008 * text.split(" ").length} Minute read</p>
            <h2>Preview</h2>
            <p>{text}</p>
        </div>
    </>
  )
}

