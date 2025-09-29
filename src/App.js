// import logo from './logo.svg';
import './App.css';
import "./styleComponet.css"
// import FristComponet from './testComponet';
import Myheader from "./MyHeader"
import Mypost from "./MyPost"
import SectionButton from "./SectionButton"
function App() {
  return (
    <div className="App">
     <Myheader/>
     {/*======= container div====== */}
     <div style={{display:"flex", justifyContent:"center", textAlign:"center", width:"80%"}}>

      <div style={{width:"70%"}}>
     <Mypost/>
     <Mypost/>
     <Mypost/>
     <Mypost/>
     </div>
     <div style={{ width:" 30%",
    /* padding: 45px; */  margin: "20px"}}>
        <SectionButton/>
     </div>
     
     </div>
     {/*//======= container div======// */}
     


    </div>
  );
}

export default App;
