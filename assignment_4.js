//1. Find the department with the highest average salary
const employees = [
  { name: "Alice", department: "HR", salary: 40000 },
  { name: "Bob", department: "IT", salary: 50000 },
  { name: "Charlie", department: "IT", salary: 60000 },
  { name: "David", department: "HR", salary: 45000 }
];
console.log("1st answer");

const salary_dept = employees.reduce((record, person) => {
    if(!record[person.department]) {
        record[person.department] = {money: 0, people:0};
    }
    record[person.department].money +=person.salary;
    record[person.department].people += 1;
    return record;
}, {});

let bestDept = "";
let bestAvg = 0;
for (let dept in salary_dept) {
    let average = salary_dept[dept].money / salary_dept[dept].people;
    if(average > bestAvg){
        bestAvg = average;
        bestDept = dept;
    }
}
console.log(`${bestDept} (average salary ${bestAvg})`);

//====================================================================================
//2. Get the top 2 products with highest total sales (price × quantity)
const products = [
  { name: "Laptop", price: 1000, quantity: 4 },
  { name: "Phone", price: 500, quantity: 10 },
  { name: "Tablet", price: 800, quantity: 6 }
];
// Output: ["Phone", "Tablet"]*/
console.log("2nd answer");

const highSale = products.map(p => ({...p, total: p.price * p.quantity}))
.sort((a,b) => b.total - a.total);
const topProducts = highSale.slice(0,2).map(p => p.name);
console.log(topProducts);

//====================================================================================
//3. Group books by genre , output = {fiction:[] , non-fiction:[]}
const books = [
  { title: "Book A", genre: "Fiction", year: 2015 },
  { title: "Book B", genre: "Non-Fiction", year: 2020 },
  { title: "Book C", genre: "Fiction", year: 2018 },
  { title: "Book D", genre: "Non-Fiction", year: 2010 }
];
console.log("3rd answer");

const groupedBooks = books.reduce((result, book) => {
    if(book.genre === "Fiction"){
        result.fiction.push(book);
    } else if (book.genre === "Non-Fiction") {
        result["non-fiction"].push(book);
    }
    return result;
}, {fiction: [], "non-fiction": []});
console.log(groupedBooks);

//====================================================================================
//4. Get list of customers who placed orders in the last 30 days
const orders = [
  { id: 1, customer: "Alice", date: "2025-07-20" },
  { id: 2, customer: "Bob", date: "2025-08-05" },
  { id: 3, customer: "Charlie", date: "2025-06-15" }
];
// Assume today = 2025-08-08   // Output: ["Alice", "Bob"]
console.log("4th answer");

const today = new Date("2025-08-08");
const past_days = new Date(today);
past_days.setDate(today.getDate()-30);

const recently_ordered = orders.filter(order => {
    let orderDate = new Date(order.date);
    return orderDate >= past_days && orderDate <= today;
});
const recent_customers = recently_ordered.map(order => order.customer);
console.log(recent_customers); 

//====================================================================================
//5. Create leaderboard from game scores (highest score wins)
//each player’s highest score shuld be maintained
const games = [
  { player: "Alice", score: 40 },
  { player: "Bob", score: 60 },
  { player: "Alice", score: 70 },
  { player: "Bob", score: 55 }
];
// Output: [{player:"Alice",score:70},{player:"Bob",score:60}]
console.log("5th answer");

const leaderboard = games.reduce((result, game) => {
    const existing = result.find(p => p.player === game.player);
    if(!existing) {
        result.push({player : game.player, score: game.score});
    } else if (game.score > existing.score) {
        existing.score = game.score;
    }
    return result;
}, []);
console.log(leaderboard);

//====================================================================================
//6. Merge orders with customer details (join by id)
const customers = [
  { id: 1, name: "Alice" },
  { id: 2, name: "Bob" }
];
const ordersList = [
  { orderId: 101, customerId: 1 },
  { orderId: 102, customerId: 2 }
];
console.log("6th answer");
const merged = ordersList.map(order=>{{
    const customer = customers.find(cust => cust.id === order.customerId);
    return {...order, ...customer};
}})
console.log(merged);
console.log();

//====================================================================================
//7.  Find overlapping bookings
const bookings = [
  { id: 1, start: "2025-08-01", end: "2025-08-05" },
  { id: 2, start: "2025-08-04", end: "2025-08-06" },
  { id: 3, start: "2025-08-10", end: "2025-08-12" }
];
// Output: [[1,2]]  // booking 1 and 2 overlap


//====================================================================================
//8.Group products by price range: Low (≤ 5000) , Medium (> 5000 and ≤ 20000) , High (> 20000)
// output = {low:[] , medium:[],high:[]}

const products2 = [
  { name: "Laptop", price: 1000, quantity: 4 },
  { name: "Phone", price: 500, quantity: 10 },
  { name: "Tablet", price: 800, quantity: 6 },
  { name: "Mouse", price: 200, quantity: 2 },
  { name: "Monitor", price: 80000, quantity: 5 },
  { name: "Speakers", price: 27350, quantity: 9 },
];
console.log("8th answer");
const seperate = products2.reduce((groups, product) => {
    if(product.price <= 500){
        groups.low.push(product);
    }else if (product.price <= 20000){
        groups.medium.push(product);
    }else {
        groups.high.push(product);
    }
    return groups;
}, { low: [], medium: [], high: []});
console.log(seperate);