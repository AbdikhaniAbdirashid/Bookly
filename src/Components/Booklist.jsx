import { useEffect } from "react";
import { useState } from "react";
import {GetBooks }from "../Services/BookService"


function BookList() {
 
    
const [books , setBooks ] = useState([])  
const [loading, setLoading] = useState(true) 
const [categoris, setCategoris] = useState("react")


useEffect(()=>{
  const LoadBooks = async() =>{
    
    const data = await GetBooks(categoris) 
    setBooks(data) 
    setLoading(false)
  
}
LoadBooks()

}, 
[categoris]);



if(loading) return <h3>loading</h3>

   
    
    return (
      <> 
      <div>
        <h2>categories</h2> 
        <button  onClick={()=>setCategoris("javascript")}>javscript</button>
        <button  onClick={()=>setCategoris("html")}>Html</button>
        <button  onClick={()=>setCategoris("css")}>Css</button>
        <button  onClick={()=>setCategoris("Node js")}>Node js</button>


     <input type="text"  /> <button>sök</button>



        
      </div>
 

     <ul> 
     
      { books.map((item, index)=> {
        
        const info = item.volumeInfo;
      
        
        return (<li key={index}>
          
          {info.imageLinks?.smallThumbnail && <img src={info.imageLinks.smallThumbnail} alt={info.title} />}
  
  
        <h3>{info.title}</h3>
        
        <p>{info.authors}</p>       
        <p>349kr</p>
        <button>Add to cart</button>
  
       </li>)}
  
       ) }
     </ul>
     
   

    </>
)

}

export default BookList