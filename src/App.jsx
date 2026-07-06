import { SendMessage } from "./SendMessage";
import { Routes, Route } from "react-router";
import { Link } from 'react-router';
import GetMessage from "./GetMessage";

function App() {
  

  return (
    <>
    <div className="links">
    <Link  to="/">Send message</Link>
    <Link to="/get">Get message</Link>
    </div>
    <Routes>
      <Route path="/" element={<SendMessage />} />
      <Route path="/get" element={<GetMessage />}/>
    </Routes>
     
    </>
  )
}

export default App
