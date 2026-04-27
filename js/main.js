// 監聽滾動事件，為導覽列增加陰影
window.addEventListener('scroll', () => {
    const navbar = document.querySelector('.navbar');
    if (window.scrollY > 50) {
        navbar.style.boxShadow = '0 2px 10px rgba(0,0,0,0.1)';
    } else {
        navbar.style.boxShadow = 'none';
    }
});

// 簡單的點擊按鈕 console 紀錄（可選）
document.querySelectorAll('.btn').forEach(button => {
    button.addEventListener('click', () => {
        console.log('Navigation link clicked');
    });
});
// 1. 資料集
const skillData = {
    programming: ["Python", "JavaScript", "HTML/CSS"],
    ai_ml: ["Prompt Engineering", "AI 輔助法律檢索"],
    web: ["Responsive Design", "Static Site Generation"],
    tools: ["Git / GitHub", "VS Code", "iOS 效能管理"]
};

const projectData = [
    {
        title: "數位法律分析筆記",
        tagline: "法律邏輯與資訊技術的交點",
        description: "系統性整理行政法規與數位科技間的衝突案例，透過結構化筆記提升法律檢索效率。",
        techStack: ["Markdown", "Git", "Obsidian"],
        githubLink: "#",
        demoLink: "#",
        status: "持續更新"
    }
];

const courseData = [
    {
        name: "行政法",
        semester: "114-1",
        category: "公法",
        link: "#",
        skills: ["行政程序分析", "救濟實務"],
        description: "深入理解行政行為之合法性要件與正當程序，培養分析平衡公權力與人權的能力。"
    }
];

// 2. 渲染邏輯
document.addEventListener('DOMContentLoaded', () => {
    renderSkills();
    renderProjects();
    renderCourses();
});

function renderSkills() {
    const container = document.getElementById('skills-container');
    const categories = {
        programming: "程式設計",
        ai_ml: "人工智慧 / 機器學習",
        web: "網頁開發",
        tools: "工具與管理"
    };
    
    container.innerHTML = Object.keys(skillData).map(key => `
        <div class="skill-category">
            <h3>${categories[key]}</h3>
            <div class="skill-list">
                ${skillData[key].map(s => `<span class="skill-tag">${s}</span>`).join('')}
            </div>
        </div>
    `).join('');
}

function renderProjects() {
    const container = document.getElementById('projects-container');
    container.innerHTML = projectData.map(p => `
        <div class="project-card">
            <span class="project-status">${p.status}</span>
            <h3 class="project-title">${p.title}</h3>
            <p class="project-tagline">${p.tagline}</p>
            <p class="project-desc">${p.description}</p>
            <div class="project-tech">${p.techStack.map(t => `<span class="tech-tag">${t}</span>`).join('')}</div>
            <div class="project-links">
                <a href="${p.githubLink}">GitHub</a>
                <a href="${p.demoLink}">Live Demo</a>
            </div>
        </div>
    `).join('');
}

function renderCourses() {
    const container = document.getElementById('courses-container');
    container.innerHTML = courseData.map(c => `
        <div class="course-card">
            <div class="course-meta">${c.semester} · ${c.category}</div>
            <h3>${c.name}</h3>
            <p class="project-desc" style="margin-top:0.5rem">${c.description}</p>
            <div class="skill-list" style="margin-top:1rem">
                ${c.skills.map(s => `<span class="skill-tag" style="background:#FFF; font-size:0.7rem">${s}</span>`).join('')}
            </div>
        </div>
    `).join('');
}
