// https://jsonplaceholder.typicode.com/posts

// fetch("https://jsonplaceholder.typicode.com/posts")
//  .then(response => response.json())
//  .then(data => console.log(data))
//  .catch(error => console.log(error));


// fetch("https://jsonplaceholder.typicode.com/posts")
// .then(response => {
//   if(!response.ok){
//     throw new Error("Network response was not ok");
//  }
//  return response.json();
// }) 
//   .then(data => console.log(data))
//   .catch(error => console.log(error));



// async function fetchData(){
//   try {
//     const response = await fetch("https://jsonplaceholder.typicode.com/posts");
//     const data = await response.json();
//     console.log(data);
//   } catch (error) {
//     console.log(error);
//   }
// }

// fetchData();




// async function getPost() {
//   try {
//     const res = await axios.get("https://jsonplaceholder.typicode.com/posts");
//     console.log("This is my data :",res.data)
//   } catch (error) {
//     console.log("This is my error :",error)
//   }
// }

// getPost();

const API_URL = "https://jsonplaceholder.typicode.com/";


async function createPost() {
  try {
    const res = await axios.put(API_URL+"/posts/1",{ title: "My Post", body: "This is my last post ", userId: 1 });
    console.log("This is my data :",res.data)
  } catch (error) {
    console.log("This is my error :",error)
  }
}

createPost();
