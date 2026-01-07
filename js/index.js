 console.log(this)

function add(){
    console.log(this)
}
add()

const obj = {
    name: "adam",
    greet: function () {
        console.log(this)
    }
}
obj.greet()

const arrow = () => {
    console.log(this)
}
arrow()



function name(message,value){
    console.log(`${this.name}${message}${value}`)
}
let person={
    name:"bob"
}
name.call(person,helloworld,"value")

function name(message,value){
    console.log(`${this.name}${message}&{value}`)
}
let person={
    name:"bob"
}
name.apply(person,["hello world","value"])


function name(message,value){
    console.log(`${this.name}${message}${value}`)
}
let person={
    name:"bob"
}
const bindFun=name.bind(person)
bindFun("hello world","value")