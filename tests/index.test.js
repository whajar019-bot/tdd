// import { describe, expect, it } from "vitest";
// import { sayHello } from "../src";
// import { ERROR_MESSAGES } from "../src/error-msg";

// describe("tests for sayHello function with different values", ()=>{
//     it("should return 'hello BOB' when called with 'bob' as argument", ()=>{
//         const r = sayHello("bob");
//         expect(r).toBe("Hello BOB");
//     })    
    
//     it("should return an error if called with a boolean value", ()=>{
//         expect(()=> sayHello(true) ).toThrow("name needs to be the type of a string ...");
//     })
// });

import { describe, expect, it } from "vitest";
import { sayHello } from "../src";
import { ERROR_MESSAGES } from "../src/error-msg";

describe("tests for sayHello function with different values", () => {

    it("should return 'hello BOB' when called with 'bob' as argument", () => {
        const r = sayHello("bob");
        expect(r).toBe("Hello BOB");
    });

    it("should return an error if called with a boolean value", () => {
        expect(() => sayHello(true)).toThrow(ERROR_MESSAGES.stringErr);
    });

});