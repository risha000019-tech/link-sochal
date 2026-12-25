document.addEventListener("DOMContentLoaded", () => {
    const container = document.getElementById("links-container");

    RISHA_LINKS.forEach((link, index) => {
        const card = document.createElement("a");
        card.href = link.url;
        card.target = "_blank";
        card.rel = "noopener noreferrer";
        card.className = `link-card ${link.featured ? "featured" : ""}`;
        
        // تأخير متتابع (Stagger Animation) لظهور الأزرار الواحد تلو الآخر
        card.style.animation = `slideUpCard 0.6s cubic-bezier(0.25, 0.8, 0.25, 1) forwards`;
        card.style.animationDelay = `${0.2 + index * 0.15}s`;

        card.innerHTML = `
            <div class="link-info">
                <div class="icon-box" style="background: ${link.color};">
                    <i class="${link.icon}"></i>
                </div>
                <div class="link-text">
                    <h2>${link.title}</h2>
                    <span>${link.subtitle}</span>
                </div>
            </div>
            <i class="fa-solid fa-chevron-left arrow-icon"></i>
        `;

        container.appendChild(card);
    });
});
