
//typeOff
type numeric= number | string;

const add =(n1:numeric ,n2:numeric)=>{
      if(typeof n1 === "number" && typeof n2 === "number"){
        return n1+n2;
      }
      else{
        return n1.toString()+n2.toString();
      }
}

console.log(add("2",2));
console.log(add(2,2));


//In Guard
type adminUse={
    name:string,
    role:string
}
type normalUse={
    name:string
}

 const guard=(user:adminUse |  normalUse)=>{
    if("role" in user){
console.log(user.role);   
    }
      
 } 