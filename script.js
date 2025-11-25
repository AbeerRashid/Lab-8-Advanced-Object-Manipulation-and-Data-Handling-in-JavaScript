//Part 1: Understanding and Creating Objects
let student = {
    Name: "Abeer Rashid",
    Age: 31,
    Enrolled: true,
    Courses: ["HTML", "CSS", "JS"],
displayInfo: function() {
    return `${this.Name} is ${this.Age} years old and is currently enrolled: ${this.Enrolled}.`;
}
};

console.log(student.Name); // Output: Abeer Rashid
console.log(student.Age); // Output: 31
console.log(student.Enrolled); // Output: true
console.log(student.Courses); // Output: ["HTML", "CSS", "JS"]

console.log(`Method Result: ${student.displayInfo()}`);

// Part 2: Working with JSON
let studentJSON = JSON.stringify(student);
console.log("JSON String:", studentJSON);
let studentObjectFromJSON = JSON.parse(studentJSON); 
console.log("Parsed Object Name:", studentObjectFromJSON.Name);

// Part 3: Using Destructuring Assignment
let { Name, Courses } = student;
console.log('Destructured Name:', Name); // Output: Abeer Rashid
console.log('Destructured Courses:', Courses); // Output: ["HTML", "CSS", "JS"]

let scores  = [85, 92, 78, 90];
let [firstscore, secondscore, ,] = scores;
console.log('First Score:', firstscore); // Output: 85
console.log('Second Score:', secondscore); // Output: 92

// Part 4: Using the Spread Operator
let studentClone = {...student};
console.log("Cloned Student Name:", studentClone);

let studentupdated ={
    ...student, graduationYear: 2026
};
console.log('Updated Object with new property:', studentupdated);
console.log('Updated Student Graduation Year:', studentupdated.graduationYear);   

let newCourses = ["React", "Node.js"];
let updatedCourses = [...student.Courses, ...newCourses];
console.log('Updated Courses:', updatedCourses); // Output: ["HTML", "CSS", "JS", "React", "Node.js"]

// Part 5: Object Methods
student.addcourses = function(newCourse) {
    this.Courses.push(newCourse);
    console.log(`Course ${newCourse} added. Updated Courses: ${this.Courses}`);
};

student.getTotalCourses = function() {
    return this.Courses.length;
};

student.addcourses("Python"); // Output: Course Python added. Updated Courses: ["HTML", "CSS", "JS", "Python"]
console.log('Current Courses:', student.Courses);

let getTotalCourses = student.getTotalCourses();
console.log('Total Number of courses:', getTotalCourses); // Output: 4