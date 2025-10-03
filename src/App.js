// import logo from './logo.svg';
import './App.css';
import "./styleComponet.css"
// import FristComponet from './testComponet';
// import @fortawesom from "./"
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
     <Mypost content="Devoria" discrption="شركه متخصصه في تعليم البرمجه">
      <h1>20</h1>
     </Mypost >

     <Mypost content="Hello worled" discrption="this is hello worled artical"/>
     <Mypost content="post3" discrption="this is the body bost3"/>      
     </div>
     <div style={{ width:" 30%",
    border:"3px solid rgb(15, 103, 103)",
    /* padding: 45px; */  margin: "20px", display:"flex",flexWrap:"wrap" , } }>
        <SectionButton massege="hello" />
        <SectionButton/>
     </div>
     
     </div>
     {/*//======= container div======// */}
    </div>
  );
}

export default App;
