// 注册 GSAP 插件
gsap.registerPlugin(ScrollTrigger);

document.addEventListener("DOMContentLoaded", (event) => {
    
    // --- 0. 全局初始化 ---
    // 隐藏所有待动画元素，防止闪烁
    gsap.set(".gsap-fade-up, .gsap-fade-in-s2, .gsap-init-hidden, .gsap-grid-item, .gsap-member, .gsap-box, .stat-bar-fill", { opacity: 0 });

    // --- P1: 封面入场 (Cover) ---
    const p1Tl = gsap.timeline();
    p1Tl.fromTo(".cover-title-cn", 
            { y: 50, opacity: 0, scale: 0.95 },
            { y: 0, opacity: 1, scale: 1, duration: 1.2, ease: "power3.out", delay: 0.2 }
        )
        .fromTo(".cover-line", 
            { scaleX: 0, opacity: 0 },
            { scaleX: 1, opacity: 1, duration: 1, ease: "power2.out" }, 
            "-=0.8"
        )
        .fromTo(".cover-logo", 
            { opacity: 0, y: 20 },
            { opacity: 1, y: 0, duration: 1, onComplete: () => document.querySelector('.cover-logo').classList.add('visible') },
            "-=0.5"
        );
    
    // 背景缓慢缩放
    gsap.to(".section-cover .bg-media", {
        scale: 1.1, duration: 20, ease: "none", repeat: -1, yoyo: true
    });

    // --- P2: 简介入场 (Credentials) ---
    gsap.fromTo(".gsap-fade-in-s2", 
        { y: 40, opacity: 0 },
        {
            scrollTrigger: { trigger: "#slide-2", start: "top 60%" },
            y: 0, opacity: 1, duration: 0.8, stagger: 0.2, ease: "power2.out"
        }
    );
    // 右侧图片视差
    gsap.fromTo(".section-credentials .fg-media", 
        { x: 50, scale: 1.1 },
        {
            scrollTrigger: { trigger: "#slide-2", start: "top bottom", end: "bottom top", scrub: 1 },
            x: 0, scale: 1, ease: "none"
        }
    );

    // --- P3: 生态图入场 (Solutions) - 仅在 PC 端运行复杂动画 ---
    if (window.innerWidth > 1200) {
        const p3Tl = gsap.timeline({
            scrollTrigger: { trigger: "#slide-3", start: "top 70%", toggleActions: "play none none reverse" }
        });
        
        p3Tl.to("#anim-core", { scale: 1, opacity: 1, duration: 0.8, ease: "back.out(1.7)" })
            .to("#anim-toc", { opacity: 1, x: 0, duration: 0.6 }, "-=0.4")
            .to("#anim-tob", { opacity: 1, x: 0, duration: 0.6 }, "-=0.5")
            .to("#anim-dock", { y: 0, opacity: 1, duration: 0.6 }, "-=0.4")
            .to(".sat-node", { scale: 1, opacity: 1, stagger: 0.2, ease: "back.out(1.5)" }, "-=0.3")
            .to(".conn-line", { opacity: 1, stagger: 0.1 }, "-=0.5")
            .to("#anim-text", { x: 0, opacity: 1, duration: 0.8 }, "-=0.8");
    } else {
        // 手机端直接显示，不做复杂动画防止乱序
        gsap.set(".gsap-init-hidden", { opacity: 1, scale: 1, x: 0, y: 0 });
    }

// --- P4: 客户墙入场 (Clients) ---
gsap.fromTo(".gsap-grid-item", 
    { 
        scale: 0.9,       // 稍微缩小一点，不用缩太小，保持质感
        opacity: 0, 
        filter: "blur(5px)" // 增加一点模糊进场，更高级
    },
    {
        scrollTrigger: { 
            trigger: "#slide-4", 
            start: "top 60%" // 当卷轴滚到视口 60% 处触发，比之前更早一点，防止用户划太快
        },
        scale: 1, 
        opacity: 1, 
        filter: "blur(0px)",
        duration: 0.5, 
        // 关键修改：直接设置 0.2，代表严格的 1->2->3...->9 顺序，每个间隔 0.2秒
        stagger: 0.2, 
        ease: "power2.out"
    }
);

    // --- P5: 团队入场 (Team) ---
    const t5 = gsap.timeline({
        scrollTrigger: { trigger: "#slide-5", start: "top 60%" }
    });

    t5.fromTo(".section-header", { y: 30, opacity: 0 }, { y: 0, opacity: 1, duration: 0.8 })
      .fromTo(".gsap-member", 
          { y: 60, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.8, stagger: 0.1, ease: "back.out(1.2)" }, 
          "-=0.4"
      )
      .fromTo(".gsap-box", 
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.6, stagger: 0.1 }, 
          "-=0.6"
      );

    // 数据条增长动画
    gsap.utils.toArray(".stat-box").forEach(box => {
        const bar = box.querySelector(".stat-bar-fill");
        const width = box.getAttribute("data-width");
        gsap.to(bar, {
            scrollTrigger: { trigger: box, start: "top 85%" },
            width: width, opacity: 1, duration: 1.5, ease: "power2.inOut", delay: 0.2
        });
    });

    // S3 响应式缩放计算 (保持 16:9 比例)
    function resizeStage() {
        const stage = document.querySelector('.sol-stage-wrapper');
        if(window.innerWidth > 1200 && stage) {
            // 计算缩放比：屏幕宽/基准宽 (1600)
            const scale = Math.min(window.innerWidth / 1600, window.innerHeight / 900);
            stage.style.transform = `scale(${scale * 0.9})`; 
        } else if (stage) {
            stage.style.transform = 'none';
        }
    }
    window.addEventListener('resize', resizeStage);
    resizeStage();
});