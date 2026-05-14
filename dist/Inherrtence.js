"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class student {
    name;
    age;
    address;
    constructor(name, age, address) {
        this.name = name;
        this.age = age;
        this.address = address;
    }
    getSleep() {
        console.log(` ${this.name} is a student`);
    }
}
const student1 = new student("rifat", 20, "barishal");
student1.getSleep();
//# sourceMappingURL=Inherrtence.js.map