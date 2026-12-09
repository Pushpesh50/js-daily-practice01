// function user(){
//     console.log("this is Function")
// }

// user()

// const user = () =>{
//     console.log("this is arrow Function")
// }

// user()

const user = {
    userName: "Hari",
    city: "Zanzamer",
    phoneNo:9601296013,

    welcome: () => {console.log(`${this.userName}, Welcome Website`)}
}

user.welcome()