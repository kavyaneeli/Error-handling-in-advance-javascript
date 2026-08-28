// Instructions
// 📌 Topic 1: Custom Error Classes & Blueprints (extends Error)
// Q1.1 (Create a Blueprint): Write a class for a custom error called UnauthorizedAccessError. The constructor should take a role. Set the error message to say "Access denied for user role: [role]". Don't forget to set the this.name property correctly.
// Q1.2 (Business Logic Error): Create a custom error class called OutOfStockError. It should take a productName and requestedQty. The error message should be: "Cannot fulfill order: Only [requestedQty] units requested for [productName] are currently unavailable."

// // Q1.3 (Using Super): Explain in 2-3 sentences why you must call super(message) inside your custom error constructor. What happens to the error object if you leave it out?
// // 📌 Topic 2: Error Propagation & Layered Architecture
// // Q2.1 (Separating Concerns): Rewrite a function called fetchUserData(userId) so it only handles data and has no code that changes the website UI (DOM). If the ID is wrong or the fetch fails, how should this function tell the UI handler that something went wrong?

// // Q2.2 (Moving Errors Up): Create an async function called validateAge(age). If the age is under 18, throw a ValidationError. Then, write a second function called submitForm() that runs validateAge(15) inside a try/catch block and logs the error it receives.

// // Q2.3 (Passing Errors Along): When would you catch an error in an API function and then immediately throw it again? Provide a short code example of this "re-throwing" technique.

// // 📌 Topic 3: Graceful Degradation & Fallback Strategies
// // Q3.1 (Setting Defaults): You have a user object: { name: '', avatar: null, settings: undefined }. Use the ?? or || operators to create three variables that provide backup values ('Anonymous', 'default-avatar.png', and a light theme object) if the original data is missing.



// // Q3.2 (Showing Different UI Errors): Write a catch(error) block using instanceof to show different messages: show an orange warning for InvalidInputError, a red error card for ProductNotFoundError, and a generic banner for any other type of error.


// //Q1.1

// class UnauthorizedAccessError extends Error {
//     constructor(role) {
//         super(`Access denied for user role: ${role}`);
//         this.name = "UnauthorizedAccessError";
//     }
// }
// try{
//     throw new UnauthorizedAccessError("guest");
// }
// catch(error) {
//     console.error(error.name);
//     console.error(error.message);
// }

// //Q1.2

// class OutOfStockError extends Error {
//     constructor(productName, requestedQty) {
//         super(`Cannot fulfill order: Only ${requestedQty} units requested for ${productName} are currently unavailable.`);
//         this.name = "OutOfStockError";
//     }
// }

// try{
//     throw new OutOfStockError("Laptop", 5);
// }
// catch(error) {
//     console.error(error.name);
//     console.error(error.message);
// }
// //Q1.3
// class MyCustomError extends Error {
//     constructor(message) {
//         super(message); // Call the parent class constructor with the message
//         this.name = "MyCustomError"; // Set the name property to the custom error name
//     }
// }
// try{
//     throw new MyCustomError("Something went wrong!");
// }
// catch(error) {
//     console.log(error);
    
    
// }

// //topic 2
// //Q2.1
// async function fetchUserData(userId) {
//     const response = await fetch(`https://jsonplaceholder.typicode.com/users/${userId}`);

//     if(!response.ok) {
//         throw new Error("Failed to fetch user data");
//     }

//     return await response.json();
// }
// async function displayUser() {
//     try {
// //         const user = await fetchUserData(1);
// //         // Update the UI with userData here
// //         console.log("User:", user);
// //     } catch (error) {
// //         // Handle the error in the UI, e.g., show an error message
// //         console.error(" UIError:", error.message);
// //     }
// // }
// // displayUser();

// //Q2.2

// class ValidationError extends Error {
//     constructor(message){
//         super(message);
//         this.name="ValidationError";
//     }
// }

// async function validationAge(age){
//     if(age<18){
//         throw new ValidationError("Age must be 18 or above");
//     }
//     return true;
// }
// async function submitForm() {
//     try{
//         await validationAge(15);
//         console.log("Form submitted successfully");
//     }catch(error){
//         console.log(error.name);
//         console.log(error.message);
//     }
// }
// submitForm();


//Q2.3

 async function getUserData(){
     try{
         const response = await fetch("https://jsonplaceholder.typicode.com/user/1");
        if(!response.ok){
            throw new Error("API request failed");
         }
         return await response.json();
     }catch (error){
         console.log("API Layer:",error.message);
         throw error;
     }
 }
async function application() {
     try{
        const data = await getUserData();
       console.log(data);
    }catch(error){
       console.log("Application Layer:", error.message);
    }
 }
 application();

//topic 3
//Q3.1

 const user ={
    name: "",
     avatar:null,
    settings:undefined

 };
const displayName = user.name || "Anonymous";
const userAvatar = user.avatar ?? "default-avatar.png";
 const theme = user.settings ?? {
     theme: "light"
 };
 console.log(displayName);
console.log(userAvatar);
console.log(theme);

function handleError(error){
    if(error instanceof InvalidInputError){
        console.log("Warning:",error.message);
    }else if(error instanceof ProductNotFoundError){
        console.log("Error Card:",error.message);
    }else{
        console.log("something went wrong.Please try again.")
    }
}

try{
    throw new InvalidInputError("Please enter a valid product ID");
}catch(error){
    handleError(error);
}
try{
    throw new ProductNotFoundError("Product was not found");
}catch(error){
handleError(error);
}
try{
    throw new Error("Unknown error");
}catch(error){
    handleError(error)
}











