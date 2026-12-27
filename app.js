(() => {
  const translations = {
    pt: {
      nav_features: 'Funcionalidades',
      nav_plus: 'Minha Fatia+',
      nav_privacy: 'Privacidade',
      nav_terms: 'Termos',
      nav_faq: 'FAQ',
      nav_deletion: 'Exclusão de dados',
      nav_support: 'Suporte',
      hero_pill: 'Offline-first · Sem cadastro · Banco criptografado',
      hero_title: 'Divida contas em até 30 segundos e acompanhe acordos sem perder um centavo.',
      hero_subtitle: 'O Minha Fatia organiza despesas de amigos, casais, viagens e famílias — além de acordos e parcelamentos — com cálculo exato em centavos, 16 moedas, 5 idiomas e privacidade total no seu aparelho.',
      cta_benefits: 'Conhecer benefícios',
      cta_features: 'Ver funcionalidades',
      hero_note: 'Ferramenta local de cálculo e organização financeira para maiores de 18 anos. Não movimenta dinheiro, não realiza Pix nem intermedeia pagamentos.',
      stat_exact: 'Precisão em centavos',
      stat_currencies: 'Moedas',
      stat_languages: 'Idiomas',
      features_title: 'Tudo que você precisa, funcionando offline',
      features_subtitle: 'Projetado para clareza, rapidez e segurança real no uso diário em celulares e tablets Android.',
    },
    en: {
      nav_features: 'Features',
      nav_plus: 'Minha Fatia+',
      nav_privacy: 'Privacy',
      nav_terms: 'Terms',
      nav_faq: 'FAQ',
      nav_deletion: 'Data Deletion',
      nav_support: 'Support',
      hero_pill: 'Offline-first · No sign-up · Encrypted database',
      hero_title: 'Split expenses in 30 seconds and track agreements down to the exact cent.',
      hero_subtitle: 'Minha Fatia organizes shared expenses for friends, couples, trips and families — plus agreements and installments — with deterministic cent precision, 16 currencies, 5 languages and total on-device privacy.',
      cta_benefits: 'Explore benefits',
      cta_features: 'View features',
      hero_note: 'Local financial calculation and organization tool for adults (18+). It does not transfer money or intermediate payments.',
      stat_exact: 'Exact cent precision',
      stat_currencies: 'Currencies',
      stat_languages: 'Languages',
      features_title: 'Everything you need, 100% offline',
      features_subtitle: 'Designed for clarity, speed and security on Android phones and tablets.',
    },
    es: {
      nav_features: 'Funciones',
      nav_plus: 'Minha Fatia+',
      nav_privacy: 'Privacidad',
      nav_terms: 'Términos',
      nav_faq: 'FAQ',
      nav_deletion: 'Eliminación',
      nav_support: 'Soporte',
      hero_pill: 'Offline-first · Sin registro · Base cifrada',
      hero_title: 'Divide gastos en 30 segundos y organiza acuerdos sin perder un centavo.',
      hero_subtitle: 'Minha Fatia organiza gastos compartidos, acuerdos y pagos en cuotas con precisión exacta, 16 monedas, 5 idiomas y privacidad total en tu dispositivo.',
      cta_benefits: 'Conocer beneficios',
      cta_features: 'Ver funciones',
      hero_note: 'Herramienta local de cálculo y organización financiera para mayores de 18 años. No mueve dinero ni intermedia pagos.',
      stat_exact: 'Precisión exacta',
      stat_currencies: 'Monedas',
      stat_languages: 'Idiomas',
      features_title: 'Todo lo que necesitas, 100% sin conexión',
      features_subtitle: 'Diseñado para claridad, rapidez y seguridad en teléfonos y tablets Android.',
    },
    id: {
      nav_features: 'Fitur',
      nav_plus: 'Minha Fatia+',
      nav_privacy: 'Privasi',
      nav_terms: 'Ketentuan',
      nav_faq: 'FAQ',
      nav_deletion: 'Hapus Data',
      nav_support: 'Dukungan',
      hero_pill: 'Offline-first · Tanpa akun · Basis data terenkripsi',
      hero_title: 'Bagi pengeluaran dalam 30 detik dan kelola cicilan secara akurat.',
      hero_subtitle: 'Minha Fatia membantu mengatur pengeluaran bersama serta perjanjian dan cicilan dengan akurasi penuh, 16 mata uang, 5 bahasa, dan privasi penuh di perangkat Anda.',
      cta_benefits: 'Lihat manfaat',
      cta_features: 'Lihat fitur',
      hero_note: 'Alat perhitungan dan pencatatan keuangan lokal untuk usia 18+. Tidak memindahkan uang atau memproses transfer.',
      stat_exact: 'Akurasi penuh',
      stat_currencies: 'Mata uang',
      stat_languages: 'Bahasa',
      features_title: 'Semua yang Anda butuhkan, sepenuhnya offline',
      features_subtitle: 'Dirancang untuk kejelasan, kecepatan, dan keamanan di ponsel serta tablet Android.',
    },
    de: {
      nav_features: 'Funktionen',
      nav_plus: 'Minha Fatia+',
      nav_privacy: 'Datenschutz',
      nav_terms: 'Bedingungen',
      nav_faq: 'FAQ',
      nav_deletion: 'Datenlöschung',
      nav_support: 'Support',
      hero_pill: 'Offline-first · Ohne Konto · Verschlüsselte Datenbank',
      hero_title: 'Teile Ausgaben in 30 Sekunden und verwalte Vereinbarungen centgenau.',
      hero_subtitle: 'Minha Fatia organisiert gemeinsame Ausgaben sowie Ratenzahlungen mit deterministischer Cent-Genauigkeit, 16 Währungen, 5 Sprachen und voller Privatsphäre auf deinem Gerät.',
      cta_benefits: 'Vorteile entdecken',
      cta_features: 'Funktionen ansehen',
      hero_note: 'Lokales Rechen- und Organisationstool für Erwachsene (18+). Führt keine Geldtransfers aus und vermittelt keine Zahlungen.',
      stat_exact: 'Cent-Genauigkeit',
      stat_currencies: 'Währungen',
      stat_languages: 'Sprachen',
      features_title: 'Alles, was du brauchst — komplett offline',
      features_subtitle: 'Entwickelt für Übersicht, Tempo und Sicherheit auf Android-Smartphones und -Tablets.',
    },
  };

  const langSelect = document.getElementById('lang-select');
  const applyLang = (lang) => {
    const dict = translations[lang] || translations.pt;
    document.documentElement.lang = lang === 'pt' ? 'pt-BR' : lang;
    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const key = el.getAttribute('data-i18n');
      if (dict[key]) el.textContent = dict[key];
    });
  };

  if (langSelect) {
    const navLang = (navigator.language || 'pt').slice(0, 2).toLowerCase();
    const initial = translations[navLang] ? navLang : 'pt';
    langSelect.value = initial;
    applyLang(initial);
    langSelect.addEventListener('change', (e) => applyLang(e.target.value));
  }

  const root = document.documentElement;
  const prefersDark = window.matchMedia && window.matchMedia('(prefers-color-scheme: dark)').matches;
  if (prefersDark) root.setAttribute('data-theme', 'dark');
  const themeBtn = document.getElementById('theme-toggle');
  if (themeBtn) {
    themeBtn.addEventListener('click', () => {
      const next = root.getAttribute('data-theme') === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', next);
    });
  }

  const copyBtn = document.getElementById('copy-email');
  if (copyBtn) {
    copyBtn.addEventListener('click', async () => {
      const email = copyBtn.getAttribute('data-email');
      try {
        await navigator.clipboard.writeText(email);
        const old = copyBtn.textContent;
        copyBtn.textContent = 'E-mail copiado!';
        setTimeout(() => { copyBtn.textContent = old; }, 2200);
      } catch (_) {}
    });
  }
})();
