# Student Directory App

This project is a part of the **Powerful Front-End Developer subject.** It is a web application that allows users to add student information, calculate average grades, save data to localStorage, and display external user data using the async/await fetch API technique. The main objective of this project is to demonstrate practical use and understanding of modern **ES6+ JavaScript features.**

---

## Logic Overview

### 1. Student Form Logic 
- When the form is submitted, the script will capture the student name and grade. 
- Using Set method to prevent duplicate names. If a name already exists, a warning message is displayed instead of adding it again. 
- Each new student is added to the page dynamically as a <div> element. 
- The average grade is recalculated after every new addition. 
- Input fields are cleared automatically after each submission.

---

### 2. Save to Local Storage 
- When users click the save button 
- All student elements are collected and converted to an array with Array.from(). 
- Each student’s text is split and mapped into an object 
- The array is stored in local storage as a JSON string using JSON.stringify(). 
- A short confirmation message appears for two seconds after saving.

---

### 3. Fetch Users with Accordion 
- Uses **fetch()** and **async/await** to retrieve user data from an external API (https://jsonplaceholder.typicode.com/users). 
- Each user is stored in a **Map (userMap)** for efficient key-based lookup by ID. 
- User info is displayed dynamically using **template literals**. 
- When user clicked Each user’s name, it toggles the visibility of their detailed info. 
- If fetching fails, an error message will displayed.

---

### 4. Average Grade Calculation 
- The app selects all student elements and extracts grades using array destructuring ## ES6+ Features Used 
- **const** for block-scoped variable declarations. 
- **Arrow functions** for concise function expressions. 
- **Template literals** for dynamic strings (e.g., displaying student info). 
- **Set** to prevent duplicate student names. 
- **Map** to store user data efficiently by id. 
- **Async/Await** for asynchronous fetch operations. 
- **Destructuring** for extracting data from objects. 
- **forEach** to iterate over arrays. 
- **JSON.stringify / JSON.parse** to handle localStorage data.

## Screenshots 
<img src="./Screenshots.png">