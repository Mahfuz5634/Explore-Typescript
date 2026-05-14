class parent{
    name:string;
    age:number;
    address:string
    
    constructor(name:string , age:number, address:string){
        this.name=name;
        this.age=age;
        this.address=address;
    }

    getSleep(){
        console.log(` ${this.name} is a student`);
    }
}


class student extends  parent{
      
      read:string;

      constructor(name:string, age:number,address:string, read:string){
        super(name,age,address)
        this.read=read
      }

}

const student1=new student("rifat",20,"barishal","five")
student1.getSleep();