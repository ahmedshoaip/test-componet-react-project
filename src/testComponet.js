import "./styleComponet.css"
export default function FristComponet(){
  let objsect={
    name:"Ahmed",
    age:20
  }
  return (<div>
  <h1> {objsect.name}test</h1>
  <h2 className={"bgRed"}>test2</h2>
    </div>
  )
}