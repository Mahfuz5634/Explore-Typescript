"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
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
//# sourceMappingURL=Constraints.js.map