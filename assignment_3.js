let employees = [
    { eId: 101, name: 'sanjay', sal: 5000, gender: 'male' },
    { eId: 104, name: 'geeta', sal: 8000, gender: 'female' },
    { eId: 103, name: 'sameer', sal: 7000, gender: 'male' },
    { eId: 102, name: 'sita', sal: 9000, gender: 'female' },
	{ eId: 105, name: 'deepak', sal: 8000, gender: 'male' }
  ];

//1. declare array of employees & sort them in ascending order (empId)
let sortedId = employees.toSorted((a,b) => a.eId - b.eId);
console.log(sortedId)

//2. declare array of employees & sort them in ascending order by name.
let sortedName = employees.toSorted((a,b) => a.name > b.name ? 1 :-1 );
console.log(sortedName);

//3. declare array of employees & filter the employees whose sal>6000;
let highSal = employees.filter(e => e.sal > 6000);
console.log(highSal);

//4.  declare array of employees & increase sal of every employee by 500;
//filter(), map(), find()
let salUpdate = employees.map(e => {e.sal += 500;
return e;
});
console.log(salUpdate);

//5. declare array of employees & add "comp:ibm" to every employee
let addCompany = employees.map(e => {e.comp = "ibm";
    return e;
});
console.log(addCompany);

//6. convert array of letters to array of words- using reduce

//7. add Dept info for each employee..doubt?
let departments = [
  { eId: 101, dept: "sales" },
  { eId: 104, dept: "marketing" }
];
let addDept = employees.map(e => ({...e, dept: 
departments.find(d => d.eId === e.eId)?.dept 
}));
console.log(addDept);

//8. declare array of employees & groupBy employees-name
let employees2 = [
    { eId: 101, name: 'sadhwika', sal: 5000, gender: 'male' },
    { eId: 104, name: 'geeta', sal: 8000, gender: 'female' },
    { eId: 103, name: 'sadhwika', sal: 7000, gender: 'male' },
    { eId: 102, name: 'sita', sal: 9000, gender: 'female' },
	{ eId: 105, name: 'sadhwika', sal: 8000, gender: 'male' }
  ];
let groupBy = employees2.reduce((obj, e) => { obj[e.name] = obj[e.name] || [];
    obj[e.name].push(e); //add e
    return obj;
}, {});
console.log("8", groupBy);


//9. intersection of 2 number arrays
let array1 = [3,4,5,6,7,8];
let array2 = [9,5,6,7,8,10];

let intersection = array1.filter(number => array2.includes(number));
console.log(intersection);

//10. print the occurance of each elements 
let array = [10,20,30,45,50,30,45,20,45];

let count = array.reduce((obj, num) => {
    obj[num] = (obj[num] || 0) + 1;
    return obj;
}, {});
console.log(count);