"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
class parent {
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
class student extends parent {
    read;
    constructor(name, age, address, read) {
        super(name, age, address);
        this.read = read;
    }
}
const student1 = new student("rifat", 20, "barishal", "five");
student1.getSleep();
//# sourceMappingURL=Inheritence.js.map