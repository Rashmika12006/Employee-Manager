const fs = require('fs');
const readline = require('readline');

const DATA_FILE = 'employees.json';
let employees = [];
if (fs.existsSync(DATA_FILE)) {
    const data = fs.readFileSync(DATA_FILE, 'utf-8');
    employees = JSON.parse(data);
}

const rl = readline.createInterface({
    input: process.stdin,
    output: process.stdout
});

function saveData() {
    fs.writeFileSync(DATA_FILE, JSON.stringify(employees, null, 2));
}

function isValidName(name) {
    return /^[a-zA-Z ]{2,30}$/.test(name);
}

function isValidId(id) {
    return Number.isInteger(+id) && +id > 0;
}

function addEmployee() {
    rl.question('Enter Employee ID: ', (id) => {
        if (!isValidId(id) || employees.some(emp => emp.id === +id)) {
            console.log('Invalid or duplicate ID!');
            return mainMenu();
        }
        rl.question('Enter Employee Name: ', (name) => {
            if (!isValidName(name)) {
                console.log('Invalid name!');
                return mainMenu();
            }
            rl.question('Enter Employee Department: ', (dept) => {
                employees.push({ id: +id, name, dept });
                saveData();
                console.log('Employee added successfully!');
                mainMenu();
            });
        });
    });
}

function viewEmployees() {
    if (employees.length === 0) {
        console.log('No employees found.');
    } else {
        console.table(employees);
    }
    mainMenu();
}

function updateEmployee() {
    rl.question('Enter Employee ID to update: ', (id) => {
        const emp = employees.find(e => e.id === +id);
        if (!emp) {
            console.log('Employee not found!');
            return mainMenu();
        }
        rl.question(`Enter new name (${emp.name}): `, (name) => {
            if (name && !isValidName(name)) {
                console.log('Invalid name!');
                return mainMenu();
            }
            rl.question(`Enter new department (${emp.dept}): `, (dept) => {
                if (name) emp.name = name;
                if (dept) emp.dept = dept;
                saveData();
                console.log('Employee updated successfully!');
                mainMenu();
            });
        });
    });
}

function deleteEmployee() {
    rl.question('Enter Employee ID to delete: ', (id) => {
        const index = employees.findIndex(e => e.id === +id);
        if (index === -1) {
            console.log('Employee not found!');
            return mainMenu();
        }
        employees.splice(index, 1);
        saveData();
        console.log('Employee deleted successfully!');
        mainMenu();
    });
}

function mainMenu() {
    console.log('\n--- Employee Management System ---');
    console.log('1. Add Employee');
    console.log('2. View Employees');
    console.log('3. Update Employee');
    console.log('4. Delete Employee');
    console.log('5. Exit');

    rl.question('Enter your choice: ', (choice) => {
        switch (choice) {
            case '1': addEmployee(); break;
            case '2': viewEmployees(); break;
            case '3': updateEmployee(); break;
            case '4': deleteEmployee(); break;
            case '5': rl.close(); break;
            default:
                console.log('Invalid choice!');
                mainMenu();
        }
    });
}

mainMenu();
