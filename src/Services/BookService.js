






    

export   async function  GetBooks(query = "game") {
  
    const API_URL = `https://www.googleapis.com/books/v1/volumes?q=${query}&startIndex=0&maxResults=40`;

    const response = await fetch(API_URL)

    if(!response){

        throw new Error("no books found")
        
    }

   const data = await response.json() 
   return data.items
  
   
  
  

  

  }
  
    
    
  

  


