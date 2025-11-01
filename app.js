// form part
const main = document.getElementById("list");
const studentNames = new Set();

document.querySelector("form").addEventListener("submit", (e) => {
    e.preventDefault();
    const nameInput = document.getElementById("name")
    const gradeInput = document.getElementById("grade")
    const name = nameInput.value;
    const grade = gradeInput.value;
    
    // make it not duplicate
    const preventDup = document.getElementById("preventdup");

    if (studentNames.has(name)) {
    preventDup.textContent = `The name has already been added.`
    return;
    } else {
    studentNames.add(name);
    preventDup.textContent = "";
    }

    const div = document.createElement("div");
    div.classList.add("student");
    div.textContent = `Name: ${name}, Grade: ${grade}`;
    main.prepend(div);

    averageGrade(); // call avg grade

    nameInput.value = ""; //clear input everytime after add
    gradeInput.value = "";
})


// local storgae
document.getElementById("save").addEventListener("click", () => {
    const students = Array.from(main.querySelectorAll(".student")).map(div => {
        const [namePart, gradePart] = div.textContent.split(", Grade: ");
        return {
            name: namePart.replace("Name:", "").trim(),
            grade: parseFloat(gradePart)
        };
    });

    localStorage.setItem("students", JSON.stringify(students));

    document.getElementById("save-msg").textContent = "The information has been saved."
    setTimeout(() => document.getElementById("save-msg").textContent = "", 2000); // remove after save 2 sec
    
    console.log("Saved:", students);
})


// await fetch API + maps accordian

const userMap = new Map();

async function fetchUsers() {
    try {
        const response = await fetch("https://jsonplaceholder.typicode.com/users");
        if (!response.ok) throw new Error("Failed to fetch users");

        const users = await response.json();
        const studentInfo = document.getElementById("student-info"); 

        users.forEach(user => {
            userMap.set(user.id, user);

            const div = document.createElement("div");
            div.classList.add("user-item");
            // make name can click
            div.innerHTML = `
                <p class="user-name">${user.name}</p> 
                <div class="user-details">
                    <p><b>ID</b>: ${user.id}</p>
                    <p><b>Name</b>: ${user.name}</p>
                    <p><b>Username</b>: ${user.username}</p>
                    <p><b>Email</b>: ${user.email}</p>
                    <p><b>Address</b>: ${user.address.street} ${user.address.suite} ${user.address.city} ${user.address.zipcode} ${user.address.geo.lat} ${user.address.geo.lng}</p>
                    <p><b>Phone</b>: ${user.phone}</p>
                    <p><b>Website</b>: ${user.website}</p>
                    <p><b>Company</b>: ${user.company.name} ${user.company.catchPhrase} ${user.company.bs}</p>
                </div>
            `;
            studentInfo.appendChild(div);

            // Accordion 
            const userName = div.querySelector(".user-name");
            const details = div.querySelector(".user-details");
            
            userName.addEventListener("click", () => {
            details.classList.toggle("show");
            });
        });

    } catch (error) {
        console.error(error);
        studentInfo.textContent = "Loading Failed.";
    }
}
fetchUsers();



// average grade 
function averageGrade() {
    const studentDivs = Array.from(document.querySelectorAll(".student"));
    const avg = document.getElementById("avg");

    const grades = studentDivs.map(div => {
        const [, gradePart] = div.textContent.split(", Grade: ");
        return parseFloat(gradePart);
    });

    const avgNum = grades.reduce((sum, grade) => sum + grade, 0) / grades.length;
    avg.textContent = `Average Grade: ${avgNum.toFixed(2)}`;
}


