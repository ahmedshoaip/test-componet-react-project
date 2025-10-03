export default function Artical({name,email, children}){
    console.log( children);
   
    
    return(
        <>
        <div style={{backgroundColor:"red",width:"50%"}}> 
            <h2>
               {name}
            </h2>
            <h3>
               {email}
            </h3>
            <hr/>
            <p>
           { children}
            </p>
        </div>
        </>
    )
}