document.addEventListener("DOMContentLoaded",function(){

    const myLibrary=[]
    const bookcount=myLibrary.length
    const displaycount=document.getElementById('numberofbooks');
   

    const dialog=document.getElementById('addbookdialog');
    const btnAdd=document.getElementById('add');
    const btnClose=document.getElementById('closedialog');
    const wrapper=document.querySelector('.wrapper')
   

    function Book(title,author,numberOfPages,read){
        this.id=crypto.randomUUID()
        this.title=title
        this.author=author
        this.numberOfPages=numberOfPages
        this.read=read

    }
     function addBookToLibrary(title,author,numberOfPages,read){
        const book=new Book(title,author,numberOfPages,read);
        myLibrary.push(book)
        console.log("Book added:",book);
        

     }
     //getting form inputs
     const form=document.getElementById('bookform');
     const titleInput=document.getElementById('title');
     const authorInput=document.getElementById('author');
     const numberofpagesInput=document.getElementById('numberOfPgaes');
     const readInput=document.getElementById('read');

     //prevent form reload
     form.addEventListener('submit',function(e){
        e.preventDefault(); //prevents the refreshing


        //get the values
        const title=titleInput.value 
        const author=authorInput.value;
        const numberOfPages=numberofpagesInput.value;
        const read=readInput.checked ? 'Yes':'No'

        //add book to library
        addBookToLibrary(title,author,numberOfPages,read);

        //display books to refresh books
        displayBook();
        form.reset();
        dialog.close()
     })

     



     //creating a new object to test if ID is working
    // const book1=new Book("1984","George","180","yes")
     //console.log(book1.id);
     //console.log(book1.numberOfPages);
     //console.log(book1.read);
     
     

     //testing if the the book is pushed into the array
    // addBookToLibrary("1984", "George", "180", "yes")
    // addBookToLibrary("Brave New World", "Aldous", "268", "no");
     //console.log(myLibrary);

     //A function that will display the books to users
      function displayBook(){

        const container=document.querySelector(".library");
        container.innerHTML="";
        //this line displays the number of books in the library
         displaycount.textContent=`${myLibrary.length} Number of books in your collection`
         //this loop creates new cards for the books
        myLibrary.forEach(book=>{
            const card=document.createElement('div');
            card.className='card';

            const labelTitle=document.createElement('label');
            labelTitle.textContent="Title";
            labelTitle.className='labelTitle'

            const labelAuthor=document.createElement('label');
            labelAuthor.textContent="Name of the Author";
            labelAuthor.className='labelAuthor'

            const labelpages=document.createElement('label');
            labelpages.textContent="Number of pages";
            labelpages.className='labelpages';

            const labelread=document.createElement('label');
            labelread.textContent="Have you read the book";
            labelread.className='labelread';

            const title=document.createElement('div');
            title.className='title';
            title.textContent=book.title;

            const author=document.createElement('div');
            author.className='author'
            author.textContent=book.author;

            const numberofpages=document.createElement('div');
            numberofpages.className='numberofpages';
            numberofpages.textContent=book.numberOfPages;

            const isread=document.createElement('div');
            isread.className='isread';
            isread.textContent=book.read

            const deleteBtn=document.createElement('button');
            deleteBtn.className='deleteBtn'
            deleteBtn.textContent='Delete'

            //append 
            card.appendChild(labelTitle)
            card.appendChild(title);
            card.appendChild(labelAuthor)
            card.appendChild(author);
            card.appendChild(labelpages)
            card.appendChild(numberofpages);
            card.appendChild(labelread)
            card.appendChild(isread);
            card.appendChild(deleteBtn)
            container.appendChild(card);
           

            deleteBtn.addEventListener('click',function(){
                const index=myLibrary.findIndex(b=>b.id===book.id);
                if(index>-1){

                    myLibrary.splice(index,1)
  
                }
                displayBook()
      })
        })
        
      }

      
displayBook()
//function that bring up the prompt if the add button is clicked
      function addbook(){
        dialog.showModal()
      }
      function closedialog(){
        dialog.close()
      }
      
      btnClose.addEventListener('click',closedialog)
      btnAdd.addEventListener('click',addbook)
      dialog.addEventListener('click',(e)=>{
        if(!wrapper.contains(e.target)){
            dialog.close()
        }
      })
      
     
})