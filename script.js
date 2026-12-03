// Get all section buttons
const sectionButtons = document.querySelectorAll('.section-btn');

// Add click event listener to each section button
sectionButtons.forEach(button => {
    button.addEventListener('click', () => {
        // Get the data-section attribute value
        const section = button.getAttribute('data-section');
        // Show the corresponding subsection container and hide others
        document.querySelectorAll('.subsection-container').forEach(container => {
            if (container.id === `${section}-subsections`) {
                container.style.display = 'block';
            } else {
                container.style.display = 'none';
            }
        });
    });
});
