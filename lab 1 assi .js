<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Personal Portfolio</title>
</head>
<body>
    <h1>personal portfolio website</h1>

<header>
    <nav>
        <ul>
            <li><a href="#about">About</a></li>
            <li><a href="#projects">Projects</a></li>
            <li><a href="#contact">Contact</a></li>
        </ul>
        <a href="#maincontent" class="skip-link">Skip to main content</a>
    </nav>
    <h1>Welcome to My Portfolio</h1>
    <p> This website showcases my journey, skills, and projects across design, development  Here  you can explore my work, learn about my professional background .</p>
</header>

<main id="maincontent">

<section id="about">
    <h2>About Me</h2>
    <img src="https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcSrmomXcswwHAWhq7Aevcv8bXouayxR_jHYfQ&s" alt="Profile picture]" width="500" height="500">
    <p>Hello! I am a web developer with a passion for creating clean and user-friendly websites.</p>
</section>

<section id="projects">
    <h2>Projects</h2>
    <ul>
        <li><article><h3>Simple Personal Blog</h3><p>Develop a minimal blog site where posts can be added, edited, and deleted. This project lets you showcase basic web development, responsive design, and content management skills</p></article></li>
        <li><article><h3>To-Do List App</h3><p>Create a to-do list app where users can add, complete, and delete tasks. It demonstrates your understanding of user interaction, state management, and basic CRUD functionality.</p></article></li>
        <li><article><h3>Portfolio Gallery</h3><p>Build a simple image gallery to display your artwork or photos with hover effects and filter options. This project highlights your UI/UX sense and front-end skills</p></article></li>
    </ul>
</section>

<section id="skills">
    <h2>Technical Skills</h2>
    <table  border="1">
        
        <thead>
            <tr>
                <th>Skill</th>
                <th>Level</th>
            </tr>
        </thead>
        <tbody>
            <tr>
                <td>HTML</td>
                <td>Advanced</td>
            </tr>
            <tr>
                <td>CSS</td>
                <td>Intermediate</td>
            </tr>
            <tr>
                <td>JavaScript</td>
                <td>Intermediate</td>
            </tr>
        </tbody>
    </table>
</section>

<section id="contact">
    <h2>Contact Me</h2>
    <form action="#" method="post">
        <label for="name">Name:</label>
        <input type="text" id="name" name="name" placeholder="Your name" required />

        <label for="email">Email:</label>
        <input type="email" id="email" name="email" placeholder="Your email" required />

        <label for="message">Message:</label>
        <textarea id="message" name="message" placeholder="Write your message here" required></textarea>

        <button type="submit">Send</button>
    </form>
</section>

</main>

<footer>
    <p> [Riddhima] <br> contact no. 2345678898</p>
</footer>

</body>
</html>