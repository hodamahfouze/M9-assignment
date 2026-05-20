const xhr= new XMLHttpRequest();
xhr.responseType = 'json'
xhr.open('GET', './js/data/employees.json' , true);
async function loadEmployees() {
    try {
        const response = await fetch('./js/data/employees.json');
        const employees = await response.json();
        return employees => {
            buildGrid(employees);
            for (let employee of employees) {
                document.body.innerHTML += `${employee.ID}<br>${employee.Name}<br>
                ${employee.Extension}<br>${employee.Email}<br>${employee.Department}<br><br>`
            }
        };
    } catch (error) {
        console.error('Error loading employees:', error);
    }
}


xhr.send();
