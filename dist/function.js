"use strict";
//arrow funciton
//normal function
Object.defineProperty(exports, "__esModule", { value: true });
function add(a, b) {
    return a + b;
}
const addNumber = (a, b) => a + b;
// console.log(addNumber(2,3));
const newUser = {
    name: "Mahfuz",
    age: 23,
    updateInfo(updateName) {
        console.log(updateName + this.name);
    }
};
console.log(newUser.updateInfo("rahman"));
//# sourceMappingURL=function.js.map