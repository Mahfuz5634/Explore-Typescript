// function hello(){
//     console.log("hello");

// }

// hello()

const arrayNumber=(value:Number)=>[value];

const arraywithGeneric=<T>(value:T)=>{
    return [value]
}

arrayNumber(5);
let val=arraywithGeneric(6);
console.log(val);

let tuple:[string,number];
tuple=["mahfuz",23]
console.log(tuple);

let tuplewithgeneric=<X,Y>(n1:X , n2:Y)=>{
  return[n1,n2];
}

let x=tuplewithgeneric(2,true);
console.log(x);

const addStudentInfo=<T>(student:T)=>{
    return{
        course:"Next Level Dev",
        ...student
    }
}

const student1={
     name:"Mahfuz",
     age:24,
     mobile:"redmi note 11"
}
const res=addStudentInfo(student1);
console.log(res);