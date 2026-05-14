"use strict";
// function hello(){
//     console.log("hello");
Object.defineProperty(exports, "__esModule", { value: true });
// }
// hello()
const arrayNumber = (value) => [value];
const arraywithGeneric = (value) => {
    return [value];
};
arrayNumber(5);
let val = arraywithGeneric(6);
console.log(val);
let tuple;
tuple = ["mahfuz", 23];
console.log(tuple);
let tuplewithgeneric = (n1, n2) => {
    return [n1, n2];
};
let x = tuplewithgeneric(2, true);
console.log(x);
const addStudentInfo = (student) => {
    return {
        course: "Next Level Dev",
        ...student
    };
};
const student1 = {
    name: "Mahfuz",
    age: 24,
    mobile: "redmi note 11"
};
const res = addStudentInfo(student1);
console.log(res);
//# sourceMappingURL=GenericFunction.js.map