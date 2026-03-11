
    document.querySelectorAll("#menu li a").forEach(anchor => {
    anchor.addEventListener("click", function(e) {
        e.preventDefault(); // 기본 앵커 이동 방지

        // 클릭한 a태그의 href 값 (#section1 등) 가져오기
        const targetId = this.getAttribute("href");
        const targetElement = document.querySelector(targetId);

        if (targetElement) {
            window.scrollTo({
                top: targetElement.offsetTop,behavior:"smooth"
            });
        }
    });
});

    // 1. 글자 쪼개기 (오타 수정 버전)
    document.querySelectorAll(".split").forEach(text => {
        let theText = text.innerText;
        let html = "";
        for (let i = 0; i < theText.length; i++) {
            html += `<span style="transition-delay: ${i * 30}ms">${theText[i] === " " ? "&nbsp;" : theText[i]}</span>`;
        }
        text.innerHTML = html;
    });

    const sections = document.querySelectorAll(".paral_item");

    function scroll() {
        let scrollTop = window.pageYOffset || document.documentElement.scrollTop;

        sections.forEach((section) => {
            // 섹션이 화면의 70% 지점에 도달했을 때 글자 나타남
            if (scrollTop >= section.offsetTop - window.innerHeight * 0.7) {
                section.querySelectorAll(".split span").forEach(span => {
                    span.classList.add("show");
                });
            }
        });
        requestAnimationFrame(scroll);
    }
    
    window.addEventListener("scroll", scroll);
    scroll(); // 초기 실행

