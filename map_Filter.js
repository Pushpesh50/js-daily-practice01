const myNams = [1,2,3,4,5,6,7,8,9,10];

// let newNum = myNams.forEach( (num) => (console.log(num)) )

// console.log(newNum);

// const newNum = myNams.filter( (num) => num>5 )

// let newNum = []

// myNams.forEach( (num) => {
//     if(num>5){
//         newNum.push(num);
//     }
// } )

// console.log(newNum);

let newNum = myNams.map( (num) => {
    return num**2
}).filter( (num) => {
    return num%2 === 0
} )

console.log(newNum);


