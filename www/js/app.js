const App = {
  currentPage: 'home',
  textSize: 'standard',

  quizzes: {
    0: [
      {
        question: 'What is the main goal of cybersecurity?',
        options: ['Protect devices, accounts and information', 'Make devices look attractive', 'Increase screen brightness', 'Delete all applications'],
        answer: 0,
        explanation: 'Cybersecurity protects devices, networks, accounts and information from digital threats.'
      },
      {
        question: 'Why are software updates important?',
        options: ['They remove every file', 'They can fix security weaknesses', 'They stop all internet access', 'They share your password'],
        answer: 1,
        explanation: 'Updates often include important security fixes and improvements.'
      },
      {
        question: 'What should you do with an unexpected suspicious link?',
        options: ['Open it immediately', 'Forward it to everyone', 'Verify the sender before opening it', 'Enter your password'],
        answer: 2,
        explanation: 'Check unexpected links carefully and avoid opening suspicious ones.'
      },
      {
        question: 'What does multi-factor authentication provide?',
        options: ['An extra identity verification step', 'A faster internet connection', 'More phone storage', 'A new email address'],
        answer: 0,
        explanation: 'Multi-factor authentication adds another verification step to help protect an account.'
      }
    ],
    1: [
      {
        question: 'What does digital privacy concern?',
        options: ['Screen brightness', 'How personal information is collected and shared', 'Phone colour', 'Battery temperature'],
        answer: 1,
        explanation: 'Digital privacy is about managing how personal information is collected, used and shared.'
      },
      {
        question: 'Which information should you keep secret?',
        options: ['A public news article', 'A favourite colour', 'Your password and verification codes', 'A public weather report'],
        answer: 2,
        explanation: 'Never share passwords or one-time verification codes with other people.'
      },
      {
        question: 'What do privacy settings help you control?',
        options: ['Who can see certain personal information', 'The weather', 'Your phone battery size', 'Internet cables'],
        answer: 0,
        explanation: 'Privacy settings help you manage who can access or view information on an account or service.'
      },
      {
        question: 'An app requests access to your location. What should you do?',
        options: ['Always allow it', 'Check whether the permission is necessary', 'Share your password too', 'Disable your device security'],
        answer: 1,
        explanation: 'Review app permissions and allow only access that is needed for the app to work.'
      }
    ],
    2: [
      {
        question: 'When is cybersecurity testing ethical?',
        options: ['Whenever you want', 'When you have proper authorization', 'When nobody is watching', 'When a system looks interesting'],
        answer: 1,
        explanation: 'Security testing must be performed with permission from the system owner.'
      },
      {
        question: 'What does the scope of an authorized security test define?',
        options: ['The systems and activities permitted', 'The tester’s favourite apps', 'The internet speed', 'The device wallpaper'],
        answer: 0,
        explanation: 'The scope sets clear boundaries for what the tester is allowed to examine.'
      },
      {
        question: 'What should you do after discovering a security weakness?',
        options: ['Publish private information', 'Exploit it without permission', 'Report it responsibly to the owner', 'Ignore all safety rules'],
        answer: 2,
        explanation: 'Responsible reporting helps the owner understand and address the weakness safely.'
      },
      {
        question: 'What should you avoid during an authorized test?',
        options: ['Following the agreed scope', 'Keeping clear notes', 'Respecting privacy', 'Accessing data outside your permission'],
        answer: 3,
        explanation: 'Stay within the agreed authorization and do not access information you are not permitted to see.'
      }
    ],
    3: [
      {
        question: 'What is encryption?',
        options: ['Deleting a device', 'Encoding information to help protect it', 'Increasing screen size', 'Creating a username'],
        answer: 1,
        explanation: 'Encryption transforms information into a protected form that can be read only with the appropriate key.'
      },
      {
        question: 'What does authentication do?',
        options: ['Verifies identity', 'Changes screen colour', 'Measures internet speed', 'Deletes old messages'],
        answer: 0,
        explanation: 'Authentication checks that a person or system is who or what it claims to be.'
      },
      {
        question: 'What is a firewall used for?',
        options: ['Charging a phone', 'Editing photos', 'Filtering network traffic', 'Storing music'],
        answer: 2,
        explanation: 'A firewall monitors and filters network traffic according to security rules.'
      },
      {
        question: 'What is a vulnerability?',
        options: ['A strong password', 'A software update', 'A backup copy', 'A weakness that may affect security'],
        answer: 3,
        explanation: 'A vulnerability is a weakness in a system that could affect its security.'
      }
    ]
  },

  pages: {
    device: {
      title: 'Device Protection',
      description: 'Learn how to keep your device secure.',
      items: [
        {
          title: 'Device security',
          description: 'Review your device security settings.',
          detail: 'Keep your operating system updated. Use a screen lock, install apps from trusted sources, and review your device security settings regularly.'
        },
        {
          title: 'App permissions',
          description: 'Understand which permissions apps request.',
          detail: 'Review camera, microphone, location and contact permissions. Only grant permissions that an app genuinely needs for its purpose.'
        },
        {
          title: 'Software updates',
          description: 'Keep your operating system updated.',
          detail: 'Software updates often include important security fixes. Check your device settings for available Android and app updates.'
        },
        {
          title: 'Privacy awareness',
          description: 'Learn to protect personal information.',
          detail: 'Be careful about sharing personal information online. Review privacy settings and avoid sharing passwords or verification codes.'
        }
      ]
    },

    network: {
      title: 'Network Security',
      description: 'Understand and improve your network safety.',
      items: [
        {
          title: 'Wi-Fi safety',
          description: 'Learn how to identify safer Wi-Fi networks.',
          detail: 'Use trusted Wi-Fi networks. Avoid entering sensitive information on unfamiliar networks. Prefer secure websites using HTTPS.'
        },
        {
          title: 'Network awareness',
          description: 'Understand basic network security.',
          detail: 'Know which network you are connected to. Be cautious of unfamiliar Wi-Fi names and unexpected connection requests.'
        },
        {
          title: 'Connection privacy',
          description: 'Learn about secure connections.',
          detail: 'HTTPS helps protect information exchanged with websites. Check the website address before entering private information.'
        },
        {
          title: 'Router security',
          description: 'Understand router protection settings.',
          detail: 'Use a strong router administrator password, enable WPA2 or WPA3 security where available, and keep router software updated.'
        }
      ]
    },

    threats: {
      title: 'Threat Intelligence',
      description: 'Understand common digital threats.',
      items: [
        {
          title: 'Phishing awareness',
          description: 'Recognize suspicious messages.',
          detail: 'Phishing messages may pretend to come from trusted organizations. Be cautious of urgent requests, unexpected links and requests for passwords.'
        },
        {
          title: 'Malware awareness',
          description: 'Understand malicious software.',
          detail: 'Malware is software designed to cause harm or access information without permission. Avoid unknown downloads and suspicious attachments.'
        },
        {
          title: 'Online scams',
          description: 'Learn to recognize common scams.',
          detail: 'Be cautious of unexpected prizes, unrealistic offers and requests to send money. Verify claims through official sources.'
        },
        {
          title: 'Password security',
          description: 'Learn about stronger authentication.',
          detail: 'Use unique passwords for important accounts. A password manager and multi-factor authentication can improve account security.'
        }
      ]
    },

    learning: {
      title: 'Security Learning',
      description: 'Build your cybersecurity knowledge.',
      items: [
        {
          title: 'Cybersecurity basics',
          description: 'Explore essential security concepts.',
          detail: 'Cybersecurity involves protecting devices, networks, accounts and information from unauthorized access and digital threats.'
        },
        {
          title: 'Digital privacy',
          description: 'Understand privacy and data protection.',
          detail: 'Digital privacy means managing how personal information is collected, used and shared online.'
        },
        {
          title: 'Ethical cybersecurity',
          description: 'Learn responsible security practices.',
          detail: 'Ethical cybersecurity means testing and improving security only with proper authorization. Respect privacy and follow applicable laws.'
        },
        {
          title: 'Security vocabulary',
          description: 'Understand common technical terms.',
          detail: 'Firewall: filters network traffic. Encryption: protects information by encoding it. Authentication: verifies identity. Vulnerability: a weakness that may affect security.'
        }
      ]
    },

    settings: {
      title: 'Settings',
      description: 'Application preferences and information.',
      items: [
        {
          title: 'About CyberGuard',
          description: 'Learn about this application.',
          detail: 'Akomeah CyberGuard is a cybersecurity awareness application designed to help users understand device safety, network security and digital threats.'
        },
        {
          title: 'Developer',
          description: 'AKOMEAH INNOVATION LAB',
          detail: 'Developed by AKOMEAH INNOVATION LAB.'
        },
        {
          title: 'Version',
          description: 'Version 1.0.0',
          detail: 'Akomeah CyberGuard version 1.0.0.'
        }
      ]
    }
  },

  escape(value) {
    return String(value).replace(/[&<>"']/g, char => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    })[char]);
  },

  open(page) {
    if (page !== 'home' && !this.pages[page]) return;

    this.currentPage = page;
    const main = document.querySelector('main');
    if (!main) return;

    if (page === 'home') {
      main.innerHTML = this.homeHTML;
    } else if (page === 'settings') {
      this.showSettings(main);
    } else {
      this.showPage(main, this.pages[page]);
    }

    this.updateNavigation();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  updateNavigation() {
    document.querySelectorAll('.nav-item').forEach(button => {
      button.classList.toggle(
        'active',
        button.dataset.page === this.currentPage
      );
    });
  },

  showPage(main, page) {
    main.innerHTML = `
      <section class="welcome">
        <p class="eyebrow">AKOMEAH CYBERGUARD</p>
        <h2>${this.escape(page.title)}</h2>
        <p class="subtitle">${this.escape(page.description)}</p>
      </section>

      <section class="page-items">
        ${page.items.map((item, index) => `
          <button class="tool-card"
            data-lesson="${this.currentPage}:${index}">
            <span class="tool-icon">${String(index + 1).padStart(2, '0')}</span>
            <strong>${this.escape(item.title)}</strong>
            <small>${this.escape(item.description)}</small>
            <span class="arrow">↗</span>
          </button>
        `).join('')}
      </section>

      <button class="back-button" data-back="home">
        ← Back to dashboard
      </button>
    `;
  },

  showLesson(pageName, index) {
    const page = this.pages[pageName];
    const item = page && page.items[index];
    if (!item) return;

    const main = document.querySelector('main');

    main.innerHTML = `
      <section class="welcome">
        <p class="eyebrow">${this.escape(page.title)}</p>
        <h2>${this.escape(item.title)}</h2>
        <p class="subtitle">${this.escape(item.description)}</p>
      </section>

      <section class="status-card">
        <div class="status-top">
          <span class="status-label">SECURITY KNOWLEDGE</span>
          <span class="status-dot">● LEARN</span>
        </div>
        <div class="shield">✓</div>
        <h3>${this.escape(item.title)}</h3>
        <p>${this.escape(item.detail)}</p>
      </section>

      ${pageName === 'learning' && this.quizzes[index] ? `
        <button class="back-button" data-quiz-start="${pageName}:${index}">
          Start Knowledge Check
        </button>
      ` : ''}
      <button class="back-button" data-back="${pageName}">
        ← Back to ${this.escape(page.title)}
      </button>
    `;

    this.currentPage = pageName;
    this.updateNavigation();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  startQuiz(pageName, index) {
    this.quizState = {
      pageName,
      index,
      questionIndex: 0,
      score: 0,
      answered: false
    };
    this.renderQuiz();
  },

  renderQuiz() {
    const state = this.quizState;
    if (!state) return;

    const questions = this.quizzes[state.index];
    const item = this.pages[state.pageName].items[state.index];
    const main = document.querySelector('main');

    if (state.questionIndex >= questions.length) {
      main.innerHTML = `
        <section class="welcome">
          <p class="eyebrow">KNOWLEDGE CHECK COMPLETE</p>
          <h2>${this.escape(item.title)}</h2>
          <p class="subtitle">Your score: ${state.score} / ${questions.length}</p>
        </section>
        <section class="status-card">
          <div class="shield">✓</div>
          <h3>${state.score === questions.length ? 'Excellent work!' : 'Good effort!'}</h3>
          <p>Review the lesson and try again to improve your score.</p>
        </section>
        <button class="back-button" data-quiz-retry>Try Again</button>
        <button class="back-button" data-quiz-back>Back to Lesson</button>
      `;
    } else {
      const question = questions[state.questionIndex];
      main.innerHTML = `
        <section class="welcome">
          <p class="eyebrow">SECURITY LEARNING · KNOWLEDGE CHECK</p>
          <h2>${this.escape(item.title)}</h2>
          <p class="subtitle">Question ${state.questionIndex + 1} of ${questions.length}</p>
        </section>
        <section class="status-card">
          <h3>${this.escape(question.question)}</h3>
          <div class="page-items">
            ${question.options.map((option, index) => `
              <button class="tool-card" data-quiz-answer="${index}" ${state.answered ? 'disabled' : ''}>
                <strong>${String.fromCharCode(65 + index)}. ${this.escape(option)}</strong>
              </button>
            `).join('')}
          </div>
          ${state.answered ? `
            <p><strong>${state.selectedAnswer === question.answer ? 'Correct!' : 'Not quite.'}</strong></p>
            <p>${this.escape(question.explanation)}</p>
            <button class="back-button" data-quiz-next>Next Question</button>
          ` : ''}
        </section>
        <button class="back-button" data-quiz-back>Back to Lesson</button>
      `;
    }

    this.currentPage = state.pageName;
    this.updateNavigation();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  answerQuiz(answerIndex) {
    const state = this.quizState;
    if (!state || state.answered) return;

    const question = this.quizzes[state.index][state.questionIndex];
    state.selectedAnswer = answerIndex;
    state.answered = true;

    if (answerIndex === question.answer) {
      state.score++;
    }

    this.renderQuiz();
  },

  nextQuizQuestion() {
    if (!this.quizState || !this.quizState.answered) return;

    this.quizState.questionIndex++;
    this.quizState.answered = false;
    this.quizState.selectedAnswer = null;
    this.renderQuiz();
  },

  retryQuiz() {
    if (!this.quizState) return;
    this.startQuiz(this.quizState.pageName, this.quizState.index);
  },

  showSettings(main) {
    const large = this.textSize === 'large';

    main.innerHTML = `
      <section class="welcome">
        <p class="eyebrow">AKOMEAH CYBERGUARD</p>
        <h2>Settings</h2>
        <p class="subtitle">Manage your application preferences.</p>
      </section>

      <section class="page-items">
        <button class="tool-card" data-action="text-size">
          <span class="tool-icon">Aa</span>
          <strong>Text size</strong>
          <small>Current: ${large ? 'Large' : 'Standard'} · Tap to change</small>
        </button>

        ${this.pages.settings.items.map((item, index) => `
          <button class="tool-card" data-lesson="settings:${index}">
            <span class="tool-icon">${index + 1}</span>
            <strong>${this.escape(item.title)}</strong>
            <small>${this.escape(item.description)}</small>
          </button>
        `).join('')}

        <button class="tool-card" data-action="reset">
          <span class="tool-icon">↻</span>
          <strong>Reset preferences</strong>
          <small>Restore standard text size.</small>
        </button>
      </section>

      <button class="back-button" data-back="home">
        ← Back to dashboard
      </button>
    `;
  },

  showProfile() {
    const main = document.querySelector('main');

    main.innerHTML = `
      <section class="welcome">
        <p class="eyebrow">AKOMEAH CYBERGUARD</p>
        <h2>Profile</h2>
        <p class="subtitle">Application information.</p>
      </section>

      <section class="status-card">
        <div class="shield">AG</div>
        <h3>Akomeah CyberGuard</h3>
        <p>Cybersecurity awareness and learning.</p>
        <div class="status-footer">
          <span>Developer</span>
          <strong>AKOMEAH INNOVATION LAB</strong>
        </div>
      </section>

      <button class="back-button" data-back="home">
        ← Back to dashboard
      </button>
    `;

    this.currentPage = 'profile';
    this.updateNavigation();
    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  applyPreferences() {
    document.body.style.fontSize =
      this.textSize === 'large' ? '18px' : '';
  },

  handleAction(action) {
    if (action === 'text-size') {
      this.textSize =
        this.textSize === 'standard' ? 'large' : 'standard';
    }

    if (action === 'reset') {
      this.textSize = 'standard';
    }

    try {
      localStorage.setItem('cyberguard_text_size', this.textSize);
    } catch (error) {
      // Preferences still work for the current session.
    }

    this.applyPreferences();
    this.showSettings(document.querySelector('main'));
  },

  init() {
    const main = document.querySelector('main');
    if (!main) return;

    this.homeHTML = main.innerHTML;

    try {
      this.textSize =
        localStorage.getItem('cyberguard_text_size') || 'standard';
    } catch (error) {
      this.textSize = 'standard';
    }

    this.applyPreferences();

    document.addEventListener('click', event => {
      const startButton = event.target.closest('[data-quiz-start]');
      if (startButton) {
        const [page, index] = startButton.dataset.quizStart.split(':');
        this.startQuiz(page, Number(index));
        return;
      }

      const answerButton = event.target.closest('[data-quiz-answer]');
      if (answerButton) {
        this.answerQuiz(Number(answerButton.dataset.quizAnswer));
        return;
      }

      if (event.target.closest('[data-quiz-next]')) {
        this.nextQuizQuestion();
        return;
      }

      if (event.target.closest('[data-quiz-retry]')) {
        this.retryQuiz();
        return;
      }

      if (event.target.closest('[data-quiz-back]')) {
        if (this.quizState) {
          this.showLesson(this.quizState.pageName, this.quizState.index);
        }
        return;
      }

      const pageButton = event.target.closest('[data-page]');
      if (pageButton) {
        this.open(pageButton.dataset.page);
        return;
      }

      const lessonButton = event.target.closest('[data-lesson]');
      if (lessonButton) {
        const [page, index] = lessonButton.dataset.lesson.split(':');
        this.showLesson(page, Number(index));
        return;
      }

      const backButton = event.target.closest('[data-back]');
      if (backButton) {
        this.open(backButton.dataset.back);
        return;
      }

      const actionButton = event.target.closest('[data-action]');
      if (actionButton) {
        this.handleAction(actionButton.dataset.action);
        return;
      }

      if (event.target.closest('.profile-btn')) {
        this.showProfile();
      }
    });

    this.updateNavigation();
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());
