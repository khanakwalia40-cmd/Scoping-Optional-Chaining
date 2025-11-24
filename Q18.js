// a) What is the output?

if (true) {
    let x = 10;
    var y = 20;
}
console.log(y); // 20
console.log(x); // ReferenceError: x is not defined

// Explanation:
// 'y' is declared with 'var', so it has function/global scope and is accessible outside the block.
// 'x' is declared with 'let', so it is block-scoped and NOT accessible outside the if block.
// Thus, console.log(y) prints 20, but console.log(x) throws a ReferenceError.

//b) Access values using optional chaining
const profile = {
    user: {
        details: {
            email: "test@mail.com"
        }
    }
};

console.log(profile.user?.details?.email); // test@mail.com
console.log(profile.user?.details?.phone); // undefined (does NOT throw error)

// c) Example where optional chaining prevents a runtime error
const data = {
    info: {
        name: "Alex"
    }
};

// Without optional chaining, this would throw an error:
console.log(data.info.address.city); // ❌ Error: Cannot read property 'city' of undefined

// Using optional chaining, this prevents runtime error and returns undefined:
console.log(data.info.address?.city); // ✅ undefined (NO error)
