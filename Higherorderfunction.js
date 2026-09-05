// //part-1
// //Q1.1
// function createSecureAccount(accountHolder,initialDeposit){
// let balance = initialDeposit;
// return {
//     deposit(amount){
//         if(amount>0){
//             balance += amount ;
//             return balance;
//         }
//         return "Invalid deposit amount";
//     },
//     withdraw(amount){
//         if(amount <= 0 && amount<=balance){
//             balance -= amount;
//         return balance;
//         }
//        return "Insufficirnt funds or invalid amount";
        
        
//     },
//     getAccountSummary(){
//         return{
//             accountHolder: accountHolder,
//             balance: balance
//         };
//     }
// };
// }
// const account = createSecureAccount("kavya",100000);
// console.log(account.deposit(1000));
// console.log(account.withdraw(750));
// console.log(account.getAccountSummary());
// console.log(account.balance);



// //Q1.2

// function createRateLimiter(limit,timeWindowMs){
//     let callCount =0;
//     let windowStart =Date.now()
//     return function (){
// const now = Date.now();

// if(now - windowStart >= timeWindowMs){
// windowstart = now;
// callCount = 0;
// }
// if(callCount<limit){
//     callCount++;
//     return true;
// }
// return false;
//     };
// }
// const allowRequest = createRateLimiter(3,5000);

// console.log(allowRequest());
// console.log(allowRequest());
// console.log(allowRequest());
// console.log(allowRequest());


// //Q1.3
// function createSequenceGenerator(prefix){
//     let current = 1;

//     return function(){
//         const result = `${prefix}-${current}`;
//         current++;
//         return result;
//     };
// }
// const order = createSequenceGenerator("ORDER");
// console.log(order());
// console.log(order());
// console.log(order());

// const user= createSequenceGenerator("USER");
// console.log(user());
// console.log(user());


// //Q1.4
// function memoize(fn){
//     const cache = new Map();
//     return function (...args){
//         const key = JSON.stringify(args);
//         if(cache.has(key)){
//             return cache.get(key);
//         }
//         const result =fn(...args);
//         cache.set(key,result);
//         return result;
//     };
// }
// let calls =0;
// const expensive = memoize(x =>{
//     calls++;
//     return x * x;
// });


// console.log(expensive(5));
// console.log(calls);

// console.log(expensive(5));
// console.log(calls);

// console.log(expensive(10));
// console.log(calls);

//Q1.5

function once(fn){
    let hasRun =false;
    let cachedResult;

    return function (...args){
        if(!hasRun){
            cachedResult = fn(...args);
            hasRun = true;
        }
        return cachedResult;
    };
}

let calls = 0; 
const initialize = once(()=>{
    calls++;
    return "Initialized";
});

console.log(initialize());
console.log(initialize());
console.log(initialize());
console.log(calls);


//Q2.1

function calculateStats(){
    function getMatrics(){
        const largeArray = new Array(5_000_000).fill("test_string");
        let totalLength = 0;
        for(let str of largeArray){
            totalLength += str.length;
        }
        const averageLength = totalLength / largeArray.length;
        return {totalLength ,averageLength};
    }
    return getMatrics();
}
console.log(calculateStats());

//Q2.2

function createModalController(modalId){
    let modalElement = document.createElement("div");
    modalElement.id = modalId;
    modalElement.textContect = "Model Contect";

    const handleClick =(e)=>{
        console.log("Modal clicked",e.target);
    };
    modalElement.addEventListener("click",handleClick);
    document.body.appendChild(modalElement);
    function teardown(){
        if(!modalElement) return;
        modalElement.removeEventListener("click",handleClick);
        modalElement.remove();
        modalElement = null;
    }
    return {
        teardown
    };
}










