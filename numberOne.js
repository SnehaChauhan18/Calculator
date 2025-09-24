// // Step 1: Shopping Cart

// let cart = {
//     items: [],

//     addItem: function(name, price){
//         this.items.push({name, price});
//     },
//     removeItem: function(name){
//         this.items = this.items.filter(item => item.name !== name);
//     },
//     getTotal: function(){
//         return this.items.reduce((sum, item) => sum + item.price, 0);
//     },
//     isEmpty: function(){
//         return this.items.length === 0;
//     }
// };

// cart.addItem("Apple", 50);
// cart.addItem("Mango", 30);
// console.log("Cart Total:", cart.getTotal());
// cart.removeItem("Apple");
// console.log("Cart Total after removing Apple:", cart.getTotal());
// console.log("Is cart empty?", cart.isEmpty());

// // Step 2: Student Marks System

// function getTopStudent(students){
//     let result = {};
//     for(let name in students){
//         if(students[name] > 80){
//             result[name] = students[name];
//         }
//     }
//     return result;
// }
// let students = {ravi:85, priya:92, sahiba:77,};
// console.log("Students above 80:", getTopStudent(students));

// // Step 3: Check if Any Object is Empty

// function isEmpty(obj){
//     return Object.keys(obj).length === 0;
// }
// console.log("Is{} empty?", isEmpty({}));
// console.log("Is {a:1 empty?", isEmpty({a:1}));












// // Student Discount Shopping Cart
// // Step 1: cart with discount logic

// let cart = {
//     items:[],
//     addItems: function(name, price){
//         this.items.push({name, price});
//     },
//     removeItem: function(name){
//         this.items = this.items.filter(item => item.name !== name);
//     },
//     removeItem: function(name){
//         this.items = this.items.filter(item => item.name !== name);
//     },
//     getTotal: function(studentName, students){
//         let total = this.items.reduce((sum, item) => sum + item.price, 0);

//         // Apply discount is student has high marks
//         if(students[studentName] >= 90){
//             console.log(studentName + " scored " + students[studentName] + " -> 20% discount applied");
//             total = total * 0.8; // 20% discount
//         }else if (students[studentName] >= 80){
//             console.log(studentName + " scored " + students[studentName] + " -> 10% discount applied!");
//             total = total * 0.9; //10% discount
//         }else{
//             console.log(studentName + " scored " + students[studentName] + " -> No discount.");
//         }
//         return total;
//     }
// };

// // Step 2: Students Data

// let students = {
//     sneha: 95,
//     priya: 85,
//     sahiba: 70
// };

// // Step 3: Example Usage

// // Sneha's cart
// cart.addItems("Apple", 50);
// cart.addItems("Maango", 30);
// console.log("Sneha's Total:", cart.getTotal("sneha", students));
// //Sneha scored 95 -> 20% discount -> Total = 64

// // Priya's cart

// cart.addItems("Banana", 40);
// console.log("Priya's Total:", cart.getTotal("Priya", students));
// // Priya scored 85 -> 10% discount -> Total applies discount

// // Sahiba's cart

// cart.addItems("orange", 60);
// console.log("Sahiba's Total:", cart.getTotal("sahiba", students));
// // Sahiba scored 70 -> No discount






// // Advanced Student Discount Shopping Cart

// let cart = {
//     items:[],

//     //Add item
//     addItem: function(name, price){
//         this.items.push({name, price});
//         console.log(`${name} added for ${price} Rupee`);
//     },

//     // Remove item
//     removeItem: function(name){
//         let befor = this.items.length;
//         this.items = this.items.filter(item => item.name !== name);
//         if(befor === this.items.length){
//             console.log(`${name} not found in cart`);
//         }else{
//             console.log(`${name} removed from cart`);
//         }
//     },
//     // List all items
//     listItems: function(){
//         if(this.items.length === 0){
//             console.log("🛒Cart is empty");
//             return;
//         }
//         console.log("Items in cart:");
//         this.items.forEach((item, index) => {
//             console.log(`${index + 1}.${item.name} - ${item.price}`);
//         });
//     },
//     // Clear cart
//     clearcart: function(){
//         this.items = [];
//         console.log("cart cleared!");
//     },
//     // Get total with discount
//     getTotal: function(studentName, students){
//         let total = this.items.reduce((sum, item) => sum + item.price, 0);

//         // Apply dicount based on marks
//         if(students[studentName] >= 90){
//             console.log(`${studentName} scored ${students[studentName]} -> 20% discount!`);
//             total = total *0.8;
//         }else if (students[studentName] >= 80){
//             console.log(`${studentName} scored ${students[studentName]} -> 10% discount!`);
//         }else{
//             console.log(`${studentName} scored ${students[studentName]} -> No discount.`);
//         }
//         return `Final Total for ${studentName}: ${total} Rupees`;
//     }
// };
// // student data
// let students = {
//     sneha: 95,
//     priya: 85,
//     sahiba: 70
// };

// // Example Usage

// cart.addItem("Apple", 50);
// cart.addItem("Mango", 30);
// cart.addItem("Banana", 40);

// cart.listItems();
// // Shows all items

// console.log(cart.getTotal("Sneha", students));
// // Sneha scored 95 -> 20% discount

// cart.removeItem("Mango");
// cart.listItems();

// console.log(cart.getTotal("Priya", students));
// // Priya scored 85 -> 10% discount

// cart.clearcart();
// cart.listItems();






// // Student Shopping System

// // Students data with marks
// let students = {
//     sneha: 95,
//     priya: 85,
//     sahiba: 70
// };

// // Main system to manage carts
// let shoppingSystem = {
//     carts: {}, //each student gets their own cart

//     // Create a new cart for student
//     createCart: function(studentName){
//         if(!students[studentName]){
//             console.log(`Student ${studentName} not found!`);
//             return;
//         }
//         this.carts[studentName] = {
//             items: [],
//             addItem: function(name, price){
//                 this.items.push({name, price});
//                 console.log(`${name} added for ${price} to ${studentName}'s cart`);
//             },
//             removeItem: function (name){
//                 let before = this.items.length;
//                 this.items = this.items.filter(item => item.name !== name);
//                 if(before === this.items.length){
//                     console.log(`${name} not found in ${studentName}'s cart`);
//                 }else{
//                     console.log(`${name} removed from ${studentName}'s cart`);
//                 }
//             },
//             listItems: function(){
//                 if(this.items.length === 0){
//                     console.log(`${studentName}'s cart is empty`);
//                     return;
//                 }
//                 console.log(`${studentName}'s cart:`);
//                 this.items.forEach((item, index) => {
//                     console.log(`${index + 1}. ${item.name} - ${item.price}`);
//                 });
//             },
//             clearcart: function(){
//                 this.items =[];
//                 console.log(`${studentName}'s cart cleared!`);
//             },
//             getTotal: function(){
//                 let total = this.items.reduce((sum, item) => sum + item.price, 0);

//                 // Apply discount
//                 if(students[studentName] >= 90){
//                     console.log(`${studentName} scored ${students[studentName]} -> 20% discount!`);
//                     total *= 0.8;
//                 }else if (students[studentName] >= 80){
//                     console.log(`${studentName} scored ${students[studentName]} -> 10% discount!`);
//                     total *= 0.9;
//                 }else{
//                     console.log(`${studentName} scored ${students[studentName]} -> No discount.`);
//                 }
//                 return `Final Total for ${studentName}: ${total}`;
//             }
//         };
//         console.log(`Cart created for ${studentName}`);
//     }
// };

// // Example Usage
// // Create carts
// shoppingSystem.createCart("sneha");
// shoppingSystem.createCart("priya");
// shoppingSystem.createCart("sahiba");

// // Sneha shopping
// shoppingSystem.carts.sneha.addItem("Apple", 50);
// shoppingSystem.carts.sneha.addItem("Mango", 100);
// shoppingSystem.carts.sneha.listItems();
// console.log(shoppingSystem.carts.sneha.getTotal());

// // Priya shopping
// shoppingSystem.carts.priya.addItem("Banana", 40);
// shoppingSystem.carts.priya.addItem("Milk", 60);
// shoppingSystem.carts.priya.listItems();
// console.log(shoppingSystem.carts.priya.getTotal());

// // Sahiba shopping
// shoppingSystem.carts.sahiba.addItem("Orange", 30);
// shoppingSystem.carts.sahiba.addItem("book", 200);
// shoppingSystem.carts.sahiba.listItems();
// console.log(shoppingSystem.carts.sahiba.getTotal());

// // sneha removes item
// shoppingSystem.carts.sneha.removeItem("Mango");
// shoppingSystem.carts.sneha.listItems();

// // priya remove item
// shoppingSystem.carts.priya.clearcart();
// shoppingSystem.carts.priya.listItems();








// // Student Shopping System with Login

// // student database (name + marks)
// let students = {
//     sneha: 95,
//     priya: 85,
//     sahiba: 70
// };
// // shopping system
// let shoppingSystem = {
//     carts:{},   //holds all carts
//     currentUser: null,   //logged in students

//     // login function
//     login: function(studentName){
//         if(!students[studentName]){
//             console.log(`student ${studentName} not found!`);
//             return;
//         }
//         this.currentUser = studentName;
//         if(!this.carts[studentName]){
//             this.carts[studentName] = {items: [] };
//         }
//         console.log(`${studentName} logged in successfully!`);
//     },

//     // loggout function
//     logout: function(){
//         if(this.currentUser){
//             console.log(`${this.currentUser} logged out.`);
//             this.currentUser = null;
//         }else{
//             console.log("No user is logged in.");
//         }
//     },

//     // add item
//     addItem: function (name, price){
//         if(!this.currentUser){
//             console.log("Please login first!");
//             return;
//         }
//         this.carts[this.currentUser].items.push({name, price});
//         console.log(`${name} added for ${price} to ${this.currentUser}'s cart`);
//     },

//     //remove item 
//     removeItem: function(name){
//         if(!this.currentUser){
//             console.log("Please login first!");
//             return;
//         }
//         let cart = this.carts[this.currentUser];
//         let before = cart.items.length;
//         cart.items = cart.items.filter(item => item.name !== name);
//         if(before === cart.items.length){
//             console.log(`${name} not found in ${this.currentUser}'s cart`);
//         }else{
//             console.log(`${name} removed from ${this.currentUser}'s cart`);
//         }
//     },

//     // list items
//     listItems: function(){
//         if(!this.currentUser){
//             console.log("Please login first");
//             return;
//         }
//         let cart = this.carts[this.currentUser];
//         if(cart.items.length === 0){
//             console.log(`$this.currentUser}'s cart is empty`);
//             return;
//         }
//         console.log(`${this.currentUser}'s cart:`);
//         cart.items.forEach((item, index) => {
//             console.log(`${index + 1}. ${item.name} - ${item.price}`);
//         });
//     },

//     // cart clear
//     clearcart: function(){
//         if(!this.currentUser){
//             console.log("Please login first!");
//             return;
//         }
//         this.carts[this.currentUser].item = [];
//         console.log(`${this.currentUser}'s cart cleared!`);
//     },

//     // Checkout
//     checkout: function (){
//         if(!this.currentUser){
//             console.log("Please login first!");
//             return;
//         }
//         let cart = this.carts[this.currentUser];
//         let total = cart.items.reduce((sum, item) => sum + item.price, 0);

//         // Apply discount based on marks
//         let marks = students[this.currentUser];
//         if(marks >= 90){
//             console.log(`${this.currentUser} scored ${marks} -> 20% discount!`);
//             total *= 0.8;
//         }else if(marks >= 80){
//             console.log(`${this.currentUser} scored ${marks} -> 10% discount!`);
//             total *= 0.9;
//         }else{
//             console.log(`${this.currentUser} scored ${marks} -> no discount.`);
//         }
//         console.log(`Final Total for ${this.currentUser}: ${total}`);
//     }
// };

// // Sneha logs in 

// shoppingSystem.login("sneha");
// shoppingSystem.addItem("Apple", 50);
// shoppingSystem.addItem("Mango", 100);
// shoppingSystem.listItems();
// shoppingSystem.checkout();
// shoppingSystem.logout();

// // Priya logs in

// shoppingSystem.login("priya");
// shoppingSystem.addItem("Milk", 60);
// shoppingSystem.addItem("Book", 200);
// shoppingSystem.listItems();
// shoppingSystem.checkout();
// shoppingSystem.logout();


// // Sahiba logs in

// shoppingSystem.login("sahiba");
// shoppingSystem.addItem("Orange", 30);
// shoppingSystem.listItems();
// shoppingSystem.checkout();
// shoppingSystem.logout();

// class Shopping{
//     constructor(){
//         this.carts = {} //store user carts
//         this.users = {} //store username + password
//     }

//     // Register a new user
//     register(studentName, password){
//         if(this.users[studentName]){
//             console.log("User already exists!");
//             return;
//         }
//         this.users[studentName] = password;
//         this.carts[studentName] = [];
//         console.log(`${studentName} registerd successfully`);
//     }

//     // Loggin With username + paassword
//     login(studentName, password){
//         if(!this.users[studentName]){
//             console.log("User name found!");
//             return false;
//         }
//         if(this.users[studentName] !== password){
//             console.log("Incorrect password!");
//             return false;
//         }
//         console.log(`${studentName} logged in successfully`);
//         return true;
//     }

//     // Add item to cart
//     addItem(studentName, item, price){
//         if(!this.carts[studentName]){
//             console.log("Please login first!");
//             return;
//         }
//         this.carts[studentName].push({item, price});
//         console.log(`${item} added to ${studentName}'s cart`);
//     }

//     // Get total price
//     getTotal(studentName){
//         if(!this.carts[studentName]){
//             console.log("User not found!");
//             return 0;
//         }
//         let total = this.carts[studentName].reduce((sum, obj) => sum + obj.price, 0);
//         console.log(`${studentName}'s total: ${total}`);
//         return total;
//     }
// }

// let shop = new Shopping();

// // Register users
// shop.register("sneha", "1234");
// shop.register("priya", "abcd");

// // Login with correct credentials
// shop.login("sneha", "1234"); //success
// shop.login("priya", "wrong"); //Incorrect password

// // Add items (after login)
// shop.addItem("sneha", "apple", 50);
// shop.addItem("sneha", "mango", 30);

// // Get total
// shop.getTotal("sneha"); //sneha's total: 80

// // How to works:
// // users → stores studentName : password
// // carts → stores each user’s shopping cart
// // register → creates a new account with password
// // login → checks if both name + password match
// // addItem and getTotal → only work if the user exists

// Step 1: Setup shopping system with password + input

// const readline = require("readline");

// class shopping{
//     constructor(){
//         this.carts = {}; //store user carts
//         this.users = {}; //store username + password
//     }

//     // Register a new user
//     register(studentName, password){
//         if(this.users[studentName]){
//             conaole.log("User already exists!");
//             return;
//         }
//         this.users[studentName] = password;
//         this.carts[studentName] = [];
//         console.log(`${studentName} registered successfully`);
//     }

//     // Login with username + password
//     login(studentName, password){
//         if(!this.users[studentName]){
//             console.log("User not found!");
//             return false;
//         }
//         if(this.users[studentName] !== password){
//             console.log("Incorrect password!");
//             return false;
//         }
//         console.log(`${studentName} logged in successfully`);
//         return true;
//     }

//     // Add item to cart
//     addItem(studentName, item, price){
//         if(!this.carts[studentName]){
//             console.log("Please login first");
//             return;
//         }
//         this.carts[studentName].push({item, price});
//         console.log(`${item} added to ${studentName}'s cart`);
//     }

//     // Get total price
//     getTotal(studentName){
//         if(!this.carts[studentName]){
//             console.log("User not found!");
//             return 0;
//         }
//         let total = this.carts[studentName].reduce((sum, obj) => sum + obj.price, 0);
//         console.log(`${studentName}'s total: ${total}`);
//         return total;
//     }
// }

// // Step 2: Create an Intractive CLI with readline

// const Shop = new Shopping();

// // Pre-register user (you can also make this dynamic later)
// Shop.register("Sneha", "1234");
// Shop.register("priya","abcd");

// const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout
// });

// // Ask kogin details
// rl.question("Enter username:", (username) => {
//     rl.question("Enter password:", (password) => {
//         if(Shop.login(username, password)){
//             // After login, ask for item
//             rl.question("Enter item name:", (item) => {
//                 rl.question("Enter item price:", (price) => {
//                     Shop.addItem(username, item, parseInt(price));
//                     Shop.getTotal(username);
//                     rl.close();
//                 });
//             });
//         }else{
//             rl.close();
//         }
//     });
// });





// // Full Example (menu-driven shopping system)

// const readline = require("readline");

// // CLI interface
// const rl = readline.createInterface({
//     input: process.stdin,
//     output: process.stdout
// });

// // shoping system class
// class shopping{
//     constructor(){
//         this.users = {}; //{name: {password: "123", cart:[]}}
//     }
//     register(name, password){
//         if(this.users[name]){
//             console.log(`User "${name}" already exists!`);
//             return;
//         }
//         this.users[name] = {password, cart: []};
//         console.log(`Registerd successfully as "${name}"`);
//     }
//     login(name, password){
//         if(!this.users[name]){
//             console.log(`No account found with name "${name}"`);
//             return false;
//         }
//         if(this.users[name].password !== password){
//             console.log(`Incorrect password for "${name}`);
//             return false;
//         }
//         console.log(`Welcome back,
//              ${name}!`);
//         return true;
//     }
//     addToCart(name, item){
//         this.users[name].cart.push(item);
//         conasole.log(`${item}added to ${name}'s cart`);
//     }
//     viewCart(name){
//         console.log(`${name}'s cart:`, this.users[name].cart.length > 0 ? this.users[name].cart: "Empty");
//     }
// }
// const shop = new shopping();

// function mainMenu(){
//     console.log(`
//         =================
//          SHOPPING SYSTEM
//         =================
//         1. Register
//         2. Login
//         3. Exit
//         `);
//         rl.question("choose an option:", (choice) => {
//             if(choice === "1"){
//                 rl.question("Enter username:", (name) => {
//                     rl.question("Enter password:", (password) => {
//                         shop.register(name, password);
//                         mainMenu();
//                     });
//                 });
//             }else if(choice === "2") {
//                 rl.question("Enter username:", (name) => {
//                     rl.question("Enter password:", (password) => {
//                         if(shop.login(name, password)){
//                             userMenu(name);
//                         }else{
//                             mainMenu();
//                         }
//                     });
//                 });
//             }else if(choice === "3"){
//                 console.log("Exiting... Goodbye!");
//                 rl.close();
//             }else{
//                 console.log("Invalid option, try again.");
//                 mainMenu();
//             }
//         });
// }

// function userMenu(username){
//     console.log(`
//         ================
//          USER DASHBOARD (${username})
//          ===============
//          1. Add item to cart
//          2. view cart
//          3. Logout
//          `);
//          rl.question("choose an option:", (choice) => {
//             if(choice === "1"){
//                 rl.question("Enter item to add:", (item) => {
//                     shop.addToCart(username, item);
//                     userMenu(username);
//                 });
//             }else if(choice === "2"){
//                 shop.viewCart(username);
//                 userMenu(username);
//             }else if( choice === "3"){
//                 console.log(`Logged out${username}`);
//                 mainMenu();
//             }else{
//                 console.log("Invalid option, try again.");
//                 userMenu(username);
//             }
//          });
// }

// // start the program
// mainMenu();

// // 🔹 Features

// // ✅ Multiple users can register with different carts.
// // ✅ Secure login with password check.
// // ✅ After login, users get their own dashboard (add to cart, view cart, logout).
// // ✅ Menu keeps looping until exit.


// Full Shopping System (Safe Code - No Duplicate Names)

const readline = require("readline");

// CLI setup
const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

// Shopping Application
class shoppingApp {
    constructor(){
        this.users = {}; // {username: {password: "123", cart:[]}}
        this.currentUser = null;
    }

    registerUser(username, password) {
        if (!this.users[username]) {
            this.users[username] = {password, cart: []}; // properly initialize}
                console.log(`${username} registered successfully`);
            }else {
                console.log(`${username} is already registered!`);
            }
        }

    loginUser(username, password) {
        if (this.users[username] && this.users[username]) {
            console.log(`No account found with name "${username}".`);
            return false;
        }
        if (this.users[username].password !== password) {
            console.log(`Incorrect password.`);
            return false;
        }
        console.log(`Welcome back, ${username}!`);
        return true;
    }
    addItem(username, item, price) {
        this.users[username].cart.push({ item, price });
        console.log(`Added "${item}" (${price}) to ${username}'s cart.`);
    }

    viewCart(username) {
        const cart = this.users[username].cart;
        if (cart.length === 0) {
            console.log(`${username}'s cart is empty.`);
        } else {
            console.log(` ${username}'s cart:`);
            cart.forEach((entry, index) => {
                console.log(`${index + 1}. ${entry.item} - ${entry.price}`);
            });
        }
    }

    removeItem(username, index) {
        const cart = this.users[username].cart;
        if (index < 1 || index > cart.length) {
            console.log("Invalid item number!");
            return;
        }
        const removed = cart.splice(index - 1, 1);
        console.log(`Removed "${removed[0].item}"from ${username}'s cart.`);
    }

    checkout(username) {
        const cart = this.users[username].cart;
        if (cart.length === 0) {
            console.log("Your cart is empty. Nothing is checkOut.");
            return;
        }
        let total = cart.reduce((Sum, entry) => sum + entry.price, 0);
        console.log("Checkout Bill:");
        cart.forEach((entry) => {
            console.log(`-${entry.item} :${entry.price}`);
        });
        console.log(`Total = ${total}`);
        this.users[username].cart = []; //clear cart
        console.log("Thanks you for shopping!");
    }
}

const app = new shoppingApp();

function mainMenu() {
    console.log(`
        ================
        SHOPPING SYSTEM
        ================
        1. Register
        2. Login
        3. Exit
        `);
    rl.question(" Choose an option:", (choice) => {
        switch (choice) {
            case "1":
                rl.question("Enter username:", (name) => {
                    rl.question("Enter password:", (pass) => {
                        app.registerUser(name, pass);
                        mainMenu();
                    });
                });
                break;
            case "2":
                rl.question("Enter username:", (name) => {
                    rl.question("Enter password:", (pass) => {
                        if (app.loginUser(name, pass)) {
                            userMenu(name);
                        } else {
                            mainMenu();
                        }
                    });
                });
                break;
            case "3":
                console.log("Exiting... Goodbye!");
                rl.close();
                break;
            default:
                console.log("Invalid option, try again.");
                mainMenu();
        }
    });
}

function userMenu(username) {
    console.log(`
        ===============
        USER DASHBOARD (${username})
        ===============
        1. Add item to cart
        2. View cart
        3. Remove item form cart
        4. Checkout
        5. Logout
        `);
    rl.question("choose an option:", (choice) => {
        switch (choice) {
            case "1":
                rl.question("Enter item name:", (item) => {
                    rl.question("Enter item price:", (price) => {
                        app.addItem(suername, item, parseInt(price));
                    });
                });
                break;
            case "2":
                app.viewCart(username);
                userMenu(username);
                break;
            case "3":
                app.viewCart(username);
                rl.question("Enter item number to remove:", (num) => {
                    app.removeItem(username, paraInt(num));
                    userMenu(username);
                });
                break;
            case "4":
                app.checkout(username);
                userMenu(username);
                break;
            case "5":
                console.log(` Logged out ${username}`);
                mainMenu();
                break;
            default:
                console.log("Invalid option, try again.");
                userMenu(username);
        }
    });
}
//start app
mainMenu();