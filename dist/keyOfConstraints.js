"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
const user = {
    id: 223,
    name: "Mahfuz",
    address: {
        city: "Dhaka"
    }
};
const getPropertyFromObj = (obj, Key) => {
    return obj[Key];
};
const res = getPropertyFromObj(user, "name");
console.log(res);
//# sourceMappingURL=keyOfConstraints.js.map