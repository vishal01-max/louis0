(() => {
  const weekList = document.querySelector("#week-list");
  const searchInput = document.querySelector("#project-search");
  const resultCount = document.querySelector("#result-count");
  const emptyState = document.querySelector("#empty-state");
  const footerTotal = document.querySelector("#footer-total");

  // Coursework entries copied from Vishal Bohara's existing louis0 portfolio.
  const projects = [
    { code: "01", title: "Week 1", files: [
      ["My First Page", "../Week%202_1/task1.html"],
      ["My Favourite Sport", "../Week%202_1/task2.html"],
      ["Navigation Bar", "../Week%202_1/task3.html"],
      ["University Students", "../Week%202_1/task4.html"],
      ["My Profile", "../Week%202_1/task5.html"],
      ["Fixing HTML Bugs", "../Week%202_1/task6.html"],
      ["Mo:Mo Recipe", "../Week%202_1/task7.html"],
      ["My Favourites", "../Week%202_1/task8.html"]
    ]},
    { code: "02", title: "Week 2", files: [
      ["Blog Post", "../Week2_2/task2.html"],
      ["Figures & Images", "../Week2_2/task3.html"],
      ["Web Programming FAQ", "../Week2_2/task4.html"],
      ["Personal Portfolio", "../Week2_2/task5.html"],
      ["Semantic HTML Blog", "../Week2_2/task6.html"],
      ["Inspirational Quotes", "../Week2_2/task7.html"],
      ["AI Technology Article", "../Week2_2/task8.html"]
    ]},
    { code: "03", title: "Week 3 · CSS", files: [
      ["Styled Heading & Paragraph", "../Week3/task1.html"],
      ["CSS Methods", "../Week3/task2.html"],
      ["Colour Swatches", "../Week3/task3.html"],
      ["Box Model Visualization", "../Week3/task4.html"],
      ["Fix the CSS", "../Week3/task5.html"],
      ["Navigation Bar", "../Week3/task6.html"],
      ["Profile Card", "../Week3/task7.html"],
      ["About Me", "../Week3/task8.html"]
    ]},
    { code: "04", title: "Week 4 · Advanced CSS", files: [
      ["Sale Card", "../Week4/E1.html"],
      ["Hover Card", "../Week4/E2.html"],
      ["Loading Animation", "../Week4/E3.html"],
      ["CSS Variables", "../Week4/E4.html"],
      ["Fixed Navigation", "../Week4/E5.html"],
      ["Grid Cards", "../Week4/E6.html"],
      ["Portfolio Page", "../Week4/E7.html"],
      ["Interactive Colour Palette", "../Week4_1/task1.html"]
    ]},
    { code: "05", title: "Week 5 · JavaScript", files: [
      ["Click Counter", "../week5/task1.html"],
      ["Profile Card", "../week5/task2.html"],
      ["To-Do List", "../week5/task3.html"],
      ["Student Search", "../week5/task4.html"],
      ["Grade Calculator", "../week5_1/task1.html"],
      ["Counter App", "../week5_1/task2.html"],
      ["JavaScript Loops", "../week5_1/task3.html"]
    ]},
    { code: "06", title: "Week 6 · Fetch API", files: [
      ["Random Joke Generator", "../week6/task1.html"],
      ["Blog Explorer", "../week6/task2.html"],
      ["Weather Dashboard", "../week6/task3.html"],
      ["Random User API", "../week6/task4.html"],
      ["Pokémon Information", "../week6/task5.html"],
      ["World Countries Explorer", "../week6/task6.html"]
    ]},
    { code: "07", title: "Week 7 · Book Search", files: [
      ["Book Search Application", "../week7/task1.html"]
    ]},
    { code: "08", title: "Week 8 · Forms", files: [
      ["Contact Page", "../week8_1/task1.html"],
      ["Student Registration Form", "../week8_1/task2.html"],
      ["Introduction to HTML Forms", "../week8_2/forms%20significance.html"],
      ["The Form Element", "../week8_2/task6.html"],
      ["HTML5 Input Types", "../week8_2/task4.html"],
      ["HTML5 Form Validation", "../week8_2/task7.html"],
      ["Grouping Form Fields", "../week8_2/task2.html"],
      ["Labels & Accessibility", "../week8_2/task5.html"],
      ["CSS Form Validation", "../week8_2/task1.html"],
      ["Aether Academy Registration", "../week8_2/task3.html"]
    ]},
    { code: "09", title: "Week 9 · Web Accessibility", files: [
      ["Accessible Buttons", "../week9/E1.html"],
      ["Meaningful Image Alt Text", "../week9/E2.html"],
      ["Accessible Sign Up Form", "../week9/E3.html"],
      ["Accessibility Improvement (95 to 100)", "../week9/accessibility.html"]
    ]},
    { code: "09B", title: "Week 9.2 · Performance", files: [
      ["Performance Optimization", "../week9_2/task1.html"],
      ["Book Search App", "../week9_2/task2.html"]
    ]},
    { code: "10A", title: "Week 10.1 · GitHub Pages", files: [
      ["GitHub Pages Homework", "../week10_1/task.html"],
      ["GitHub Repository", "https://github.com/vishal01-max/webpro-w9"],
      ["Live Website", "https://vishal01-max.github.io/webpro-w9/"],
      ["Commit History", "https://github.com/vishal01-max/webpro-w9/commits/main/"]
    ]},
    { code: "10B", title: "Week 10.2 · Book Search", files: [
      ["Book Search", "https://vishal01-max.github.io/webpro-book-search/"],
      ["Book Search Repository", "https://github.com/vishal01-max/webpro-book-search"],
      ["Custom 404 Page", "../week10_2/exercise.html"]
    ]},
    { code: "11A", title: "Week 11.1 · React Components", files: [
      ["Open Week 11.1 Task Hub", "../week11_1/index.html"]
    ]},
    { code: "11B", title: "Week 11.2 · React Lab", files: [
      ["React State & Events", "../week11_2/ReactState-Lab.html"],
      ["StudentCard Component", "../week11_2/Studentcard.html"],
      ["React Essentials Quiz", "../week11_2/React-Review.html"],
      ["React State Source", "https://github.com/vishal01-max/louis0/blob/main/week11_2/ReactState%20Lab.jsx"],
      ["StudentCard Source", "https://github.com/vishal01-max/louis0/blob/main/week11_2/Studentcard.jsx"],
      ["Review Source", "https://github.com/vishal01-max/louis0/blob/main/week11_2/review.jsx"]
    ]},
    { code: "12A", title: "Week 12.1 · React State", files: [
      ["React State Task Hub", "https://vishal01-max.github.io/louis0/week12_1.html"]
    ]},
    { code: "12B", title: "Week 12.2 · React Effects Lab", files: [
      ["GitHub User Lookup", "../week12_2/task2.html#github"],
      ["Weather Dashboard", "../week12_2/task2.html#weather"],
      ["Live Title Editor", "../week12_2/task2.html#title"],
      ["User Profile API", "../week12_2/task2.html#user"],
      ["Stopwatch", "../week12_2/task2.html#stopwatch"]
    ]},
    { code: "13A", title: "Week 13.1 · React Forms", files: [
      ["Week 13.1 Task Hub", "../week13_1/index.html"],
      ["React Forms Task Page", "../week13_1/task-page.html"],
      ["Course Evaluation Form", "../week13_1/homework_01_course_feedback_form.html"]
    ]},
    { code: "13B", title: "Week 13.2 · React Router", files: [
      ["Week 13.2 Task", "../week13_2/index.html"],
      ["React Router Task Page", "../week13_2/task1.html"],
      ["Portfolio SPA", "../week13_2/portfolio/index.html"],
      ["Course Catalog", "../week13_2/course-catalog/index.html"]
    ]},
    { code: "14A", title: "Week 14.1 · GitHub & Fetch API", files: [
      ["GitHub-Powered Portfolio", "github-portfolio.html"],
      ["GitHub Repository Explorer", "repository-explorer.html"],
      ["React Fetch API Exercises", "fetch-api-exercises.html"]
    ]},
    { code: "EXTRA", title: "Personal Projects", files: [
      ["My Personal Portfolio", "../personal-portfolio/"],
      ["Gaze · Messaging Project", "../Team%20Project/index.html"],
      ["Book Search Application", "https://vishal01-max.github.io/webpro-book-search/"]
    ]}
  ];

  weekList.replaceChildren();
  let total = 0;

  for (const section of projects) {
    const details = document.createElement("details");
    const summary = document.createElement("summary");
    const taskGrid = document.createElement("div");
    details.className = "week";
    details.dataset.week = section.title.toLowerCase();
    summary.innerHTML = '<span class="week-number"></span><span class="week-title"></span><span class="week-count"></span><span class="chevron" aria-hidden="true"></span>';
    summary.querySelector(".week-number").textContent = section.code;
    summary.querySelector(".week-title").textContent = section.title;
    summary.querySelector(".week-count").textContent = section.files.length + (section.files.length === 1 ? " project" : " projects");
    taskGrid.className = "task-grid";

    for (const [label, path] of section.files) {
      const link = document.createElement("a");
      link.className = "task-link";
      link.textContent = label;
      link.href = path.split("/").map((part, index) => {
        if (index === 0 && (path.startsWith("https://") || path.startsWith("http://"))) return part;
        return part;
      }).join("/");
      if (path.startsWith("https://") || path.startsWith("http://")) {
        link.target = "_blank";
        link.rel = "noopener noreferrer";
      }
      taskGrid.append(link);
    }

    details.append(summary, taskGrid);
    weekList.append(details);
    total += section.files.length;
  }

  footerTotal.textContent = "Project index · " + total + " tasks";

  function filterProjects() {
    const query = searchInput.value.trim().toLowerCase();
    let visibleWeeks = 0;
    let visibleProjects = 0;

    for (const week of weekList.querySelectorAll("[data-week]")) {
      const title = week.querySelector(".week-title").textContent.toLowerCase();
      const weekMatches = title.includes(query);
      let matchingProjects = 0;

      for (const link of week.querySelectorAll(".task-link")) {
        const matches = !query || weekMatches || link.textContent.toLowerCase().includes(query);
        link.hidden = !matches;
        if (matches) matchingProjects++;
      }

      week.hidden = matchingProjects === 0;
      if (matchingProjects > 0) {
        visibleWeeks++;
        visibleProjects += matchingProjects;
        if (query) week.open = true;
      } else if (query) {
        week.open = false;
      }
    }

    resultCount.textContent = visibleProjects + " projects · " + visibleWeeks + " weeks";
    emptyState.textContent = "No matching projects. Try a different search.";
    emptyState.style.display = visibleProjects ? "none" : "block";
  }

  searchInput.disabled = false;
  searchInput.addEventListener("input", filterProjects);
  filterProjects();
})();