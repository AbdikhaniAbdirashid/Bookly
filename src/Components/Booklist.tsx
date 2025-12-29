import { useEffect } from "react";
import { useState } from "react";
import {GetBooks }from "../Services/BookService" 
import { useLocation } from "react-router-dom";
import { Link } from "react-router-dom";


function BookList() { 
  const location = useLocation()
  console.log(location)
 
    
const [books , setBooks ] = useState([])  
const [loading, setLoading] = useState(true) 
const [categoris, setCategoris] = useState("react native")
const[title, setTitle]= useState("")
const [input, setInput] = useState("")  


useEffect(()=>{
  const LoadBooks = async() =>{
    
    const data = await GetBooks(categoris, title) 
    setBooks(data) 
    setLoading(false)
  
}
LoadBooks()

}, 
[categoris, title]);

const HandleInput = () => {
  if(input ) {
  setTitle(input);  
  setCategoris("")
  
  }
  
}; 

const ChangeCategory = (cat)=> {

 setCategoris(()=>cat)
 setTitle("")
console.log(books) 
}


if(loading) return <h3>loading</h3>

   
    
    return (
      <> 
    <select value={categoris} onChange={(e) => ChangeCategory(e.target.value)}>
      <option value={categoris} >välj kategori</option>
      
  <option value="javascript">JavaScript</option>
  <option value="React">React</option>
  <option value="css">CSS</option>-
  <option value="Node js">Node.js</option>
</select>




<input
  type="text"
  value={input}
  onChange={(e) => setInput(e.target.value)}
  placeholder="Sök titel eller författare"
  onKeyDown={(e) => {
    if (e.key === "Enter") {
      HandleInput();  // Kör samma funktion som när du klickar på knappen
    }
  }}
/>

     
     
     <button onClick={HandleInput}>sök</button>



        
      
 
      {books.length === 0 &&(<p>No books found</p>)} 

     <ul> 
      { books.map((item, index)=> {
        
        const info = item.volumeInfo;
      
        
        return (<li key={index}>

       <Link to={`/books/${item.id}`}>
          {info.imageLinks?.smallThumbnail && <img src={info.imageLinks.smallThumbnail} alt={info.title} />}
  
  
        <h3>{info.title}</h3>
        
        <p>{info.authors}</p>       
        <p>349kr</p>
        </Link>
        <button>Add to cart</button>

  
       </li>)}
  
       ) }
     </ul>
     
   

    </>
)

}

export default BookList