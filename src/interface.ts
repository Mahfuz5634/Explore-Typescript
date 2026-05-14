type use={     //type alias
    name:string
    age:number
}

interface Iuser{ //interface
    name:string
    age:number
}
interface role extends Iuser {
    role:"admin" | "users"
}
const user1:role={
     name:"Mahfuz",
     age:20,
     role:"admin"
}
console.log(user1);

type add=(num1:number,num2:number)=>number
interface Add{
    (num1:number , num2:number):number
}

const sum:add=(a,b)=>{
  return a+b;
}
console.log(sum(2,7));

