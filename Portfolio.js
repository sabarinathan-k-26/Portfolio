document.addEventListener('DOMContentLoaded', () => {
    const roles = [
        "Full Stack Developer",
        "React Developer",
        "Node JS Developer",
        "Front End Developer",
        "Backend Developer",
        "PHP Developer"
    ];

    let roleIndex = 0;
    let charIndex = 0;
    let isDeleting = false;
    const roleElement = document.getElementById('role-text');

    function type() {
        const currentRole = roles[roleIndex];

        if (isDeleting) {
            charIndex--;
        } else {
            charIndex++;
        }

        const currentText = currentRole.substring(0, charIndex);

        // Format text with gradient span on the last word (e.g. 'Developer')
        const words = currentText.split(' ');
        if (words.length > 1 && currentText.endsWith(words[words.length - 1])) {
            const lastWord = words.pop();
            const prefix = words.join(' ');
            roleElement.innerHTML = `${prefix} <span>${lastWord}</span>`;
        } else {
            roleElement.innerHTML = currentText;
        }

        let typeSpeed = isDeleting ? 40 : 100; // 100ms to type, 40ms to erase

        if (!isDeleting && charIndex === currentRole.length) {
            // Pause on the fully typed word for 6.8 seconds
            typeSpeed = 6800;
            isDeleting = true;
        } else if (isDeleting && charIndex === 0) {
            isDeleting = false;
            roleIndex = (roleIndex + 1) % roles.length;
            // Pause briefly before typing the next word (400ms)
            typeSpeed = 400;
        }

        setTimeout(type, typeSpeed);
    }

    // Start the typewriter loop
    type();
});
