// Get elements for Resume Popup
const resumeImage = document.getElementById('resumeImage');
const resumePopup = document.getElementById('resumePopup');
const closeResumeBtn = document.querySelector('.close-btn');

// Show popup when image is clicked
resumeImage.addEventListener('click', () => {
    resumePopup.style.display = 'flex';
});

// Close popup when close button is clicked
closeResumeBtn.addEventListener('click', () => {
    resumePopup.style.display = 'none';
});

// Close popup when clicking outside the content area
resumePopup.addEventListener('click', (e) => {
    if (e.target === resumePopup) {
        resumePopup.style.display = 'none';
    }
});

// Scroll Spy Functionality
document.addEventListener("DOMContentLoaded", () => {
    const sections = document.querySelectorAll("section");
    const navLinks = document.querySelectorAll("#navlink a");

    window.addEventListener("scroll", () => {
        let current = "";

        sections.forEach((section) => {
            const sectionTop = section.offsetTop;
            const sectionHeight = section.clientHeight;
            if (pageYOffset >= sectionTop - sectionHeight / 3) {
                current = section.getAttribute("id");
            }
        });

        navLinks.forEach((link) => {
            link.classList.remove("active");
            if (link.getAttribute("href").includes(current)) {
                link.classList.add("active");
            }
        });
    });

    // Hamburger Menu Toggle
    const hamburger = document.getElementById("hamburger");
    const navLinksContainer = document.getElementById("navlink");

    hamburger.addEventListener("click", () => {
        navLinksContainer.classList.toggle("active");
    });
});

// JavaScript for Image Click Event and Popup Modal
const image = document.getElementById('infoImage');
const modalInfo = document.getElementById('infoModal');  // Changed modal variable name
const closeInfoModal = document.querySelector('.close-btns');

// Show the modal when the image is clicked
image.addEventListener('click', () => {
    modalInfo.style.display = 'flex';
});

// Close the modal when the close button is clicked
closeInfoModal.addEventListener('click', () => {
    modalInfo.style.display = 'none';
});

// Close the modal when clicking outside the popup content
modalInfo.addEventListener('click', (e) => {
    if (e.target === modalInfo) {
        modalInfo.style.display = 'none';
    }
});
// Function to show the modal with dynamic content
function showModal(image, title, description, languages) {
    const modal = document.getElementById('projectModal'); // Ensure this matches the ID
    const modalImage = document.getElementById('modalImage');
    const modalTitle = document.getElementById('modalTitle');
    const modalDescription = document.getElementById('modalDescription');
    const modalLanguages = document.getElementById('modalLanguages');

    // Set modal content
    modalImage.src = image;
    modalImage.alt = title;
    modalTitle.textContent = title;
    modalDescription.textContent = description;

    // Clear existing languages
    modalLanguages.innerHTML = '';

    // Add the new languages dynamically
    languages.forEach(lang => {
        const techDiv = document.createElement('div');
        techDiv.className = 'tech';

        const icon = document.createElement('img');
        icon.src = `img/${lang.name.toLowerCase()}.png`;
        icon.alt = `${lang.name} icon`;

        const text = document.createElement('p');
        text.textContent = `${lang.name} (${lang.percentage}%)`;

        techDiv.appendChild(icon);
        techDiv.appendChild(text);
        modalLanguages.appendChild(techDiv);
    });

    // Show modal
    modal.style.display = 'flex'; // Ensure modal is displayed
}

// Function to close the modal
function closeProjectModal() {
    const modal = document.getElementById('projectModal');
    modal.style.display = 'none'; // Hide modal
}

// Close modal if clicked outside the popup-content
const modal = document.getElementById('projectModal');
modal.addEventListener('click', function(event) {
    if (event.target === modal) {
        closeProjectModal();
    }
});

// Ensure event listeners for cards are set up properly
const cards = document.querySelectorAll('.card');
cards.forEach(card => {
    card.addEventListener('click', function() {
        // Use showModal with your dynamic content
        showModal(
            this.querySelector('img').src, // Get the image source dynamically
            this.querySelector('h2').textContent, // Get the title dynamically
            this.querySelector('.description p').textContent, // Get description dynamically
            [
                { name: 'HTML', percentage: 80 },  // You can adjust this with dynamic content
                { name: 'CSS', percentage: 70 }    // Same for other technologies
            ]
        );
    });
});

const hamburger = document.querySelector('#hamburger');
const navlink = document.querySelector('#navlink');

hamburger.addEventListener('click', () => {
    navlink.classList.toggle('show');
    hamburger.classList.toggle('active');
});

(function () {
  const projectSets = {
    tiffany: {
      title: "Tiffany Cucina website",
      images: ["0a","0b","0c","0d","0e","0f","0g"],
      descriptions: [
  "It is the homepage of Tiffany Cucina website that introduces the restaurant's concept, design, and main features in a visually appealing layout.",
  "It is the menu page of Tiffany Cucina featuring four main meal categories where visitors can browse different dishes and their descriptions.",
  "It is the sample display of the 'All Day Meal' section showcasing a variety of dishes available throughout the day at Tiffany Cucina.",
  "It is the Contact Us page of Tiffany Cucina that allows users to send their messages or inquiries directly to the restaurant.",
  "It is the About Us page that presents the story, mission, and background of Tiffany Cucina to help users learn more about the restaurant.",
  "It shows the meeting with Sir Willy Tan, the owner of Tiffany Cucina, where discussions about the restaurant's website design and concept took place.",
  "It shows the successful defense presentation of the Tiffany Cucina website project, highlighting the effort and teamwork behind its development."
], // modal still works
      mainDesc: "Tiffany Cucina is my first project on my first year as an IS student it is a static website showcasing elegant design, rich imagery, and a warm aesthetic for food lovers."
    },

    bicol: {
      title: "Bicol Dish Recipe App",
      images: ["1a","1b","1c","1d","1e","1f","1g"],
      descriptions: [
  "It shows the opening screen of the Bicol Dish Recipe App featuring smooth animations and a welcoming interface for users.",
  "It displays the home page of the application, which provides navigation to five main sections: Home, Recipe List, Category, Favorites, and My Recipe.",
  "It highlights the homepage layout of the app, showcasing a clean design and intuitive user experience for browsing recipes.",
  "It presents the Recipe List page, where users can explore a collection of traditional Bicolano dishes with images and titles.",
  "It features the Category page, organized into sections such as Vegetables, Fish, Meat, and Bicol Delicacies for easy browsing.",
  "It shows the Favorites page, where users can view the dishes they have marked as favorites for quick access.",
  "It displays the My Recipe page, allowing users to view and manage the recipes they have created or saved within the app."
],
      mainDesc: "A native Android app is my second project during my 2nd yeear collage featuring authentic Bicolano dishes, with interactive search, favorites, and recipe organization."
    },
    lhetappetit: {
      title: "Lhetappetit",
      images: ["2a","2b","2c","2d","2e","2f","2g","2h","2i","2j","2k","2l",],
      descriptions: [
  "The homepage of Lhetappetit, designed with an elegant layout that introduces the brand and its offerings in a visually appealing way.",
  "The signup and login page, providing users with secure access and a smooth authentication experience.",
  "A welcoming section of the homepage that greets visitors with a clean design and engaging visuals.",
  "The FAQ section in the homepage, presenting common customer inquiries in an organized and easy-to-read format.",
  "The gallery and footer area of the homepage, showcasing featured dishes and essential links for user navigation.",
  "The menu page displaying the variety of dishes available, arranged for easy browsing and selection.",
  "The gallery page highlighting high-quality images of dishes, designed to entice and attract customers.",
  "The About Us page sharing the story, mission, and vision behind Lhetappetit.",
  "The Contact Us page allowing customers to reach out easily for inquiries or reservations.",
  "A behind-the-scenes view showing the coding and development process of the website.",
  "A meeting session with the client, demonstrating collaboration and communication during project development.",
  "The successful defense presentation of the Lhetappetit project, marking its completion and positive reception."
]
,
      mainDesc: "Lhetappetit is my 3rd project during my second year it is an online restaurant ordering system featuring a dynamic cart, database integration, and responsive layouts."
    },
    ebangka: {
      title: "E-Bangka",
      images: ["3a","3b","3c","3d","3e","3f","3g","3h","3i","3j","3k","3l","3m","3n","3o","3p"],
      descriptions: [
"The welcoming page featuring engaging animations that introduce the e-Bangka application.",
"The 'Panuto' or 'How to Use' page providing users with clear instructions for navigating the app.",
"The home page displaying four main buttons for easy access to various sections of the application.",
"The 'Introduksyon' page presenting an overview of the app’s purpose and objectives.",
"The 'Nilalaman' page featuring two main content categories for structured learning.",
"The 'Mga Naratibong etc.' page showcasing narrative content for educational enrichment.",
"The 'Pagkakakilanlan' page located under 'Mga Naratibong etc.', presenting identity-related narratives.",
"The 'Mga Ternolohiyang Ginamit' page under 'Nilalaman', highlighting key terminologies used in the app.",
"The 'Materyales' page under 'Mga Ternolohiya etc.', offering various learning materials.",
"A sample 'Materyales' page featuring sound clips and definitions for interactive learning.",
"The 'Pagsusulit' page providing quizzes for user assessment under the 'Pagsubok' section.",
"The '4 Pics 1 Word' page under 'Pagsubok', an interactive game-based learning feature.",
"The 'Tungkol sa Aplikasyon' page featuring three navigation buttons for additional app information.",
"The main 'Tungkol sa Aplikasyon' section detailing the background and goals of e-Bangka.",
"The 'Mga Sanggunian' page listing the references and sources used in the app.",
"The 'Mga Researcher' page presenting the team members who developed the e-Bangka application."
],
      mainDesc: "E-Bangka is my lates project it a mobile educational app designed to teach traditional boat-making through interactive sections and quizzes."
    }
  };

  const btns = document.querySelectorAll('.project-btn');
  const viewer = document.getElementById('projectViewer');
  const viewerTitle = document.getElementById('viewerTitle');
  const projectMainDesc = document.getElementById('projectMainDesc');
  const imgPrev = document.getElementById('imgPrev');
  const imgCenter = document.getElementById('imgCenter');
  const imgNext = document.getElementById('imgNext');
  const viewerCounter = document.getElementById('viewerCounter');
  const prevControl = document.getElementById('viewerPrevProject');
  const nextControl = document.getElementById('viewerNextProject');
  const modal = document.getElementById('projectModal');
  const modalImage = document.getElementById('modalImage');
  const modalTitle = document.getElementById('modalTitle');
  const modalImageDesc = document.getElementById('modalImageDesc');
  const modalCount = document.getElementById('modalCount');
  const modalPrev = document.getElementById('modalPrev');
  const modalNext = document.getElementById('modalNext');

  let activeProjectKey = null;
  let activeIndex = 0;
  let autoplayTimer = null;
  const AUTOPLAY_DELAY = 2500;

  function setImageSrc(imgEl, baseName) {
    imgEl.src = `img/${baseName}.jpg`;
  }

  function updateViewerSlots() {
    const set = projectSets[activeProjectKey];
    const total = set.images.length;
    const center = ((activeIndex % total) + total) % total;
    const prev = (center - 1 + total) % total;
    const next = (center + 1) % total;
    setImageSrc(imgPrev, set.images[prev]);
    setImageSrc(imgCenter, set.images[center]);
    setImageSrc(imgNext, set.images[next]);
    viewerCounter.textContent = `${center + 1} / ${total}`;
  }

  function loadProject(key) {
    activeProjectKey = key;
    activeIndex = 0;
    const set = projectSets[key];
    viewerTitle.textContent = set.title;
    projectMainDesc.textContent = set.mainDesc;
    viewer.hidden = false;
    btns.forEach(b => b.classList.toggle('active', b.dataset.project === key));
    updateViewerSlots();
    startAutoplay();
  }

  function rotateNext() {
    activeIndex = (activeIndex + 1) % projectSets[activeProjectKey].images.length;
    updateViewerSlots();
  }

  function rotatePrev() {
    activeIndex = (activeIndex - 1 + projectSets[activeProjectKey].images.length) % projectSets[activeProjectKey].images.length;
    updateViewerSlots();
  }

  function startAutoplay() {
    stopAutoplay();
    autoplayTimer = setInterval(rotateNext, AUTOPLAY_DELAY);
  }

  function stopAutoplay() {
    if (autoplayTimer) clearInterval(autoplayTimer);
  }

  function openModalAt(index) {
    const set = projectSets[activeProjectKey];
    const total = set.images.length;
    const idx = ((index % total) + total) % total;
    modalImage.src = `img/${set.images[idx]}.jpg`;
    modalTitle.textContent = set.title;
    modalImageDesc.textContent = set.descriptions[idx] || "";
    modalCount.textContent = `${idx + 1} / ${total}`;
    modal.hidden = false;
  }

  // Event bindings
  btns.forEach(b => b.addEventListener('click', () => loadProject(b.dataset.project)));
  prevControl.addEventListener('click', rotatePrev);
  nextControl.addEventListener('click', rotateNext);

  [imgPrev, imgCenter, imgNext].forEach((img, i) => {
    img.addEventListener('click', () => openModalAt(activeIndex + (i - 1)));
  });

  modalPrev.addEventListener('click', () => openModalAt(--activeIndex));
  modalNext.addEventListener('click', () => openModalAt(++activeIndex));
  modal.addEventListener('click', e => { if (e.target.dataset.close !== undefined) modal.hidden = true; });

  window.addEventListener('DOMContentLoaded', () => loadProject('tiffany'));
})();

// ===== Floating Circles =====
// ===== Floating Bubbles and Shapes =====
(function createShapes() {
  const container = document.querySelector('.circles');
  const totalShapes = 60; // More shapes

  for (let i = 0; i < totalShapes; i++) {
    const shape = document.createElement('div');
    shape.className = 'circle'; // Can also use 'shape' if you want squares/triangles

    const size = Math.random() * 60 + 20; // 20px - 80px
    shape.style.width = `${size}px`;
    shape.style.height = `${size}px`;

    shape.style.left = `${Math.random() * 100}%`;
    shape.style.animationDuration = `${Math.random() * 15 + 5}s`;
    shape.style.animationDelay = `${Math.random() * 10}s`;
    shape.style.opacity = Math.random() * 0.5 + 0.2;

    // Randomly make some shapes circles and some squares
    if (Math.random() > 0.6) shape.style.borderRadius = '0%'; // squares
    if (Math.random() > 0.8) shape.style.borderRadius = '50%'; // circles

    container.appendChild(shape);
  }
})();




