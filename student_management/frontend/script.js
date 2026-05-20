const API_URL = "http://localhost:8080/students";

let editingStudentId = null;

async function addStudent(){

    const student = {

        name: document.getElementById("name").value,

        email: document.getElementById("email").value,

        phone: document.getElementById("phone").value
    };

    let response;

    if(editingStudentId){

        response = await fetch(

            `${API_URL}/${editingStudentId}`,

            {
                method: "PUT",

                headers: {
                    "Content-Type":"application/json"
                },

                body: JSON.stringify(student)
            }
        );

    } else {

        response = await fetch(API_URL, {

            method: "POST",

            headers: {
                "Content-Type":"application/json"
            },

            body: JSON.stringify(student)
        });
    }

    if(response.ok){

        alert(
            editingStudentId
                ? "Student Updated"
                : "Student Added"
        );

        editingStudentId = null;

        clearForm();

        loadStudents();

    } else {

        const error = await response.json();

        alert(JSON.stringify(error));
    }
}

async function loadStudents(){

    const response = await fetch(API_URL);

    const students = await response.json();

    const table =
        document.getElementById("studentTable");

    table.innerHTML = "";

    students.forEach(student => {

        table.innerHTML += `

<tr>

    <td>${student.id}</td>
    <td>${student.name}</td>
    <td>${student.email}</td>
    <td>${student.phone}</td>

    <td>

        <button onclick="editStudent(
            ${student.id},
            '${student.name}',
            '${student.email}',
            '${student.phone}'
        )">

            Edit

        </button>

        <button onclick="deleteStudent(${student.id})">

            Delete

        </button>

    </td>

</tr>
`;
    });
}

async function deleteStudent(id){

    const response = await fetch(

        `${API_URL}/${id}`,

        {
            method:"DELETE"
        }
    );

    if(response.ok){

        alert("Student deleted");

        loadStudents();
    }
}

function editStudent(
    id,
    name,
    email,
    phone
){

    editingStudentId = id;

    document.getElementById("name").value = name;

    document.getElementById("email").value = email;

    document.getElementById("phone").value = phone;
}

function clearForm(){

    document.getElementById("name").value = "";

    document.getElementById("email").value = "";

    document.getElementById("phone").value = "";
}

loadStudents();