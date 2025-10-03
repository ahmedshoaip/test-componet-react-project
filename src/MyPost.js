// import SectionButton from "./SectionButton";

export default function Mypost({discrption,content,children}){ 
    return(
      <div className="Parent-post">
  
           <div className="post">
            {children}
            <h2 style={{padding:"20px 0px"}}>{content}</h2>
            <hr/>
            <p style={{padding:"20px 0px"}}>{discrption}</p>
        </div>
       
      </div>
    )
}