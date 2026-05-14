type User={
    id:number,
    name:string,
    address:{
        city:string
    }
}

const user:User={
     id:223,
     name:"Mahfuz",
     address:{
        city:"Dhaka"
     }
}

const getPropertyFromObj=<x>(obj:x , Key: keyof x)=>{
    return obj[Key];
}

const res=getPropertyFromObj(user,"name");
console.log(res);