employees =[
    {empid: 1001, name: "supriya", age: 22},
    {empid: 1002, name: "bharti", age: 23},
    {empid: 1003, name: "riya", age: 24},
    {empid: 1004, name: "priya", age: 20},
    {empid: 1005, name: "sup", age: 21},

];
document.writeln("<table border=1>");
document.writeln("<tr><th>EmployeeID</th><th>Name</th><th>Age</th></tr>");
for(e of employees){
    document.writeln(e,empid + "\t" + e.name + "\t" + e.age);
    document.writeln(
        "<tr><td>"+
        e.empid +
        "</td><td>" +
        e.age +
        "<\td></tr>",
    );
}
