import "./styleComponet.css"
export default function SectionButton({massege="no content"}){
    return(
        <div className="my-button"  >

           <div>
             <button>{massege}</button>
           </div>
           
        </div>
    )
}