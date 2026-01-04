import { useEffect } from "react";
import { useState } from "react";
import {GetBooks }from "../Services/BookService" 
import { Link } from "react-router-dom";


function BookList() { 

 
    
const [books , setBooks ] = useState([])  
const [loading, setLoading] = useState(true) 
const [categoris, setCategoris] = useState("Sports")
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
      <option value="" >välj kategori</option>
      
 
<option value="Fantasy">Fantasy</option>
<option value="Science Fiction">Science fiction</option>
<option value="Mystery">Deckare</option>
<option value="Romance">Romantik</option>
<option value="Horror">Skräck</option>
<option value="History">Historia</option>
<option value="Biography & Autobiography">Biografier</option>
<option value="Self-Help">Självhjälp</option>
<option value="Children's Books">Barnböcker</option>
<option value="Sports & Recreation">Sport</option>

</select>




<input
  type="text"
  value={input}
  onChange={(e) => setInput(e.target.value)}
  placeholder="Sök bok"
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
        const price = item.saleInfo; 

        

      
        
        return ( console.log(item.id), <li key={index}>

       <Link to={`/books/${item.id}`}>
          {info.imageLinks?.smallThumbnail && <img src={info.imageLinks.smallThumbnail} alt={info.title} />}
  
  
        <h3>{info.title}</h3>
        
        <p>{info.authors}</p>    
        <p>Pris: {price.listPrice?.amount
    ? `${price.listPrice.amount} ${price.listPrice.currencyCode}`
    : price.isEbook
    ? "Gratis (ebook)"
    : "Ej tillgänglig"}
</p>


   
        </Link>
        <button>Add to cart</button> 


        
       </li>)}
  
       ) }
     </ul>

      <Link>1</Link> <Link>2</Link> 
     
   

    </>
)

}

export default BookList