window.addEventListener("load", () => {
    const heroBlock = document.querySelector(".hero");

    if (heroBlock) {
        heroBlock.classList.add("active");
    }
});
document.addEventListener("DOMContentLoaded", () => {
    const invitationSection = document.querySelector(".text-invitation");
    const program = document.querySelector(".program");
    const lastPhoto = document.querySelector(".last-photo");

    if (invitationSection) {
        const observer = new IntersectionObserver(
            (entries, observerInstance) => {
                entries.forEach((entry) => {
                    // Якщо блок з'явився на екрані
                    if (entry.isIntersecting) {
                        entry.target.classList.add("active");
                        // Перестаємо стежити за цим блоком, щоб анімація не повторювалася при кожному скролі туди-сюди
                        observerInstance.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.4, // Анімація почнеться, коли блок покажеться на екрані на 20%
            },
        );

        observer.observe(invitationSection);
    }
    if (program) {
        const observer = new IntersectionObserver(
            (entries, observerInstance) => {
                entries.forEach((entry) => {
                    // Якщо блок з'явився на екрані
                    if (entry.isIntersecting) {
                        entry.target.classList.add("active");
                        // Перестаємо стежити за цим блоком, щоб анімація не повторювалася при кожному скролі туди-сюди
                        observerInstance.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.4, // Анімація почнеться, коли блок покажеться на екрані на 40%
            },
        );

        observer.observe(program);
    }
    if (lastPhoto) {
        const observer = new IntersectionObserver(
            (entries, observerInstance) => {
                entries.forEach((entry) => {
                    // Якщо блок з'явився на екрані
                    if (entry.isIntersecting) {
                        entry.target.classList.add("active");
                        // Перестаємо стежити за цим блоком, щоб анімація не повторювалася при кожному скролі туди-сюди
                        observerInstance.unobserve(entry.target);
                    }
                });
            },
            {
                threshold: 0.4, // Анімація почнеться, коли блок покажеться на екрані на 40%
            },
        );

        observer.observe(lastPhoto);
    }
});
