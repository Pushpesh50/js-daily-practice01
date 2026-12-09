// function user(){
//     console.log("this is Function")
// }

// user()

// const user = () =>{
//     console.log("this is arrow Function")
// }

// user()

// const user = {
//     userName: "Hari",
//     city: "Zanzamer",
//     phoneNo:9601296013,

//     welcome: () => {console.log(`${this.userName}, Welcome Website`)}
// }

// user.welcome()


// rest Parameters..

function sum(...numbers){

    let result = 0;
    for(let number of numbers){
        result += number;
    }
    return result;
}

console.log(sum(1,2,3,4,5));