 
//  const API_URL = "/api/students";

//         function getInitials(name) {
//             return name
//                 .split(' ')
//                 .map(word => word[0])
//                 .join('')
//                 .toUpperCase()
//                 .slice(0, 2);
//         }

//         async function fetchStudents() {
//             try {
//                 const res = await fetch(API_URL);
//                 const students = await res.json();
//                 const list = document.getElementById("studentList");
                
//                 if (students.length === 0) {
//                     list.innerHTML = `
//                         <li class="empty-state">
//                             <div class="empty-icon">👨‍🎓</div>
//                             <div class="empty-text">No students yet. Add your first student above!</div>
//                         </li>
//                     `;
//                     return;
//                 }
                
//                 list.innerHTML = "";
//                 students.forEach(s => {
//                     const li = document.createElement("li");
//                     li.className = "student-card";
                    
//                     const avatar = document.createElement("div");
//                     avatar.className = "student-avatar";
//                     avatar.textContent = getInitials(s.name);
                    
//                     const name = document.createElement("div");
//                     name.className = "student-name";
//                     name.textContent = s.name;
                    
//                     const info = document.createElement("div");
//                     info.className = "student-info";
//                     info.innerHTML = `
//                         <div class="info-row">
//                             <span class="info-label">Age:</span>
//                             <span class="info-value">${s.age} years</span>
//                         </div>
//                         <div class="info-row">
//                             <span class="info-label">Email:</span>
//                             <span class="info-value">${s.email}</span>
//                         </div>
//                     `;
                    
//                     const delBtn = document.createElement("button");
//                     delBtn.className = "delete-btn";
//                     delBtn.textContent = "Delete Student";
//                     // delBtn.onclick = async () => {
//                     //     if (confirm(`Are you sure you want to delete ${s.name}?`)) {
//                     //         await fetch(`${API_URL}/${s.id}`, { method: "DELETE" });
//                     //         fetchStudents();
//                     //     }
//                     // };
//                     delBtn.onclick = async () => {
//     const result = await Swal.fire({
//         title: `Delete ${s.name}?`,
//         text: "This action cannot be undone!",
//         icon: "warning",
//         showCancelButton: true,
//         confirmButtonColor: "#d33",
//         cancelButtonColor: "#3085d6",
//         confirmButtonText: "Yes, delete it!",
//         cancelButtonText: "Cancel"
//     });

//     if (result.isConfirmed) {
//         try {
//             await fetch(`${API_URL}/${s.id}`, { method: "DELETE" });
//             Swal.fire({
//                 title: "Deleted!",
//                 text: `${s.name} has been deleted.`,
//                 icon: "success",
//                 timer: 1500,
//                 showConfirmButton: false
//             });
//             fetchStudents();
//         } catch (err) {
//             Swal.fire("Error", "Failed to delete student. Please try again.", "error");
//         }
//     }
// };

                    
//                     li.appendChild(avatar);
//                     li.appendChild(name);
//                     li.appendChild(info);
//                     li.appendChild(delBtn);
//                     list.appendChild(li);
//                 });
//             } catch (error) {
//                 const list = document.getElementById("studentList");
//                 list.innerHTML = `
//                     <li class="empty-state">
//                         <div class="empty-icon"></div>
//                         <div class="empty-text">Error loading students. Please try again.</div>
//                     </li>
//                 `;
//             }
//         }

//         document.getElementById("addStudentForm").addEventListener("submit", async (e) => {
//             e.preventDefault();
//             const name = document.getElementById("name").value;
//             const age = parseInt(document.getElementById("age").value);
//             const email = document.getElementById("email").value;

//             try {
//                 await fetch(API_URL, {
//                     method: "POST",
//                     headers: { "Content-Type": "application/json" },
//                     body: JSON.stringify({ name, age, email })
//                 });

//                 e.target.reset();
//                 fetchStudents();
//             } catch (error) {
//                 alert("Error adding student. Please try again.");
//             }
//         });

//         fetchStudents();

const API_URL = "/api/students";

function getInitials(name) {
    return name
        .split(" ")
        .map(word => word[0])
        .join("")
        .toUpperCase()
        .slice(0, 2);
}

async function fetchStudents() {
    try {
        const res = await fetch(API_URL);
        const students = await res.json();
        const list = document.getElementById("studentList");

        if (students.length === 0) {
            list.innerHTML = `
                <li class="empty-state">
                    <div class="empty-icon">👨‍🎓</div>
                    <div class="empty-text">No students yet. Add your first student above!</div>
                </li>
            `;
            return;
        }

        list.innerHTML = "";
        students.forEach(s => {
            const li = document.createElement("li");
            li.className = "student-card";

            const avatar = document.createElement("div");
            avatar.className = "student-avatar";
            avatar.textContent = getInitials(s.name);

            const name = document.createElement("div");
            name.className = "student-name";
            name.textContent = s.name;

            const info = document.createElement("div");
            info.className = "student-info";
            info.innerHTML = `
                <div class="info-row">
                    <span class="info-label">Age:</span>
                    <span class="info-value">${s.age} years</span>
                </div>
                <div class="info-row">
                    <span class="info-label">Email:</span>
                    <span class="info-value">${s.email}</span>
                </div>
            `;

            const editBtn = document.createElement("button");
            editBtn.className = "edit-btn";
            editBtn.textContent = "Edit";
            editBtn.onclick = () => editStudent(s);

            const delBtn = document.createElement("button");
            delBtn.className = "delete-btn";
            delBtn.textContent = "Delete";
            delBtn.onclick = async () => {
                const result = await Swal.fire({
                    title: `Delete ${s.name}?`,
                    text: "This action cannot be undone!",
                    icon: "warning",
                    showCancelButton: true,
                    confirmButtonColor: "#d33",
                    cancelButtonColor: "#3085d6",
                    confirmButtonText: "Yes, delete it!",
                    cancelButtonText: "Cancel"
                });

                if (result.isConfirmed) {
                    try {
                        await fetch(`${API_URL}/${s.id}`, { method: "DELETE" });
                        Swal.fire({
                            title: "Deleted!",
                            text: `${s.name} has been deleted.`,
                            icon: "success",
                            timer: 1500,
                            showConfirmButton: false
                        });
                        fetchStudents();
                    } catch (err) {
                        Swal.fire("Error", "Failed to delete student. Please try again.", "error");
                    }
                }
            };

            const buttonRow = document.createElement("div");
            buttonRow.className = "button-row";
            buttonRow.appendChild(editBtn);
            buttonRow.appendChild(delBtn);

            li.appendChild(avatar);
            li.appendChild(name);
            li.appendChild(info);
            li.appendChild(buttonRow);
            list.appendChild(li);
        });
    } catch (error) {
        const list = document.getElementById("studentList");
        list.innerHTML = `
            <li class="empty-state">
                <div class="empty-icon"></div>
                <div class="empty-text">Error loading students. Please try again.</div>
            </li>
        `;
    }
}

async function editStudent(student) {
    const { value: formValues } = await Swal.fire({
        title: `Edit ${student.name}`,
        html: `
            <input id="swal-name" class="swal2-input" placeholder="Name" value="${student.name}">
            <input id="swal-age" class="swal2-input" type="number" placeholder="Age" value="${student.age}">
            <input id="swal-email" class="swal2-input" type="email" placeholder="Email" value="${student.email}">
        `,
        focusConfirm: false,
        preConfirm: () => {
            return {
                name: document.getElementById("swal-name").value,
                age: parseInt(document.getElementById("swal-age").value),
                email: document.getElementById("swal-email").value
            };
        }
    });

    if (formValues) {
        try {
            await fetch(`${API_URL}/${student.id}`, {
                method: "PUT",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify(formValues)
            });

            Swal.fire({
                title: "Updated!",
                text: `${student.name}'s details have been updated.`,
                icon: "success",
                timer: 1500,
                showConfirmButton: false
            });

            fetchStudents();
        } catch (error) {
            Swal.fire("Error", "Failed to update student. Please try again.", "error");
        }
    }
}

document.getElementById("addStudentForm").addEventListener("submit", async (e) => {
    e.preventDefault();
    const name = document.getElementById("name").value;
    const age = parseInt(document.getElementById("age").value);
    const email = document.getElementById("email").value;

    try {
        await fetch(API_URL, {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ name, age, email })
        });

        e.target.reset();
        fetchStudents();
    } catch (error) {
        Swal.fire("Error", "Failed to add student. Please try again.", "error");
    }
});

fetchStudents();
