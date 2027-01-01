document.addEventListener("DOMContentLoaded", () => {
    // 0. Resume Experience Renderer
    const resumeList = document.getElementById("resume-journey-list");
    if (resumeList && typeof SITE_CONFIG !== 'undefined' && SITE_CONFIG.resumeExperience) {
        const progressLine = document.getElementById("timeline-progress");
        resumeList.innerHTML = '';
        if (progressLine) resumeList.appendChild(progressLine);

        SITE_CONFIG.resumeExperience.forEach(item => {
            const div = document.createElement("div");
            div.className = "journey-item";
            div.setAttribute("data-category", item.category || "saas");

            const paragraphsHTML = (item.paragraphs || []).map((p, idx) => 
                `<p${idx > 0 ? ' style="margin-top: 6px;"' : ''}>${p}</p>`
            ).join("");

            div.innerHTML = `
                <div class="journey-year">
                    <span class="ae-timecode-tag">${item.timecode}</span><br>
                    ${item.date}
                </div>
                <div class="journey-content">
                    <h3>${item.title}</h3>
                    <div class="card-tag journey-tag">${item.company}</div>
                    ${paragraphsHTML}
                </div>
            `;
            resumeList.appendChild(div);
        });
    }

    // 1. Filter Tabs Logic
    const filterBtns = document.querySelectorAll(".filter-btn");
    const items = document.querySelectorAll("#resume-journey-list .journey-item");

    filterBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            filterBtns.forEach(b => {
                b.classList.remove("active");
                b.setAttribute("aria-pressed", "false");
            });
            btn.classList.add("active");
            btn.setAttribute("aria-pressed", "true");
            const cat = btn.getAttribute("data-filter");
            items.forEach(item => {
                if (cat === "all" || item.getAttribute("data-category") === cat) {
                    item.classList.remove("hidden");
                } else {
                    item.classList.add("hidden");
                }
            });
            updateLineProgress();
        });
    });

    // 2. Vertical Timeline Scroll Line Animation & Keyframe Lighting
    const trackContainer = document.getElementById("resume-journey-list");
    const progressLine = document.getElementById("timeline-progress");

    function updateLineProgress() {
        if (!trackContainer || !progressLine) return;

        const rect = trackContainer.getBoundingClientRect();
        const containerHeight = rect.height;
        const windowHeight = window.innerHeight;

        const maxScroll = document.documentElement.scrollHeight - windowHeight;
        const frac = maxScroll > 0 ? Math.min(1, Math.max(0, window.scrollY / maxScroll)) : 1;
        const readingLine = windowHeight * (0.5 + 0.5 * frac);

        const scrolled = readingLine - rect.top;
        const progressPct = Math.min(100, Math.max(0, (scrolled / containerHeight) * 100));

        progressLine.style.height = `${progressPct}%`;

        const visible = [...document.querySelectorAll("#resume-journey-list .journey-item:not(.hidden)")];
        visible.forEach((it, i) => it.classList.toggle("at-end", progressPct >= 100 && i === visible.length - 1));
    }

    window.addEventListener("scroll", updateLineProgress, { passive: true });
    window.addEventListener("resize", updateLineProgress);
    window.addEventListener("load", updateLineProgress);
    updateLineProgress();

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add("in-view");
            } else {
                entry.target.classList.remove("in-view");
            }
        });
    }, { rootMargin: "-15% 0px -50% 0px" });

    items.forEach(item => observer.observe(item));

    // 3. Audio Waveform Canvas Animation (pauses when scrolled off-screen)
    const canvas = document.getElementById("audio-waveform");
    if (canvas) {
        canvas.width = 130;
        canvas.height = 24;
        const ctx = canvas.getContext("2d");
        let offset = 0;
        let rafId = null;
        let isVisible = false;

        function drawWaveform() {
            if (!isVisible) { rafId = null; return; }
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            ctx.fillStyle = "#d6fa74";
            const numBars = 16;
            const barWidth = 3;
            const gap = 3;

            for (let i = 0; i < numBars; i++) {
                const h = Math.sin(i * 0.5 + offset) * 8 + 10;
                ctx.fillRect(i * (barWidth + gap), (canvas.height - h) / 2, barWidth, h);
            }
            offset += 0.08;
            rafId = requestAnimationFrame(drawWaveform);
        }

        const waveObserver = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                isVisible = entry.isIntersecting;
                if (isVisible && !rafId) {
                    rafId = requestAnimationFrame(drawWaveform);
                }
            });
        }, { threshold: 0 });

        waveObserver.observe(canvas);
    }
});
