  document.addEventListener("DOMContentLoaded", function () {
    const experiences = [
      {
        title: "Artificial Intelligence Intern",
        company: "BetterHelp",
        companyLink: "https://www.betterhelp.com/",
        logo: "img/betterhelp_logo.png",
        date: "June 2026 - September 2026",
        width: 80,
        height: 80,
        tasks: [
          "Developed a <strong>J-Lens</strong>-targeted <strong>reinforcement learning</strong> algorithm to reduce bias in <strong>large language models (LLMs)</strong>.",
          "Contributed to LLM-as-a-judge and agent evaluation at BetterHelp, collaborating on design decisions, incorporating code review feedback, and troubleshooting production failures.",
        ]
      },
      {
        title: "Human Frontier Collective Specialist – GenAI (Internship)",
        company: "Scale AI",
        companyLink: "https://scale.com/",
        logo: "img/Scale-logo.jpg",
        date: "Jul 2025 – Sep 2025",
        width: 80,
        height: 80,
        tasks: [
          "Designed and critiqued complex, domain-specific problem sets to rigorously test cutting-edge generative AI models, identifying limitations and refining performance.",
          "Collaborated with Scale researchers in interdisciplinary sessions to analyze model behavior, shape AI research directions, and explore experimental applications."
        ]
      },
      {
        title: "Graduate Research Fellow",
        company: "UC Davis",
        companyLink: "https://www.ucdavis.edu/",
        logo: "img/ucd_logo.png",
        date: "September 2023 - Present",
        width: 80,
        height: 80,
        tasks: [
          "Led the end-to-end development of <a href='https://repowise.github.io/RepoWise-website/' target='_blank' rel='noopener noreferrer'> RepoWise</a>, an AI-powered governance analytics platform that uses multi-stage intent classification, dual-retrieval RAG pipelines, and LLM-driven reasoning to deliver real-time insights and actionable recommendations for any GitHub repository.",
          "Spearheaded a team to develop the <a href='https://oss-prey.github.io/OSSPREY-Website/' target='_blank'>OSSPREY</a> tool to support sustainable open-source development by providing real-time project analytics, temporal AI-driven sustainability forecasts, and evidence-based recommendations using LLMs.",
          "Developed <a href='https://github.com/Nafiz43/ReACT-GPT'  target='_blank'>ReACT-GPT</a>, an <strong>LLM</strong>-powered framework utilizing <strong>LangChain</strong>, <strong>ChromaDB</strong>, and <strong>Ollama</strong> to synthesize actionable insights and key findings from scientific articles.",
          "Developed <a href='https://nafiz43.github.io/EvidenceBot/'><strong>EvidenceBot</strong></a>, an open-source application using <strong>Streamlit</strong> and the <strong>ReACT-GPT</strong> framework, enabling users to query and extract information from various documents effectively.",
          "Developed <a href='https://nafiz43.github.io/PCL-Fetcher/'><strong>PCL-Fetcher</strong></a>, a pipeline that automates the documentation of procedural case logs using LLMs. The system analyzes procedural reports by posing targeted questions and generating structured responses",
          "Developed <a href='https://github.com/Nafiz43/MammoGen-RAG' target='_blank'>MammoGen-RAG</a>, a multi-modal RAG-based pipeline integrated with Vision-Language Models(VLMs) to automate the generation of mammography reports.",
          "Created <a href='medvision/' target='_blank'><strong>MedVision</strong></a>, a fully local AI system that lets clinicians query their imaging archive in plain English or with an image, combining DICOM headers, radiology reports and image search, with every answer traced back to the database rows behind it.",
          "Lead developer of <strong>AngioVision</strong>, a <strong>contrastive learning</strong> model that learns to read angiography (DSA) videos from radiology reports without manual labels. Designed its new contrastive learning algorithm and built <strong>AngioBERT</strong>, a custom clinical text encoder trained on UC Davis Health radiology reports.",
          "Enhanced the performance of foundational language models (<strong>Llama</strong>, <strong>Mixtral</strong>) on targeted tasks through strategic fine-tuning techniques.",
          "Engineered and optimized various LSTM-based models (<strong>Dilated-LSTM</strong>, <strong>Bi-LSTM</strong>, <strong>Stacked-LSTM</strong>) to improve accuracy in forecasting the graduation status of <strong>Open Source Software (OSS)</strong> projects.",
          "Developed <a href='https://nafiz43.github.io/ReACTive/feature.html#section1' target='_blank'>ReACTive</a>, a visualization tool for ReACTs (Researched ACTionables) with <strong>Pyvis</strong> and <strong>Bootstrap</strong>",
        ]
      },
      {
        title: "Lecturer",
        company: "MIST",
        companyLink: "https://www.mist.ac.bd/",
        logo: "img/mist_logo.png",
        date: "March 2021 - August 2023",
        width: 80,
        height: 80,
        tasks: [
          "Instructed six theory courses (<strong>Data Structure</strong>, <strong>Software Engineering</strong>, <strong>Programming Language</strong>, <strong>Discrete Mathematics</strong>, etc.).",
          "Co-supervised <strong>ten undergraduate</strong> thesis teams, guiding students in their research and project development.",
          "Collaborated in <strong>25 ML-based</strong> research projects with students and faculty members."
        ]
      },
      {
        title: "Software Engineer",
        company: "CACR, MIST",
        companyLink: "https://www.mist.ac.bd/",
        logo: "img/mist_logo.png",
        date: "July 2022 - August 2023",
        width: 80,
        height: 80,
        tasks: [
          "Developed the <strong>AFMC Admission Test</strong> Module, a software solution for the AFMC Entrance exam.",
          "Spearheaded a team to develop <strong>C-Archive</strong> using <strong>PHP</strong>, <strong>MySQL</strong>, and <strong>Bootstrap</strong>.",
          "Developed a <strong>Digital Plot Distribution</strong> system in collaboration with <a href='https://rajuk.gov.bd/' target='_blank'>RAJUK</a>."
        ]
      },
      {
        title: "Industrial Trainee",
        company: "Robi Axiata Limited",
        companyLink: "https://www.robi.com.bd/",
        logo: "img/robi.png",
        date: "December 2019 - January 2020",
        width: 80,
        height: 80,
        tasks: [
          "Developed optimized route plans for the <strong>Direct Sales Representative (DSR) Route Optimization</strong> project, enhancing DSRs' efficiency in servicing retail shops by analyzing walking patterns and incorporating real-world constraints."
        ]
      },
      {
        title: "Software Engineer",
        company: "GuardForce Securities",
        logo: "img/guard_force.png",
        date: "August 2019 - February 2020",
        width: 140,
        height: 60,
        tasks: [
          "Designed and implemented an <strong>Employee Management System (EMS)</strong> using <strong>JavaFX</strong> and <strong>MySQL</strong> database with multiple levels of security authorizations, which is used to maintain over 3500 employees."
        ]
      }
    ];

    const experienceContainer = document.getElementById("experience-section");

    experiences.forEach(exp => {
      const experienceItem = document.createElement("div");
      experienceItem.classList.add("exp-item");
      
      experienceItem.innerHTML = `
        <div class="exp-head">
          <img src="${exp.logo}" alt="" class="exp-logo" loading="lazy" decoding="async" />
          <div class="exp-role">
            <span class="experience-title">${exp.title}</span>
            ${exp.companyLink ? `<a class="experience-company" href="${exp.companyLink}" target="_blank">${exp.company}</a>` : `<span class="experience-company">${exp.company}</span>`}
          </div>
          <span class="item-year">${exp.date}</span>
        </div>
        <ul class="exp-tasks">
          ${exp.tasks.slice(0, 3).map(task => `<li>${task}</li>`).join("")}
        </ul>
        ${exp.tasks.length > 3 ? `<details class="exp-more"><summary>${exp.tasks.length - 3} more</summary><ul class="exp-tasks">${exp.tasks.slice(3).map(task => `<li>${task}</li>`).join("")}</ul></details>` : ""}
      `;

      experienceContainer.appendChild(experienceItem);
    });
  });
