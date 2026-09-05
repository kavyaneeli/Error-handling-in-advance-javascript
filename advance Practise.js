// 

// promise.then(result =>{
//     console.log(result);
// });


// Promise.resolve(10)

// .then(x =>{
//     return x*2;
// })
// .then(x =>{
//     return x+5;
// })
// .then(x =>{
  //  console.log(x)
//});



// Promise.resolve(10)
// .then(x=>{
//     return x*2;
// })
// .then(x =>{
//     throw new Error("Something went wrong");
// })
// .then(x =>{
//     console.log("This won't execute");

// 



// Promise.resolve (10)
// .then(x =>{
//     return Promise.resolve(x + 2);
// });

// .then(x =>{
//     console.log(x)
// });



// const p1 = Promise.resolve("A");
// const p2 = Promise.resolve("B");
// const p3 = Promise.resolve("C");

// Promise.all([p1,p2,p3])
// .then(result =>
//     console.log(result));


// Promise.all([
//     Promise.resolve("A"),
//     Promise.reject("Error"),
//     Promise.resolve("C")
// ])
// .catch (error => console.log(error))



// Promise.any([
//     Promise.reject("Error 1"),
//     Promise.reject("Error 2"),
//     Promise.reject("Error 3"),
// // ])
// // .then (result =>console.log(result));


// Promise.race([
//     new Promise(resolve =>
//         setTimeout(()=>resolve("A"),2000)),
//     new Promise (resolve =>
//         setTimeout(()=> resolve("B"),1000))
    
// // ])
// // .then(console.log);


// Promise.allSettled([
//     Promise.resolve("A"),
//     Promise.reject ("B")
// ])
// .then(console.log)

// console.log("A");
// Promise.resolve().then(()=>{
//     console.log("B");
// });
// console.log("C");



// console.log("1");
// setTimeout(()=>{
//     console.log("2")
// },0);

// Promise.resolve().then(()=>{
//     console.log("3");
// });
// console.log("4");


// async function hello(){
//     return "Hello";
//}


// async function getData(){
//     const result = await Promise.resolve("Hello");
//     console.log(result);
// }
// getData()

// async function getData(){
//     const user = await getUser();
//     const posts = await getPosts(user.id);
//     console.log(posts);
// }


//13





// Promise.resolve (10)
// .then(x=>x*2)
// .then(x=>x+10)
// .then(console.log)


















