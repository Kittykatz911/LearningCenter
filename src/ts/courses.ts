const gradeSelector = document.querySelector<HTMLSelectElement>("#grade-level");
const courseCards = document.querySelectorAll<HTMLElement>(".course-card");
const courseCount = document.querySelector<HTMLElement>("#course-count");

gradeSelector?.addEventListener("change", () => {
    const selectedGrade = gradeSelector.value;
    let visibleCourses = 0;

    courseCards.forEach((card) => {
        const isVisible = selectedGrade === "all" || card.dataset.grade === selectedGrade;
        card.hidden = !isVisible;
        if (isVisible) {
            visibleCourses += 1;
        }
    });

    if (courseCount) {
        const selectedLabel = gradeSelector.selectedOptions[0]?.textContent?.trim() ?? "selected grade";
        courseCount.textContent = selectedGrade === "all"
            ? `Showing courses for all grade levels`
            : `Showing ${visibleCourses} course${visibleCourses === 1 ? "" : "s"} for ${selectedLabel}`;
    }
});
