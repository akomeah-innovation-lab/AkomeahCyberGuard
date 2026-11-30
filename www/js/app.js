const App = {
  pages: {
    home: {
      title: 'Security Dashboard',
      description: 'Your digital security starts here.'
    },
    device: {
      title: 'Device Protection',
      description: 'Learn how to keep your device secure.',
      items: [
        ['Device security', 'Review your device security settings.'],
        ['App permissions', 'Understand which permissions apps request.'],
        ['Software updates', 'Keep your operating system updated.'],
        ['Privacy awareness', 'Learn how to protect personal information.']
      ]
    },
    network: {
      title: 'Network Security',
      description: 'Understand and improve your network safety.',
      items: [
        ['Wi-Fi safety', 'Learn how to identify safer Wi-Fi networks.'],
        ['Network awareness', 'Understand basic network security.'],
        ['Connection privacy', 'Learn about secure connections.'],
        ['Router security', 'Understand router protection settings.']
      ]
    },
    threats: {
      title: 'Threat Intelligence',
      description: 'Understand common digital threats.',
      items: [
        ['Phishing awareness', 'Recognize suspicious messages.'],
        ['Malware awareness', 'Understand malicious software.'],
        ['Online scams', 'Learn to recognize common scams.'],
        ['Password security', 'Learn about stronger authentication.']
      ]
    },
    learning: {
      title: 'Security Learning',
      description: 'Build your cybersecurity knowledge.',
      items: [
        ['Cybersecurity basics', 'Explore essential security concepts.'],
        ['Digital privacy', 'Understand privacy and data protection.'],
        ['Ethical cybersecurity', 'Learn responsible security practices.'],
        ['Security vocabulary', 'Understand common technical terms.']
      ]
    },
    settings: {
      title: 'Settings',
      description: 'Application preferences and information.',
      items: [
        ['About CyberGuard', 'AKOMEAH CYBERGUARD'],
        ['Developer', 'AKOMEAH INNOVATION LAB'],
        ['Version', '1.0.0']
      ]
    }
  },

  open(page) {
    const selected = this.pages[page];
    if (!selected) return;

    const main = document.querySelector('main');
    if (!main) return;

    if (page === 'home') {
      this.showHome(main);
    } else {
      this.showPage(main, selected);
    }

    document.querySelectorAll('[data-page]').forEach(button => {
      button.classList.toggle(
        'active',
        button.dataset.page === page
      );
    });

    window.scrollTo({ top: 0, behavior: 'smooth' });
  },

  showPage(main, page) {
    const items = page.items || [];

    main.innerHTML = `
      <section class="welcome">
        <p class="eyebrow">AKOMEAH CYBERGUARD</p>
        <h2>${page.title}</h2>
        <p class="subtitle">${page.description}</p>
      </section>

      <section class="page-items">
        ${items.map((item, index) => `
          <article class="tool-card">
            <span class="tool-icon">${String(index + 1).padStart(2, '0')}</span>
            <strong>${item[0]}</strong>
            <small>${item[1]}</small>
          </article>
        `).join('')}
      </section>

      <button class="back-button" data-back>
        ← Back to dashboard
      </button>
    `;

    main.querySelector('[data-back]').addEventListener('click', () => {
      this.open('home');
    });
  },

  showHome(main) {
    main.innerHTML = this.homeHTML;
    this.attachHomeEvents();
  },

  attachHomeEvents() {
    document.querySelectorAll('.tool-card[data-page]').forEach(button => {
      button.addEventListener('click', () => {
        this.open(button.dataset.page);
      });
    });
  },

  homeHTML: document.querySelector('main').innerHTML,

  init() {
    document.querySelectorAll('.nav-item').forEach(button => {
      button.addEventListener('click', () => {
        this.open(button.dataset.page);
      });
    });

    this.attachHomeEvents();
  }
};

document.addEventListener('DOMContentLoaded', () => App.init());
