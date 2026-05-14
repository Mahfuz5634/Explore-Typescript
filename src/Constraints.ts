const addStudentInfo=<T extends{
    name:string,
    age:number,
    mobile:string
}>(student:T)=>{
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