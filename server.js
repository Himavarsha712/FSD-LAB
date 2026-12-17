const express = require('express');
const app = express();

app.use(express.json());

const employee = [
    { id: 101, name: "Ram", Salary: 100000 },
    { id: 102, name: "Sita", Salary: 100000 }
];

// GET - Retrieve
app.get('/employee', (req, res) => {
    res.send({
        name: "Himavarsha",
        rollno: "24WH1A0569",
        employee
    });
});

// POST - Insert
app.post('/employee', (req, res) => {
    employee.push(req.body);
    res.send("Himavarsha_24WH1A0569 - Employee Inserted Successfully");
});

// PUT - Update
app.put('/employee/:id', (req, res) => {
    let emp = employee.find(s => s.id == req.params.id);

    if (emp) {
        emp.name = req.body.name;
        emp.Salary = req.body.Salary;
        res.send("Himavarsha_24WH1A0569 - Employee Updated Successfully");
    }
    else {
        res.send("Employee data not found");
    }
});

// DELETE - Delete
app.delete('/employee/:id', (req, res) => {
    let index = employee.findIndex(s => s.id == req.params.id);

    if (index !== -1) {
        employee.splice(index, 1);
        res.send("Himavarsha_24WH1A0569 - Employee Deleted Successfully");
    }
    else {
        res.send("Employee data not found");
    }
});

// PATCH - Partial Update
app.patch('/employee/:id', (req, res) => {
    let emp = employee.find(s => s.id == req.params.id);

    if (emp) {
        if (req.body.name !== undefined) {
            emp.name = req.body.name;
        }

        if (req.body.Salary !== undefined) {
            emp.Salary = req.body.Salary;
        }

        res.send("Himavarsha_24WH1A0569 - Employee Updated Successfully");
    }
    else {
        res.send("Employee data not found");
    }
});

app.listen(3000, () => {
    console.log('Server is running at http://localhost:3000');
});
