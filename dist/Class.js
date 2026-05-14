"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
//oop - object oriented programming
//class -> object
class Animal {
    name;
    sound;
    fly;
    constructor(name, sound, fly) {
        this.name = name;
        this.sound = sound;
        this.fly = fly;
    }
    makesound() {
        console.log(`${this.name} class,it's sound ${this.sound}`);
    }
}
const dog = new Animal("doges bhai", "ghew ghew", false);
const cat = new Animal("cats bhai", "mew mew", false);
// cat.makesound();
//parameters property
class Animals {
    name;
    sound;
    fly;
    constructor(name, sound, fly) {
        this.name = name;
        this.sound = sound;
        this.fly = fly;
    }
    makesound() {
        console.log(`${this.name} class,it's sound ${this.sound}`);
    }
}
const cats = new Animals("cats bhai", "mew mew", false);
console.log(cats);
//# sourceMappingURL=Class.js.map