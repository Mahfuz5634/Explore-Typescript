//oop - object oriented programming
//class -> object
class Animal{
    public name:string;
    sound:string;
    fly:boolean;

    constructor(name:string ,sound:string,fly:boolean){
        this.name=name;
        this.sound=sound;
        this.fly=fly;
    }
    makesound(){
        console.log(`${this.name} class,it's sound ${this.sound}`);
    }
}

const dog=new Animal("doges bhai","ghew ghew",false);
const cat=new Animal("cats bhai","mew mew",false);

// cat.makesound();

//parameters property
class Animals{
   

    constructor(public name:string ,public sound:string,public fly:boolean){
     
    }
    makesound(){
        console.log(`${this.name} class,it's sound ${this.sound}`);
    }
}

const cats=new Animals("cats bhai","mew mew",false);
console.log(cats);
