// Dr. Israr Ahmad Website - Main JavaScript Application
// This file contains all application logic, routing, search, and interactive features

// Application Data - Replace this with your actual content
const appData = {
  videos: [
    {
      id: 1,
      title: "Quran Ki Roshni Mein",
      description: "Dr. Israr Ahmad's insights on Quranic guidance for modern life",
      youtube_id: "l5I2nsZU34Q",
      video_url:"https://youtu.be/l5I2nsZU34Q?si=V_wxEWyXSQGSs3lD",
      date: "2024-01-15",
      tags: ["Quran", "Islamic Philosophy", "Guidance"],
      thumbnail: "assets/famous_lecture.jpg"
    },
    {
      id: 2,
      title: "Islamic State and Modern Challenges",
      description: "Discussion on the concept of Islamic state in contemporary world",
      youtube_id: "IsjXIran_MQ",
      video_url:"https://youtu.be/IsjXIran_MQ?si=NeYQaoBWA8jlQc2Y",
      date: "2024-02-20",
      tags: ["Islamic State", "Politics", "Modern Issues"],
      thumbnail: "assets/video2.jpg"
    },
    {
      id: 3,
      title: "Tafseer e Quran - Surah Al-Fatiha",
      description: "Detailed commentary on the opening chapter of the Quran",
      youtube_id: "ky3u4n2TLz4",
      // video_url:"https://youtu.be/ky3u4n2TLz4?si=eu9Vg15ixZy7o2L5",
      date: "2024-03-10",
      tags: ["Tafseer", "Al-Fatiha", "Quranic Commentary"],
      thumbnail: "assets/video3.jpg"
    },
{
      id: 4,
      title: "Islam And Racism, Castism and Sexism",
      description: "Detailed byan on the castism in india or pakistan!",
      youtube_id: "-j3R7I_9qOI",
      video_url:"https://youtu.be/-j3R7I_9qOI?si=Ks-50NLmTGynLBLz",
      date: "2024-03-10",
      tags: ["Tafseer", "Castism", "Sexism"],
      thumbnail: "assets/video4.jpeg"
    }

  ],
  blog_posts: [
    {
      id: 1,
      slug: "islamic-revival-in-modern-times",
      title: "Islamic Revival in Modern Times",
      excerpt: "An analysis of the contemporary Islamic revival movement and its implications for the Muslim world.",
      content: "The Islamic revival movement of the 20th and 21st centuries represents a significant phenomenon in the Muslim world. Dr. Israr Ahmad believed that true Islamic revival must begin with individual spiritual transformation. He emphasized that without genuine taqwa (God-consciousness) and adherence to Islamic principles, political movements alone cannot bring about meaningful change. The revival Dr. Israr Ahmad advocated was comprehensive, encompassing spiritual, intellectual, social, and political dimensions. He argued that Muslims must first understand and internalize the Quranic message before attempting to implement Islamic governance. This approach requires sincere self-reflection, continuous learning, and a commitment to living according to Islamic values in all aspects of life.",
      author: "Dr. Israr Ahmad",
      date: "2024-01-20",
      category: "Islamic Thought",
      tags: ["Revival", "Modern Islam", "Spirituality"]
    },
    {
      id: 2,
      slug: "understanding-quranic-guidance",
      title: "Understanding Quranic Guidance for Daily Life",
      excerpt: "How the Quran provides practical guidance for contemporary Muslim life and decision-making.",
      content: "The Quran is not merely a book of rituals but a comprehensive guide for all aspects of human life. In this article, we explore how Quranic principles can be applied to modern challenges. Dr. Israr Ahmad frequently emphasized that the Quran contains timeless wisdom that remains relevant regardless of historical period or geographical location. The key is to understand the underlying principles rather than merely following superficial interpretations. For instance, the Quranic emphasis on justice applies not only to legal matters but to economic transactions, social relationships, and personal conduct. Similarly, the concept of stewardship (khilafah) on Earth guides our approach to environmental conservation, resource management, and social responsibility. By studying the Quran with sincere intention and proper methodology, Muslims can find guidance for contemporary issues while maintaining authentic Islamic identity.",
      author: "Dr. Israr Ahmad",
      date: "2024-02-15",
      category: "Quranic Studies",
      tags: ["Quran", "Guidance", "Daily Life"]
    }
  ],
  masail: [
    {
      id: 1,
      question: "What is the Islamic position on modern banking and interest?",
      answer: "Islam prohibits riba (interest/usury) in all its forms. Modern banking systems are largely based on interest, which creates significant challenges for Muslims. Dr. Israr Ahmad advocated for the development of Islamic banking alternatives and emphasized the importance of avoiding interest-based transactions wherever possible. He believed that Muslims should work towards establishing economic systems that align with Islamic principles while finding practical solutions for current financial needs. This includes supporting Islamic banks, avoiding unnecessary loans, and seeking halal investment opportunities. The ultimate goal should be the establishment of a truly Islamic economic system based on justice and mutual benefit rather than exploitation through interest.",
      category: "Finance",
      tags: ["Banking", "Interest", "Riba", "Islamic Finance"]
    },
    {
      id: 2,
      question: "How should Muslims approach education in secular institutions?",
      answer: "Education is highly valued in Islam, and Muslims should pursue knowledge while maintaining their Islamic identity and values. Dr. Israr Ahmad believed that Muslims should excel in all fields of knowledge but always view learning through the lens of Islamic worldview and maintain their spiritual connection. He encouraged Muslims to study secular subjects as a means of serving the ummah and contributing to human knowledge, while being careful not to compromise their faith. Students should seek knowledge with the intention of using it for the betterment of society and in accordance with Islamic principles. It is important to develop critical thinking skills to distinguish between beneficial knowledge and ideas that contradict Islamic teachings.",
      category: "Education",
      tags: ["Education", "Knowledge", "Islamic Values"]
    },
    {
      id: 3,
      question: "What is the role of women in an Islamic society according to Dr. Israr Ahmad?",
      answer: "Dr. Israr Ahmad emphasized that Islam honors women and assigns them crucial roles in society, particularly in education and character building of the next generation. He believed that women's primary responsibility is in the domestic sphere, but this does not diminish their importance or value in Islamic society. According to his understanding, women play a fundamental role in shaping the moral and spiritual foundation of the Muslim community through their influence on family life. He advocated for women's education and intellectual development, viewing knowledgeable mothers as essential for raising righteous children. While acknowledging women's capabilities in various fields, he maintained that their most significant contribution to society comes through their role as wives and mothers, which he considered a noble and essential responsibility.",
      category: "Social Issues",
      tags: ["Women", "Society", "Islamic Values", "Family"]
    }
  ],
  takrir: [
    {
      id: 1,
      topic: "Khilafat Ka Qayam",
      topic_english: "Establishment of Caliphate",
      date: "1995-03-15",
      summary: "A comprehensive discussion on the concept and importance of establishing the Islamic Caliphate in modern times.",
      summary_english: "A comprehensive discussion on the concept and importance of establishing the Islamic Caliphate in modern times.",
      full_text: "خلافت کا قیام اسلامی نظام کی بحالی کے لیے انتہائی اہم ہے۔ ڈاکٹر اسرار احمد کا ماننا تھا کہ خلافت کا نظام ہی اسلامی تعلیمات کو مکمل طور پر نافذ کر سکتا ہے۔ آپ نے اس موضوع پر تفصیل سے روشنی ڈالی اور مسلمانوں کو اس کی طرف بلایا۔ خلافت صرف ایک سیاسی نظام نہیں بلکہ ایک مکمل دینی، سماجی، اور اخلاقی ڈھانچہ ہے جو قرآن و سنت کی بنیاد پر استوار ہوتا ہے۔ اس نظام میں عدل، انصاف، اور اللہ کی خوشنودی کا حصول بنیادی مقاصد ہیں۔",
      full_text_english: "The establishment of the Caliphate is crucial for the restoration of the Islamic system. Dr. Israr Ahmad believed that only the Caliphate system can fully implement Islamic teachings. He elaborated extensively on this topic and called Muslims towards this goal. The Caliphate is not merely a political system but a complete religious, social, and moral framework based on the Quran and Sunnah. In this system, justice, fairness, and seeking Allah's pleasure are fundamental objectives. Dr. Israr Ahmad emphasized that the modern nation-state system is incompatible with Islamic governance, and Muslims must work towards re-establishing the Caliphate as ordained by Allah and demonstrated by the Prophet Muhammad and the rightly-guided Caliphs.",
      tags: ["Khilafat", "Islamic State", "Political Islam", "Islamic System"]
    },
    {
      id: 2,
      topic: "Quran Ki Dawat",
      topic_english: "The Call of the Quran",
      date: "1998-07-22",
      summary: "تفصیلی تجزیہ قرآن کی دعوت کے حوالے سے اور اس کے اصل مقصد کی وضاحت۔",
      summary_english: "Detailed analysis regarding the call of the Quran and explanation of its true purpose.",
      full_text: "قرآن مجید کی بنیادی دعوت توحید، رسالت، اور آخرت کے عقائد کی طرف ہے۔ ڈاکٹر اسرار احمد نے اس بات پر زور دیا کہ قرآن کا اصل مقصد انسانیت کی ہدایت ہے، نہ کہ محض تلاوت۔ قرآن کی تعلیمات پر عمل کرنا ہر مسلمان کی ذمہ داری ہے۔ قرآن ایک مکمل دستور حیات ہے جو زندگی کے ہر شعبے میں رہنمائی فراہم کرتا ہے۔ اس کی دعوت صرف انفرادی اصلاح تک محدود نہیں بلکہ پوری انسانیت کی فلاح اور بہتری کے لیے ہے۔",
      full_text_english: "The fundamental call of the Holy Quran is towards the beliefs of Tawheed (Oneness of God), Prophethood, and the Hereafter. Dr. Israr Ahmad emphasized that the true purpose of the Quran is guidance for humanity, not merely recitation. Acting upon the teachings of the Quran is the responsibility of every Muslim. The Quran is a complete constitution for life that provides guidance in every sphere of existence. Its call is not limited to individual reform but extends to the welfare and betterment of all humanity. Dr. Israr Ahmad stressed that Muslims must understand the Quran's message in its entirety and work to implement its teachings both in their personal lives and in society at large. This requires serious study, sincere reflection, and committed action.",
      tags: ["Quran", "Dawat", "Islamic Message", "Guidance"]
    }
  ],
  timeline: [
    {
      year: "1932",
      title: "Birth",
      description: "Israr Ahmad was born on 26 April 1932 into a Ranghar Muslim Rajput family in Hisar, Punjab (in present-day Haryana, India).His ancestral roots lie in the Muzaffarnagar district (in present-day Uttar Pradesh, India) but following the 1857 war of independence his grandfather's properties were confiscated so the family moved to Hisar.His father was a civil servant in the British government who relocated his family from Hisar to Montgomery, now Sahiwal, Punjab Province of Pakistan."
    },
    {
      year: "1950",
      title: "Medical Education",
      description: "Enrolled in King Edward Medical College, Lahore, for medical studies. Despite his inclination towards Islamic scholarship, he pursued medical education at his family's insistence."
    },
    {
      year: "1954",
      title: "Graduation",
      description: "Graduated with MBBS degree and briefly practiced medicine. However, his heart was always drawn towards Islamic scholarship and da'wah work."
    },
    {
      year: "1956",
      title: "Jamaat-e-Islami",
      description: "Joined Jamaat-e-Islami Pakistan and became actively involved in Islamic movements. He was inspired by the work of Maulana Maududi and became a dedicated member."
    },
    {
      year: "1971",
      title: "Left Jamaat-e-Islami",
      description: "Parted ways with Jamaat-e-Islami due to ideological differences regarding the methodology of Islamic revolution and the approach to political involvement."
    },
    {
      year: "1975",
      title: "Founded Tanzeem-e-Islami",
      description: "Established Tanzeem-e-Islami as a movement for Islamic revival based on his understanding of the Quranic methodology for establishing Islamic society."
    },
    {
      year: "1995",
      title: "Bayan ul Quran",
      description: "Completed his famous Urdu translation and commentary of the Quran titled 'Bayan ul Quran', which became one of his most significant scholarly contributions."
    },
    {
      year: "2010",
      title: "Passed Away",
      description: "Died on April 14, 2010, in Lahore, Pakistan, leaving behind a rich legacy of Islamic scholarship, numerous books, lectures, and a dedicated following committed to his vision of Islamic revival."
    }
  ],
  gallery: [
    {
      id: 1,
      src: "assets/video2.jpg",
      alt: "Dr. Israr Ahmad delivering a lecture",
      caption: "Dr. Israr Ahmad during one of his famous lectures"
    },
    {
      id: 2,
      src: "assets/famous_lecture.jpg",
      alt: "Dr. Israr Ahmad with books",
      caption: "Dr. Israr Ahmad with his published works"
    },
    {
      id: 3,
      src: "assets/israr_sahab_early.jpg",
      alt: "Young Dr. Israr Ahmad",
      caption: "Dr. Israr Ahmad in his early years"
    },
    {
      id: 4,
      src: "assets/israr_sahab_public.jpeg",
      alt: "Dr. Israr Ahmad at event",
      caption: "Dr. Israr Ahmad at a public gathering"
    }
  ]
};

// Application State
let currentSection = 'home';
let currentBlogPost = null;
let currentTakrir = null;
let filteredVideos = [...appData.videos];
let filteredBlogPosts = [...appData.blog_posts];
let filteredTakrir = [...appData.takrir];

// Initialize Application
document.addEventListener('DOMContentLoaded', function() {
  console.log('Application initializing...');
  setupRouter();
  setupEventListeners();
  loadTheme();
  hideLoading();
  
  // Handle initial route
  setTimeout(handleRoute, 100);
});

// Setup Router and render content
function setupRouter() {
  // Initialize filter options
  populateFilterOptions();
  
  // Render initial content
  renderTimeline();
  renderGallery();
  renderVideos();
  renderBlogPosts();
  renderMasail();
  renderTakrir();
  loadPendingQuestions();
  
  console.log('Router setup complete');
}

// Setup Event Listeners
function setupEventListeners() {
  console.log('Setting up event listeners...');
  
  // Mobile navigation toggle
  const navToggle = document.querySelector('.nav__toggle');
  if (navToggle) {
    navToggle.addEventListener('click', toggleMobileNav);
  }
  
  // Theme toggle
  const themeToggle = document.getElementById('theme-toggle');
  if (themeToggle) {
    themeToggle.addEventListener('click', toggleTheme);
  }
  
  // Navigation links
  const navLinks = document.querySelectorAll('.nav__link');
  navLinks.forEach(link => {
    link.addEventListener('click', handleNavClick);
  });
  
  // Watch latest video button
  const watchLatestBtn = document.getElementById('watch-latest-btn');
  if (watchLatestBtn) {
    watchLatestBtn.addEventListener('click', () => {
      if (appData.videos.length > 0) {
        openVideoModal(appData.videos[0]);
      }
    });
  }
  
  // Search and filter inputs
  const videoSearch = document.getElementById('video-search');
  if (videoSearch) {
    videoSearch.addEventListener('input', filterVideos);
  }
  
  const videoTagFilter = document.getElementById('video-tag-filter');
  if (videoTagFilter) {
    videoTagFilter.addEventListener('change', filterVideos);
  }
  
  const blogSearch = document.getElementById('blog-search');
  if (blogSearch) {
    blogSearch.addEventListener('input', filterBlogPosts);
  }
  
  const blogCategoryFilter = document.getElementById('blog-category-filter');
  if (blogCategoryFilter) {
    blogCategoryFilter.addEventListener('change', filterBlogPosts);
  }
  
  const takrirSearch = document.getElementById('takrir-search');
  if (takrirSearch) {
    takrirSearch.addEventListener('input', filterTakrir);
  }
  
  const takrirTagFilter = document.getElementById('takrir-tag-filter');
  if (takrirTagFilter) {
    takrirTagFilter.addEventListener('change', filterTakrir);
  }
  
  // Modal close handlers
  setupModalHandlers();
  
  // Form handlers
  const questionForm = document.getElementById('question-form');
  if (questionForm) {
    questionForm.addEventListener('submit', handleQuestionSubmit);
  }
  
  // Window events
  window.addEventListener('hashchange', handleRoute);
  window.addEventListener('keydown', handleKeyboardNavigation);
}

// Mobile Navigation Toggle
function toggleMobileNav() {
  const navToggle = document.querySelector('.nav__toggle');
  const navMenu = document.querySelector('.nav__menu');
  
  if (navToggle && navMenu) {
    const isExpanded = navToggle.getAttribute('aria-expanded') === 'true';
    navToggle.setAttribute('aria-expanded', !isExpanded);
    navMenu.classList.toggle('open');
  }
}

// Theme Toggle
function toggleTheme() {
  console.log('Theme toggle clicked');
  const currentTheme = document.documentElement.getAttribute('data-color-scheme') || 
                      (window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
  const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
  
  document.documentElement.setAttribute('data-color-scheme', newTheme);
  localStorage.setItem('theme', newTheme);
  
  // Update theme toggle icon
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle?.querySelector('.theme-toggle__icon');
  if (themeIcon) {
    themeIcon.textContent = newTheme === 'dark' ? '☀️' : '🌙';
  }
  
  console.log(`Theme changed to: ${newTheme}`);
}

// Load saved theme
function loadTheme() {
  const savedTheme = localStorage.getItem('theme');
  const themeToggle = document.getElementById('theme-toggle');
  const themeIcon = themeToggle?.querySelector('.theme-toggle__icon');
  
  if (savedTheme) {
    document.documentElement.setAttribute('data-color-scheme', savedTheme);
    if (themeIcon) {
      themeIcon.textContent = savedTheme === 'dark' ? '☀️' : '🌙';
    }
  } else {
    // Set default based on system preference
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    if (themeIcon) {
      themeIcon.textContent = prefersDark ? '☀️' : '🌙';
    }
  }
}

// Handle Navigation
function handleNavClick(e) {
  e.preventDefault();
  const section = e.target.getAttribute('data-section');
  console.log('Navigation clicked:', section);
  
  if (section) {
    if (section === 'home') {
      window.location.hash = '/';
    } else {
      window.location.hash = `/${section}`;
    }
  }
}

// Handle Route Changes
function handleRoute() {
  const hash = window.location.hash.slice(1) || '/';
  const [section, ...params] = hash.split('/').filter(Boolean);
  
  console.log('Route changed:', hash, 'Section:', section);
  
  // Close mobile nav
  const navToggle = document.querySelector('.nav__toggle');
  const navMenu = document.querySelector('.nav__menu');
  if (navToggle && navMenu) {
    navToggle.setAttribute('aria-expanded', 'false');
    navMenu.classList.remove('open');
  }
  
  // Update active section
  currentSection = section || 'home';
  
  // Show appropriate section
  showSection(currentSection);
  
  // Handle specific routes
  if (currentSection === 'blog' && params.length > 0) {
    showBlogPost(params[0]);
  } else if (currentSection === 'blog') {
    showBlogListing();
  }
  
  // Update active navigation link
  updateActiveNavLink();
}

// Show Section
function showSection(sectionName) {
  console.log('Showing section:', sectionName);
  
  const sections = document.querySelectorAll('.section');
  sections.forEach(section => {
    if (section.id === sectionName) {
      section.classList.remove('hidden');
      console.log(`Showed section: ${sectionName}`);
    } else {
      section.classList.add('hidden');
    }
  });
  
  // Update page title
  updatePageTitle(sectionName);
}

// Update Page Title
function updatePageTitle(section) {
  const titles = {
    home: 'Dr. Israr Ahmad - Distinguished Islamic Scholar',
    about: 'About - Dr. Israr Ahmad',
    videos: 'Videos - Dr. Israr Ahmad',
    blog: 'Blog - Dr. Israr Ahmad',
    masail: 'Masail - Dr. Israr Ahmad',
    takrir: 'Takrir - Dr. Israr Ahmad',
    contact: 'Contact - Dr. Israr Ahmad'
  };
  
  document.title = titles[section] || titles.home;
}

// Update Active Navigation Link
function updateActiveNavLink() {
  const navLinks = document.querySelectorAll('.nav__link');
  navLinks.forEach(link => {
    const section = link.getAttribute('data-section');
    if (section === currentSection) {
      link.classList.add('active');
    } else {
      link.classList.remove('active');
    }
  });
}

// Hide Loading Screen
function hideLoading() {
  setTimeout(() => {
    const loadingOverlay = document.getElementById('loading');
    if (loadingOverlay) {
      loadingOverlay.classList.add('hidden');
    }
  }, 500);
}

// Populate Filter Options
function populateFilterOptions() {
  // Video tags
  const videoTags = [...new Set(appData.videos.flatMap(video => video.tags))];
  const videoTagFilter = document.getElementById('video-tag-filter');
  if (videoTagFilter) {
    videoTags.forEach(tag => {
      const option = document.createElement('option');
      option.value = tag;
      option.textContent = tag;
      videoTagFilter.appendChild(option);
    });
  }
  
  // Blog categories
  const blogCategories = [...new Set(appData.blog_posts.map(post => post.category))];
  const blogCategoryFilter = document.getElementById('blog-category-filter');
  if (blogCategoryFilter) {
    blogCategories.forEach(category => {
      const option = document.createElement('option');
      option.value = category;
      option.textContent = category;
      blogCategoryFilter.appendChild(option);
    });
  }
  
  // Takrir tags
  const takrirTags = [...new Set(appData.takrir.flatMap(takrir => takrir.tags))];
  const takrirTagFilter = document.getElementById('takrir-tag-filter');
  if (takrirTagFilter) {
    takrirTags.forEach(tag => {
      const option = document.createElement('option');
      option.value = tag;
      option.textContent = tag;
      takrirTagFilter.appendChild(option);
    });
  }
}

// Timeline Rendering
function renderTimeline() {
  const timeline = document.querySelector('.timeline');
  if (!timeline) return;
  
  timeline.innerHTML = appData.timeline.map((item, index) => `
    <div class="timeline__item" role="tab" aria-expanded="false" tabindex="0" data-index="${index}">
      <div class="timeline__header">
        <div class="timeline__year">${item.year}</div>
        <h3 class="timeline__title">${item.title}</h3>
        <button class="timeline__toggle" aria-label="Expand timeline item">▼</button>
      </div>
      <div class="timeline__content">
        <p>${item.description}</p>
      </div>
    </div>
  `).join('');
  
  // Add event listeners
  timeline.addEventListener('click', handleTimelineClick);
  timeline.addEventListener('keydown', handleTimelineKeydown);
}

// Timeline Event Handlers
function handleTimelineClick(e) {
  const item = e.target.closest('.timeline__item');
  const header = e.target.closest('.timeline__header');
  
  if (item && header) {
    toggleTimelineItem(item);
  }
}

function handleTimelineKeydown(e) {
  if (e.key === 'Enter' || e.key === ' ') {
    const item = e.target.closest('.timeline__item');
    if (item) {
      e.preventDefault();
      toggleTimelineItem(item);
    }
  }
}

function toggleTimelineItem(item) {
  const isExpanded = item.getAttribute('aria-expanded') === 'true';
  item.setAttribute('aria-expanded', !isExpanded);
}

// Gallery Rendering
function renderGallery() {
  const photoGallery = document.getElementById("photo-gallery");
  if (!photoGallery) return;
  
  photoGallery.innerHTML = appData.gallery.map((item, index) => `
    <div class="gallery__item" data-index="${index}">
      <div class="gallery__placeholder"style="background-image: url('${item.src}');">
      </div>
      <div class="gallery__caption">${item.caption}</div>
    </div>
  `).join('');
  
}

// YEH FUNCTION APNE APP.JS MEIN ADD KAREIN

function handleGalleryClick(event) {
  // Sabse pehle, Lightbox ke saare elements ko get karein
  const lightbox = document.getElementById('lightbox');
  const lightboxImg = document.getElementById('lightbox-img');
  const lightboxCaption = document.getElementById('lightbox-caption');
  const closeBtn = document.querySelector('.lightbox-close');

  // Check karein ki click image ke placeholder par hua hai ya nahi
  const placeholder = event.target.closest('.gallery__placeholder');

  if (placeholder) {
    // Clicked image ka index nikalein
    const item = placeholder.closest('.gallery__item');
    const index = item.dataset.index;
    
    // appData se image ka path aur caption nikalein
    const imageData = appData.gallery[index];
    
    // Lightbox mein image aur caption set karein
    lightboxImg.src = imageData.src;
    lightboxCaption.innerHTML = imageData.caption;
    
    // Lightbox ko dikhayein
    lightbox.style.display = 'block';
  }

  // Close button par click karne par lightbox ko hide karein
  closeBtn.onclick = function() {
    lightbox.style.display = 'none';
  }

  // Lightbox ke bahar click karne par bhi use hide karein
  lightbox.onclick = function(e) {
    if (e.target === lightbox) { // Sirf background par click hone par
      lightbox.style.display = 'none';
    }
  }
}


// Video Rendering and Filtering
function renderVideos() {
  const videosGrid = document.getElementById('videos-grid');
  if (!videosGrid) return;
  
  videosGrid.innerHTML = filteredVideos.map(video => `
    <div class="video-card">
      <div class="video-card__thumbnail" data-video-id="${video.id}" style="background-image: url('${video.thumbnail}');">
        <button class="video-card__play" aria-label="Play video">▶</button>
      </div>
      <div class="video-card__content">
        <h3 class="video-card__title">${video.title}</h3>
        <p class="video-card__description">${video.description}</p>
        <div class="video-card__meta">
          <span class="video-card__date">${formatDate(video.date)}</span>
        </div>
        <div class="video-card__tags">
          ${video.tags.map(tag => `<span class="video-tag">${tag}</span>`).join('')}
        </div>
        <button class="btn btn--primary video-watch-btn" data-video-id="${video.id}">
          Watch Now
        </button>
      </div>
    </div>
  `).join('');
  
  // Add click handlers for video thumbnails and buttons
  videosGrid.addEventListener('click', handleVideoClick);
}

function handleVideoClick(e) {
  const thumbnail = e.target.closest('.video-card__thumbnail');
  const watchBtn = e.target.closest('.video-watch-btn');
  
  let videoId = null;
  
  if (thumbnail) {
    videoId = parseInt(thumbnail.getAttribute('data-video-id'));
  } else if (watchBtn) {
    videoId = parseInt(watchBtn.getAttribute('data-video-id'));
  }
  
  if (videoId) {
    const video = appData.videos.find(v => v.id === videoId);
    if (video) {
      openVideoModal(video);
    }
  }
}

function filterVideos() {
  const videoSearch = document.getElementById('video-search');
  const videoTagFilter = document.getElementById('video-tag-filter');
  
  const searchTerm = videoSearch?.value.toLowerCase() || '';
  const selectedTag = videoTagFilter?.value || '';
  
  filteredVideos = appData.videos.filter(video => {
    const matchesSearch = video.title.toLowerCase().includes(searchTerm) ||
                         video.description.toLowerCase().includes(searchTerm);
    const matchesTag = !selectedTag || video.tags.includes(selectedTag);
    
    return matchesSearch && matchesTag;
  });
  
  renderVideos();
}

// Blog Rendering and Filtering
function renderBlogPosts() {
  const blogListing = document.getElementById('blog-listing');
  if (!blogListing) return;
  
  blogListing.innerHTML = filteredBlogPosts.map(post => `
    <div class="blog-card">
      <h3 class="blog-card__title">
        <a href="#/blog/${post.slug}" class="blog-post-link" data-slug="${post.slug}">${post.title}</a>
      </h3>
      <div class="blog-card__meta">
        <span class="blog-card__category">${post.category}</span>
        <span class="blog-card__date">${formatDate(post.date)}</span>
      </div>
      <p class="blog-card__excerpt">${post.excerpt}</p>
      <a href="#/blog/${post.slug}" class="btn btn--primary blog-post-link" data-slug="${post.slug}">Read More</a>
    </div>
  `).join('');
  
  // Add click handlers for blog post links
  blogListing.addEventListener('click', handleBlogLinkClick);
}

function handleBlogLinkClick(e) {
  const link = e.target.closest('.blog-post-link');
  if (link) {
    e.preventDefault();
    const slug = link.getAttribute('data-slug');
    window.location.hash = `/blog/${slug}`;
  }
}

function filterBlogPosts() {
  const blogSearch = document.getElementById('blog-search');
  const blogCategoryFilter = document.getElementById('blog-category-filter');
  
  const searchTerm = blogSearch?.value.toLowerCase() || '';
  const selectedCategory = blogCategoryFilter?.value || '';
  
  filteredBlogPosts = appData.blog_posts.filter(post => {
    const matchesSearch = post.title.toLowerCase().includes(searchTerm) ||
                         post.excerpt.toLowerCase().includes(searchTerm) ||
                         post.content.toLowerCase().includes(searchTerm);
    const matchesCategory = !selectedCategory || post.category === selectedCategory;
    
    return matchesSearch && matchesCategory;
  });
  
  renderBlogPosts();
}

function showBlogListing() {
  const blogListing = document.getElementById('blog-listing');
  const blogPost = document.getElementById('blog-post');
  
  if (blogListing && blogPost) {
    blogListing.classList.remove('hidden');
    blogPost.classList.add('hidden');
  }
}

function showBlogPost(slug) {
  const post = appData.blog_posts.find(p => p.slug === slug);
  const blogPost = document.getElementById('blog-post');
  const blogListing = document.getElementById('blog-listing');
  
  if (!post || !blogPost) return;
  
  blogPost.innerHTML = `
    <div class="blog-post">
      <div class="blog-post__header">
        <h1 class="blog-post__title">${post.title}</h1>
        <div class="blog-post__meta">
          <span class="blog-post__category">${post.category}</span>
          <span class="blog-post__author">by ${post.author}</span>
          <span class="blog-post__date">${formatDate(post.date)}</span>
        </div>
      </div>
      <div class="blog-post__content">
        ${post.content.split('\n').map(p => `<p>${p}</p>`).join('')}
      </div>
      <div class="blog-post__actions">
        <button class="btn btn--outline" onclick="window.location.hash='/blog'">← Back to Blog</button>
        <button class="btn btn--secondary" onclick="sharePost('${post.title}', '${post.slug}')">Share</button>
      </div>
    </div>
  `;
  
  if (blogListing) {
    blogListing.classList.add('hidden');
  }
  blogPost.classList.remove('hidden');
}

// Masail Rendering and Form Handling
function renderMasail() {
  const masailItems = document.getElementById('masail-items');
  if (!masailItems) return;
  
  masailItems.innerHTML = appData.masail.map((item, index) => `
    <div class="masail-item" aria-expanded="false" data-index="${index}">
      <div class="masail-item__header">
        <h3 class="masail-item__question">${item.question}</h3>
        <button class="masail-item__toggle" aria-label="Toggle answer">▼</button>
      </div>
      <div class="masail-item__content">
        <p class="masail-item__answer">${item.answer}</p>
        <div class="masail-item__tags">
          ${item.tags.map(tag => `<span class="masail-tag">${tag}</span>`).join('')}
        </div>
      </div>
    </div>
  `).join('');
  
  // Add event listeners
  masailItems.addEventListener('click', handleMasailClick);
}

function handleMasailClick(e) {
  const header = e.target.closest('.masail-item__header');
  if (header) {
    const item = header.closest('.masail-item');
    const isExpanded = item.getAttribute('aria-expanded') === 'true';
    item.setAttribute('aria-expanded', !isExpanded);
  }
}

function handleQuestionSubmit(e) {
  e.preventDefault();
  
  const questionInput = document.getElementById('question-input');
  const categorySelect = document.getElementById('question-category');
  
  if (!questionInput || !categorySelect) return;
  
  const question = questionInput.value.trim();
  const category = categorySelect.value;
  
  if (!question || !category) return;
  
  const newQuestion = {
    id: Date.now(),
    question: question,
    category: category,
    date: new Date().toISOString().split('T')[0]
  };
  
  // Save to localStorage
  const pendingQuestions = JSON.parse(localStorage.getItem('pendingQuestions') || '[]');
  pendingQuestions.push(newQuestion);
  localStorage.setItem('pendingQuestions', JSON.stringify(pendingQuestions));
  
  // Clear form
  questionInput.value = '';
  categorySelect.value = '';
  
  // Refresh pending questions display
  loadPendingQuestions();
  
  // Show success message
  alert('Your question has been submitted and saved locally. In a real application, this would be sent to a server.');
}

function loadPendingQuestions() {
  const pendingQuestionsList = document.getElementById('pending-questions-list');
  if (!pendingQuestionsList) return;
  
  const pendingQuestions = JSON.parse(localStorage.getItem('pendingQuestions') || '[]');
  
  if (pendingQuestions.length === 0) {
    pendingQuestionsList.innerHTML = '<p style="color: var(--color-text-secondary);">No pending questions.</p>';
    return;
  }
  
  pendingQuestionsList.innerHTML = pendingQuestions.map(question => `
    <div class="pending-question">
      <div class="pending-question__header" style="display: flex; justify-content: space-between; align-items: center;">
        <span class="pending-question__category">${question.category}</span>
        <button class="pending-question__remove" onclick="removePendingQuestion(${question.id})">
          Remove
        </button>
      </div>
      <p class="pending-question__text">${question.question}</p>
      <small class="pending-question__date">Submitted: ${formatDate(question.date)}</small>
    </div>
  `).join('');
}

function removePendingQuestion(id) {
  let pendingQuestions = JSON.parse(localStorage.getItem('pendingQuestions') || '[]');
  pendingQuestions = pendingQuestions.filter(q => q.id !== id);
  localStorage.setItem('pendingQuestions', JSON.stringify(pendingQuestions));
  loadPendingQuestions();
}

// Takrir Rendering and Management
function renderTakrir() {
  const takrirList = document.getElementById('takrir-list');
  if (!takrirList) return;
  
  takrirList.innerHTML = filteredTakrir.map(takrir => `
    <div class="takrir-item ${currentTakrir && currentTakrir.id === takrir.id ? 'active' : ''}">
      <button class="takrir-item__button" onclick="selectTakrir(${takrir.id})">
        <div class="takrir-item__title">${takrir.topic}</div>
        <div class="takrir-item__title" style="font-size: 0.9em; opacity: 0.8;">${takrir.topic_english}</div>
        <div class="takrir-item__date">${formatDate(takrir.date)}</div>
      </button>
    </div>
  `).join('');
}

function filterTakrir() {
  const takrirSearch = document.getElementById('takrir-search');
  const takrirTagFilter = document.getElementById('takrir-tag-filter');
  
  const searchTerm = takrirSearch?.value.toLowerCase() || '';
  const selectedTag = takrirTagFilter?.value || '';
  
  filteredTakrir = appData.takrir.filter(takrir => {
    const matchesSearch = takrir.topic.toLowerCase().includes(searchTerm) ||
                         takrir.topic_english.toLowerCase().includes(searchTerm) ||
                         takrir.summary.toLowerCase().includes(searchTerm) ||
                         takrir.summary_english.toLowerCase().includes(searchTerm);
    const matchesTag = !selectedTag || takrir.tags.includes(selectedTag);
    
    return matchesSearch && matchesTag;
  });
  
  renderTakrir();
}

function selectTakrir(id) {
  const takrir = appData.takrir.find(t => t.id === id);
  const takrirDisplay = document.getElementById('takrir-display');
  
  if (!takrir || !takrirDisplay) return;
  
  currentTakrir = takrir;
  
  takrirDisplay.innerHTML = `
    <div class="takrir-display__header">
      <h2 class="takrir-display__title">${takrir.topic}</h2>
      <h3 class="takrir-display__title-english">${takrir.topic_english}</h3>
      <div class="takrir-display__meta">Date: ${formatDate(takrir.date)}</div>
      <div class="takrir-display__summary">
        <strong>Summary:</strong> ${takrir.summary}
        <br><br>
        <em>${takrir.summary_english}</em>
      </div>
    </div>
    <div class="takrir-display__content">
      <div>${takrir.full_text}</div>
      <div class="takrir-display__content-english">${takrir.full_text_english}</div>
    </div>
    <div class="takrir-display__actions">
      <button class="btn btn--primary" onclick="copyTakrirText()">Copy Text</button>
      <button class="btn btn--secondary" onclick="downloadTakrirPDF()">Download PDF</button>
      <button class="btn btn--outline" onclick="printTakrir()">Print</button>
    </div>
    <div class="takrir-display__tags">
      ${takrir.tags.map(tag => `<span class="takrir-tag">${tag}</span>`).join('')}
    </div>
  `;
  
  // Update active state
  renderTakrir();
}

function copyTakrirText() {
  if (!currentTakrir) return;
  
  const text = `${currentTakrir.topic} / ${currentTakrir.topic_english}
Date: ${formatDate(currentTakrir.date)}

${currentTakrir.full_text}

${currentTakrir.full_text_english}`;
  
  navigator.clipboard.writeText(text).then(() => {
    alert('Text copied to clipboard!');
  }).catch(() => {
    // Fallback for older browsers
    const textArea = document.createElement('textarea');
    textArea.value = text;
    document.body.appendChild(textArea);
    textArea.select();
    document.execCommand('copy');
    document.body.removeChild(textArea);
    alert('Text copied to clipboard!');
  });
}

function downloadTakrirPDF() {
  if (!currentTakrir) {
    alert('Please select a takrir first.');
    return;
  }
  
  if (typeof window.jspdf === 'undefined') {
    alert('PDF functionality requires jsPDF library. Please check if the CDN is loaded.');
    return;
  }
  
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  
  // Add content to PDF
  doc.setFontSize(18);
  doc.text(currentTakrir.topic_english, 20, 30);
  doc.setFontSize(14);
  doc.text(`Date: ${formatDate(currentTakrir.date)}`, 20, 45);
  
  doc.setFontSize(12);
  doc.text('Summary:', 20, 65);
  const summaryLines = doc.splitTextToSize(currentTakrir.summary_english, 170);
  doc.text(summaryLines, 20, 75);
  
  doc.text('Content:', 20, 75 + (summaryLines.length * 5) + 15);
  const contentLines = doc.splitTextToSize(currentTakrir.full_text_english, 170);
  doc.text(contentLines, 20, 75 + (summaryLines.length * 5) + 25);
  
  doc.save(`${currentTakrir.topic_english.replace(/[^a-z0-9]/gi, '_').toLowerCase()}.pdf`);
}

function printTakrir() {
  window.print();
}

// Modal Management
function setupModalHandlers() {
  // Video modal
  const videoModal = document.getElementById('video-modal');
  if (videoModal) {
    videoModal.addEventListener('click', handleModalClick);
    
    const closeBtn = videoModal.querySelector('.modal__close');
    if (closeBtn) {
      closeBtn.addEventListener('click', closeVideoModal);
    }
  }
  
  // Lightbox
  const lightbox = document.getElementById('lightbox');
  if (lightbox) {
    lightbox.addEventListener('click', handleLightboxClick);
    
    const closeBtn = lightbox.querySelector('.lightbox__close');
    if (closeBtn) {
      closeBtn.addEventListener('click', closeLightbox);
    }
    
    const prevBtn = document.getElementById('lightbox-prev');
    const nextBtn = document.getElementById('lightbox-next');
    if (prevBtn) prevBtn.addEventListener('click', previousImage);
    if (nextBtn) nextBtn.addEventListener('click', nextImage);
  }
}

function handleModalClick(e) {
  if (e.target.classList.contains('modal__overlay')) {
    closeVideoModal();
  }
}

function handleLightboxClick(e) {
  if (e.target.classList.contains('lightbox__overlay')) {
    closeLightbox();
  }
}

function openVideoModal(video) {
  const videoModal = document.getElementById('video-modal');
  const videoPlayer = document.getElementById('video-player');
  
  if (!videoModal || !videoPlayer) return;
  
  videoPlayer.innerHTML = `
    <iframe 
      src="https://www.youtube.com/embed/${video.youtube_id}?autoplay=1" 
      frameborder="0" 
      allowfullscreen
      allow="autoplay; encrypted-media"
    ></iframe>
  `;
  
  const modalTitle = videoModal.querySelector('.modal__title');
  if (modalTitle) {
    modalTitle.textContent = video.title;
  }
  
  videoModal.classList.remove('hidden');
  videoModal.setAttribute('aria-hidden', 'false');
  
  // Focus management
  const closeButton = videoModal.querySelector('.modal__close');
  if (closeButton) {
    closeButton.focus();
  }
}

function closeVideoModal() {
  const videoModal = document.getElementById('video-modal');
  const videoPlayer = document.getElementById('video-player');
  
  if (!videoModal || !videoPlayer) return;
  
  videoModal.classList.add('hidden');
  videoModal.setAttribute('aria-hidden', 'true');
  videoPlayer.innerHTML = '';
}

let currentLightboxIndex = 0;

function openLightbox(index) {
  const lightbox = document.getElementById('lightbox');
  const lightboxImage = document.getElementById('lightbox-image');
  const lightboxCaption = document.getElementById('lightbox-caption');
  
  if (!lightbox || !appData.gallery[index]) return;
  
  currentLightboxIndex = index;
  const item = appData.gallery[index];
  
  lightboxImage.src = assets/video3-thumb.jpg;
  lightboxImage.alt = item.alt;
  lightboxCaption.textContent = item.caption;
  
  // For demo purposes, show placeholder
  lightboxImage.style.display = 'none';
  const existingPlaceholder = lightboxImage.nextElementSibling;
  if (existingPlaceholder && existingPlaceholder.classList.contains('lightbox-placeholder')) {
    existingPlaceholder.remove();
  }
  
  const placeholder = document.createElement('div');
  placeholder.className = 'lightbox-placeholder';
  placeholder.style.cssText = `
    width: 400px; height: 300px; background: var(--color-bg-2); 
    border-radius: var(--radius-base); display: flex; align-items: center; 
    justify-content: center; color: var(--color-text-secondary);
    font-size: 18px;
  `;

  placeholder.textContent = `Gallery Image ${index + 1}`;
  lightboxImage.parentNode.insertBefore(placeholder, lightboxImage.nextSibling);
  
  lightbox.classList.remove('hidden');
  lightbox.setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  const lightbox = document.getElementById('lightbox');
  if (!lightbox) return;
  
  lightbox.classList.add('hidden');
  lightbox.setAttribute('aria-hidden', 'true');
}

function previousImage() {
  const prevIndex = currentLightboxIndex > 0 ? currentLightboxIndex - 1 : appData.gallery.length - 1;
  openLightbox(prevIndex);
}

function nextImage() {
  const nextIndex = currentLightboxIndex < appData.gallery.length - 1 ? currentLightboxIndex + 1 : 0;
  openLightbox(nextIndex);
}

// Keyboard Navigation
function handleKeyboardNavigation(e) {
  // Escape key closes modals
  if (e.key === 'Escape') {
    const videoModal = document.getElementById('video-modal');
    const lightbox = document.getElementById('lightbox');
    
    if (videoModal && !videoModal.classList.contains('hidden')) {
      closeVideoModal();
    }
    if (lightbox && !lightbox.classList.contains('hidden')) {
      closeLightbox();
    }
  }
  
  // Arrow keys for lightbox navigation
  const lightbox = document.getElementById('lightbox');
  if (lightbox && !lightbox.classList.contains('hidden')) {
    if (e.key === 'ArrowLeft') {
      e.preventDefault();
      previousImage();
    }
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      nextImage();
    }
  }
}

// Close mobile nav when clicking outside
document.addEventListener('click', function(e) {
  const navToggle = document.querySelector('.nav__toggle');
  const navMenu = document.querySelector('.nav__menu');
  
  if (navToggle && navMenu && !navToggle.contains(e.target) && !navMenu.contains(e.target)) {
    navToggle.setAttribute('aria-expanded', 'false');
    navMenu.classList.remove('open');
  }
});

// Utility Functions
function formatDate(dateString) {
  return new Date(dateString).toLocaleDateString('en-US', {
    year: 'numeric',
    month: 'long',
    day: 'numeric'
  });
}

function sharePost(title, slug) {
  const url = `${window.location.origin}${window.location.pathname}#/blog/${slug}`;
  
  if (navigator.share) {
    navigator.share({
      title: title,
      url: url
    });
  } else {
    // Fallback: copy URL to clipboard
    navigator.clipboard.writeText(url).then(() => {
      alert('Post URL copied to clipboard!');
    }).catch(() => {
      alert(`Share this post: ${url}`);
    });
  }
}

// Global function exports for inline handlers
window.openVideoModal = openVideoModal;
window.selectTakrir = selectTakrir;
window.copyTakrirText = copyTakrirText;
window.downloadTakrirPDF = downloadTakrirPDF;
window.printTakrir = printTakrir;
window.sharePost = sharePost;
window.removePendingQuestion = removePendingQuestion;