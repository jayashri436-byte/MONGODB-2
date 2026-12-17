
// Select Database
const database = db.getSiblingDB("college");

// Create Collection
database.createCollection("student");

// Insert 5 Records
database.student.insertMany([
    {
        Student_Id: 1,
        Name: "Rahul",
        Address: "Pune",
        contact_no: "9876543210",
        subjects: ["Python", "Java"],
        percentage: 85
    },
    {
        Student_Id: 2,
        Name: "Priya",
        Address: "Mumbai",
        contact_no: "9876543211",
        subjects: ["PHP", "Python"],
        percentage: 75
    },
    {
        Student_Id: 3,
        Name: "Amit",
        Address: "Nashik",
        contact_no: "9876543212",
        subjects: ["C", "C++"],
        percentage: 65
    },
    {
        Student_Id: 4,
        Name: "Sneha",
        Address: "Pune",
        contact_no: "9876543213",
        subjects: ["Java", "Python"],
        percentage: 90
    },
    {
        Student_Id: 5,
        Name: "Neha",
        Address: "Satara",
        contact_no: "9876543214",
        subjects: ["PHP", "Java"],
        percentage: 60
    }
]);

// 1. Insert One More Document with Hobbies
database.student.insertOne({
    Student_Id: 6,
    Name: "Komal",
    Address: "Kolhapur",
    contact_no: "9876543215",
    subjects: ["Python", "PHP"],
    percentage: 80,
    hobbies: ["Reading", "Dancing"]
});

// 2. Display All Students
database.student.find().forEach(printjson);

// 3. Display Students Having More Than 70 Percentage
database.student.find({
    percentage: { $gt: 70 }
}).forEach(printjson);

// 4. Update Percentage of Student_Id 5
database.student.updateOne(
    { Student_Id: 5 },
    { $set: { percentage: 80 } }
);

// 5. Delete One Student
database.student.deleteOne({
    Student_Id: 3
});

// 6. Save Method (Modern MongoDB Alternative)
database.student.insertOne({
    Student_Id: 7,
    Name: "Pooja",
    Address: "Pune",
    contact_no: "9876543216",
    subjects: ["Python", "Java"],
    percentage: 88
});

// Display Final Records
database.student.find().forEach(printjson);
