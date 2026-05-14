//arrow funciton
//normal function

function add(a: number, b: number): number {
  return a + b;
}

const addNumber = (a: number, b: number) => a + b;

// console.log(addNumber(2,3));

const newUser= {
  name: "Mahfuz",
  age: 23,

  updateInfo(updateName:string){
     console.log(updateName+this.name);
  }
};

console.log(newUser.updateInfo("rahman"));
