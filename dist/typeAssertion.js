"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const kgConverter = (input) => {
    if (typeof input == 'number') {
        console.log("number value");
        return `total: ${input * 100}`;
    }
    else if (typeof input == "string") {
        let [val] = input.split("");
        return `convert value is: ${Number(val) * 100}`;
    }
};
const first = kgConverter(200);
console.log(first);
//# sourceMappingURL=typeAssertion.js.map