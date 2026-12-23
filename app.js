
// ==================================================
// QUOTEKIT v0.13.0
// COMPLETE CLOUD APPLICATION
// ==================================================


// ==================================================
// 1. SUPABASE CONFIGURATION
// ==================================================

const SUPABASE_URL =
  "https://ghjolzjjakznicwofocj.supabase.co";

const SUPABASE_PUBLISHABLE_KEY =
  "sb_publishable_AxRF11lspp8fSS-f-pClxQ_8OvAChYg";

let supabaseClient = null;

if (window.supabase?.createClient) {
  supabaseClient = window.supabase.createClient(
    SUPABASE_URL,
    SUPABASE_PUBLISHABLE_KEY
  );
}


// ==================================================
// 2. TRANSLATIONS
// ==================================================

const translations = {

  en: {
    create: "Create quote",
    saved: "Saved quotes",
    settings: "Company settings",

    title: "Create a quote",
    subtitle: "Build professional price estimates.",
    savedSubtitle: "Manage your saved quotations.",
    settingsSubtitle: "Configure your business information.",

    customer: "Customer information",
    customerName: "Customer name",
    customerEmail: "Email",
    customerPhone: "Phone",

    details: "Quote details",
    quoteNumber: "Quote number",
    currency: "Currency",
    date: "Date",
    validUntil: "Valid until",
    status: "Status",
    template: "Document template",

    templateClassic: "Classic",
    templateModern: "Modern",
    templateMinimal: "Minimal",

    items: "Products and services",
    addItem: "Add item",
    description: "Description",
    quantity: "Quantity",
    price: "Unit price",
    total: "Total",

    calculation: "Tax and discount",
    discount: "Discount",
    discountType: "Discount type",
    percent: "Percentage",
    fixed: "Fixed amount",
    vat: "VAT (%)",

    subtotal: "Subtotal",
    discountAmount: "Discount",
    taxable: "Taxable amount",
    vatAmount: "VAT",
    grandTotal: "Grand total",

    payment: "Payment terms",
    notes: "Additional notes",
    preview: "Live preview",

    company: "YOUR COMPANY",
    quote: "PRICE QUOTE",
    customerLabel: "CUSTOMER",
    emailLabel: "Email",
    phoneLabel: "Phone",
    dateLabel: "Date",
    validUntilLabel: "Valid until",
    numberLabel: "Quote number",
    paymentLabel: "Payment terms",
    notesLabel: "Notes",

    save: "Save quote",
    update: "Update quote",
    newQuote: "New quote",
    print: "Download PDF / Print",
    load: "Open",
    delete: "Delete",
    duplicate: "Duplicate",

    saveSuccess: "Quote saved successfully!",
    updateSuccess: "Quote updated successfully!",
    emptyCustomer: "Customer",
    emptyDescription: "Item description",
    emptyQuotes: "No saved quotes yet.",
    noSearchResults: "No matching quotes found.",
    confirmDelete: "Delete this quote?",
    noItems: "Add products or services to get started.",
    duplicateNumber: "This quote number is already being used.",

    statusDraft: "Draft",
    statusSent: "Sent",
    statusAccepted: "Accepted",
    statusRejected: "Rejected",

    statTotal: "Total quotes",
    quoteStatusOverview: "Quote status overview",
    statAccepted: "Accepted",
    statValue: "Accepted value",
    searchPlaceholder: "Search quotes...",

    companySettings: "Company profile",
    companyDescription:
      "Add your business information. It will appear on your quotes.",
    companyName: "Company name",
    companyEmail: "Company email",
    companyPhone: "Company phone",
    companyAddress: "Company address",
    companyLogo: "Company logo",
    companyColor: "Company brand color",

    logoPreview: "Logo preview",
    noLogo: "No logo",
    saveProfile: "Save company profile",
    profileSaved: "Company profile saved!",

    logoError: "Could not load this image. Try another image.",
    profileError: "Could not save your profile.",

    paymentPlaceholder: "Payment due within 14 days...",
    notesPlaceholder: "Additional information...",
    documentFooter: "Generated with QuoteKit",

    backupTitle: "Data backup",
    backupDescription: "Export or restore your quotations.",
    exportBackup: "Export backup",
    importBackup: "Restore backup from JSON",
    backupExported: "Backup downloaded!",
    backupImportSuccess: "Backup restored successfully!",
    backupConfirm: "Import and merge this backup?",
    backupError: "Invalid or unsupported backup file.",
    storageError: "Could not save data. Browser storage may be full.",
    draftSaved: "Draft saved automatically",
    confirmNewDraft: "Start a new quote? Your current unsaved draft will be replaced.",
    importBackupError: "Could not import the backup.",

    authLoginTitle: "Welcome back",
    authRegisterTitle: "Create your account",
    authLoginSubtitle: "Sign in to manage your business quotations.",
    authRegisterSubtitle: "Create an account to save your quotations in the cloud.",
    authLoginTab: "Sign in",
    authRegisterTab: "Create account",
    authEmail: "Email address",
    authPassword: "Password",
    authLoginButton: "Sign in",
    authForgotPassword: "Forgot password?", authResetEmailSent: "If an account exists for this email, a password reset link has been sent.", authResetPrompt: "Enter your new password (at least 8 characters):", authResetSuccess: "Your password has been updated. You can now sign in.",
    authRegisterButton: "Create account",
    authOffline: "Continue without an account",
    authCheckEmail: "Registration successful. Check your email to confirm your account.",
    authSuccess: "Signed in successfully.",
    authWeakPassword: "Use a password with at least 8 characters.",
    authConfigError: "Supabase SDK unavailable. Check your internet connection.",
    cloudConnecting: "Connecting...",
    cloudSyncing: "Syncing...",
    cloudOnline: "Cloud connected",
    cloudOffline: "Offline",
    cloudWarning: "Cloud sync issue",
    logout: "Sign out",
    localSaved: "Saved locally. Cloud sync failed.",

    invalidDiscount: "Enter a valid discount.",
    monthlyActivity: "Monthly activity",
    monthlyActivityDescription: "Quotes created and accepted over the last 6 months",
    lastSixMonths: "Last 6 months",
    allQuotes: "All quotes",
    acceptedQuotes: "Accepted",
    analyticsLoading: "No quote activity in this period.",
    invalidVat: "Enter a VAT rate between 0 and 100.",
    companyRegistration: "Registration number",
    companyVat: "VAT number",
    bankName: "Bank name",
    bankAccount: "IBAN / Account number",
    bankSwift: "SWIFT / BIC",
    signatureTitle: "Signatures",
    companySignature: "For the company",
    customerSignature: "Customer acceptance",
    signatureDate: "Date"
  },


  ru: {
    create: "Создать предложение",
    saved: "Сохранённые предложения",
    settings: "Настройки компании",

    title: "Создать предложение",
    subtitle: "Создавайте профессиональные сметы.",
    savedSubtitle: "Управляйте сохранёнными предложениями.",
    settingsSubtitle: "Настройте информацию о компании.",

    customer: "Информация о клиенте",
    customerName: "Имя клиента",
    customerEmail: "Электронная почта",
    customerPhone: "Телефон",

    details: "Детали предложения",
    quoteNumber: "Номер предложения",
    currency: "Валюта",
    date: "Дата",
    validUntil: "Действительно до",
    status: "Статус",
    template: "Шаблон документа",

    templateClassic: "Классический",
    templateModern: "Современный",
    templateMinimal: "Минималистичный",

    items: "Товары и услуги",
    addItem: "Добавить позицию",
    description: "Описание",
    quantity: "Количество",
    price: "Цена за единицу",
    total: "Итого",

    calculation: "Налог и скидка",
    discount: "Скидка",
    discountType: "Тип скидки",
    percent: "Процент",
    fixed: "Фиксированная сумма",
    vat: "НДС (%)",

    subtotal: "Промежуточный итог",
    discountAmount: "Скидка",
    taxable: "Сумма до НДС",
    vatAmount: "НДС",
    grandTotal: "Итоговая сумма",

    payment: "Условия оплаты",
    notes: "Дополнительные заметки",
    preview: "Предпросмотр",

    company: "ВАША КОМПАНИЯ",
    quote: "ЦЕНОВОЕ ПРЕДЛОЖЕНИЕ",
    customerLabel: "КЛИЕНТ",
    emailLabel: "Почта",
    phoneLabel: "Телефон",
    dateLabel: "Дата",
    validUntilLabel: "Действительно до",
    numberLabel: "Номер предложения",
    paymentLabel: "Условия оплаты",
    notesLabel: "Заметки",

    save: "Сохранить предложение",
    update: "Обновить предложение",
    newQuote: "Новое предложение",
    print: "Скачать PDF / Печать",
    load: "Открыть",
    delete: "Удалить",
    duplicate: "Дублировать",

    saveSuccess: "Предложение успешно сохранено!",
    updateSuccess: "Предложение успешно обновлено!",
    emptyCustomer: "Клиент",
    emptyDescription: "Описание позиции",
    emptyQuotes: "Пока нет сохранённых предложений.",
    noSearchResults: "Подходящих предложений не найдено.",
    confirmDelete: "Удалить это предложение?",
    noItems: "Добавьте товары или услуги.",
    duplicateNumber: "Этот номер предложения уже используется.",

    statusDraft: "Черновик",
    statusSent: "Отправлено",
    statusAccepted: "Принято",
    statusRejected: "Отклонено",

    statTotal: "Всего предложений",
    quoteStatusOverview: "Статусы предложений",
    statAccepted: "Принято",
    statValue: "Сумма принятых",
    searchPlaceholder: "Поиск предложений...",

    companySettings: "Профиль компании",
    companyDescription:
      "Добавьте информацию о компании. Она появится в предложениях.",
    companyName: "Название компании",
    companyEmail: "Электронная почта компании",
    companyPhone: "Телефон компании",
    companyAddress: "Адрес компании",
    companyLogo: "Логотип компании",
    companyColor: "Фирменный цвет компании",

    logoPreview: "Предпросмотр логотипа",
    noLogo: "Нет логотипа",
    saveProfile: "Сохранить профиль компании",
    profileSaved: "Профиль компании сохранён!",

    logoError: "Не удалось загрузить изображение. Попробуйте другое.",
    profileError: "Не удалось сохранить профиль.",

    paymentPlaceholder: "Оплата в течение 14 дней...",
    notesPlaceholder: "Дополнительная информация...",
    documentFooter: "Создано с помощью QuoteKit",

    backupTitle: "Резервное копирование",
    backupDescription: "Экспортируйте или восстановите предложения.",
    exportBackup: "Экспортировать резервную копию",
    importBackup: "Восстановить из JSON",
    backupExported: "Резервная копия скачана!",
    backupImportSuccess: "Резервная копия успешно восстановлена!",
    backupConfirm: "Импортировать и объединить эту резервную копию?",
    backupError: "Неверный или неподдерживаемый файл резервной копии.",
    storageError: "Не удалось сохранить данные. Возможно, нет места в браузере.",
    draftSaved: "Черновик сохранён автоматически",
    confirmNewDraft: "Создать новое предложение? Текущий несохранённый черновик будет заменён.",
    importBackupError: "Не удалось импортировать резервную копию.",

    authLoginTitle: "С возвращением",
    authRegisterTitle: "Создать аккаунт",
    authLoginSubtitle: "Войдите, чтобы управлять предложениями.",
    authRegisterSubtitle: "Создайте аккаунт для облачного хранения предложений.",
    authLoginTab: "Войти",
    authRegisterTab: "Регистрация",
    authEmail: "Электронная почта",
    authPassword: "Пароль",
    authLoginButton: "Войти",
    authForgotPassword: "Забыли пароль?", authResetEmailSent: "Если аккаунт с таким Email существует, ссылка для сброса пароля отправлена.", authResetPrompt: "Введите новый пароль (не менее 8 символов):", authResetSuccess: "Пароль обновлён. Теперь можете войти.",
    authRegisterButton: "Создать аккаунт",
    authOffline: "Продолжить без аккаунта",
    authCheckEmail: "Регистрация успешна. Проверьте почту и подтвердите аккаунт.",
    authSuccess: "Вы успешно вошли.",
    authWeakPassword: "Используйте пароль длиной не менее 8 символов.",
    authConfigError: "Не удалось загрузить Supabase SDK. Проверьте интернет.",
    cloudConnecting: "Подключение...",
    cloudSyncing: "Синхронизация...",
    cloudOnline: "Облако подключено",
    cloudOffline: "Офлайн",
    cloudWarning: "Ошибка синхронизации",
    logout: "Выйти",
    localSaved: "Сохранено локально. Синхронизация с облаком не удалась.",

    invalidDiscount: "Введите корректную скидку.",
    monthlyActivity: "Активность по месяцам",
    monthlyActivityDescription: "Созданные и принятые предложения за последние 6 месяцев",
    lastSixMonths: "Последние 6 месяцев",
    allQuotes: "Все предложения",
    acceptedQuotes: "Принятые",
    analyticsLoading: "За этот период предложений нет.",
    invalidVat: "Введите ставку НДС от 0 до 100.",
    companyRegistration: "Регистрационный номер",
    companyVat: "Номер НДС",
    bankName: "Название банка",
    bankAccount: "IBAN / номер счёта",
    bankSwift: "SWIFT / BIC",
    signatureTitle: "Подписи",
    companySignature: "От имени компании",
    customerSignature: "Согласие клиента",
    signatureDate: "Дата"
  },


  lv: {
    create: "Izveidot piedāvājumu",
    saved: "Saglabātie piedāvājumi",
    settings: "Uzņēmuma iestatījumi",

    title: "Izveidot piedāvājumu",
    subtitle: "Veidojiet profesionālas tāmes.",
    savedSubtitle: "Pārvaldiet saglabātos piedāvājumus.",
    settingsSubtitle: "Iestatiet uzņēmuma informāciju.",

    customer: "Klienta informācija",
    customerName: "Klienta vārds",
    customerEmail: "E-pasts",
    customerPhone: "Tālrunis",

    details: "Piedāvājuma informācija",
    quoteNumber: "Piedāvājuma numurs",
    currency: "Valūta",
    date: "Datums",
    validUntil: "Derīgs līdz",
    status: "Statuss",
    template: "Dokumenta veidne",

    templateClassic: "Klasisks",
    templateModern: "Moderns",
    templateMinimal: "Minimālistisks",

    items: "Preces un pakalpojumi",
    addItem: "Pievienot pozīciju",
    description: "Apraksts",
    quantity: "Daudzums",
    price: "Vienības cena",
    total: "Kopā",

    calculation: "Nodoklis un atlaide",
    discount: "Atlaide",
    discountType: "Atlaides veids",
    percent: "Procenti",
    fixed: "Fiksēta summa",
    vat: "PVN (%)",

    subtotal: "Starpsumma",
    discountAmount: "Atlaide",
    taxable: "Summa pirms PVN",
    vatAmount: "PVN",
    grandTotal: "Kopējā summa",

    payment: "Apmaksas nosacījumi",
    notes: "Papildu piezīmes",
    preview: "Priekšskatījums",

    company: "JŪSU UZŅĒMUMS",
    quote: "CENAS PIEDĀVĀJUMS",
    customerLabel: "KLIENTS",
    emailLabel: "E-pasts",
    phoneLabel: "Tālrunis",
    dateLabel: "Datums",
    validUntilLabel: "Derīgs līdz",
    numberLabel: "Piedāvājuma numurs",
    paymentLabel: "Apmaksas nosacījumi",
    notesLabel: "Piezīmes",

    save: "Saglabāt piedāvājumu",
    update: "Atjaunināt piedāvājumu",
    newQuote: "Jauns piedāvājums",
    print: "Lejupielādēt PDF / Drukāt",
    load: "Atvērt",
    delete: "Dzēst",
    duplicate: "Dublēt",

    saveSuccess: "Piedāvājums veiksmīgi saglabāts!",
    updateSuccess: "Piedāvājums veiksmīgi atjaunināts!",
    emptyCustomer: "Klients",
    emptyDescription: "Pozīcijas apraksts",
    emptyQuotes: "Nav saglabātu piedāvājumu.",
    noSearchResults: "Piedāvājumi nav atrasti.",
    confirmDelete: "Dzēst šo piedāvājumu?",
    noItems: "Pievienojiet preces vai pakalpojumus.",
    duplicateNumber: "Šis piedāvājuma numurs jau tiek izmantots.",

    statusDraft: "Melnraksts",
    statusSent: "Nosūtīts",
    statusAccepted: "Pieņemts",
    statusRejected: "Noraidīts",

    statTotal: "Kopējais piedāvājumu skaits",
    quoteStatusOverview: "Piedāvājumu statusi",
    statAccepted: "Pieņemti",
    statValue: "Pieņemto vērtība",
    searchPlaceholder: "Meklēt piedāvājumus...",

    companySettings: "Uzņēmuma profils",
    companyDescription:
      "Pievienojiet uzņēmuma informāciju. Tā būs redzama piedāvājumos.",
    companyName: "Uzņēmuma nosaukums",
    companyEmail: "Uzņēmuma e-pasts",
    companyPhone: "Uzņēmuma tālrunis",
    companyAddress: "Uzņēmuma adrese",
    companyLogo: "Uzņēmuma logotips",
    companyColor: "Uzņēmuma zīmola krāsa",

    logoPreview: "Logotipa priekšskatījums",
    noLogo: "Nav logotipa",
    saveProfile: "Saglabāt uzņēmuma profilu",
    profileSaved: "Uzņēmuma profils saglabāts!",

    logoError: "Neizdevās ielādēt attēlu. Izmēģiniet citu.",
    profileError: "Neizdevās saglabāt profilu.",

    paymentPlaceholder: "Apmaksa jāveic 14 dienu laikā...",
    notesPlaceholder: "Papildu informācija...",
    documentFooter: "Izveidots ar QuoteKit",

    backupTitle: "Datu dublēšana",
    backupDescription: "Eksportējiet vai atjaunojiet piedāvājumus.",
    exportBackup: "Eksportēt rezerves kopiju",
    importBackup: "Atjaunot no JSON faila",
    backupExported: "Rezerves kopija lejupielādēta!",
    backupImportSuccess: "Rezerves kopija veiksmīgi atjaunota!",
    backupConfirm: "Importēt un apvienot šo rezerves kopiju?",
    backupError: "Nederīgs vai neatbalstīts rezerves kopijas fails.",
    storageError: "Neizdevās saglabāt datus. Pārlūkprogrammā var nebūt vietas.",
    draftSaved: "Melnraksts saglabāts automātiski",
    confirmNewDraft: "Izveidot jaunu piedāvājumu? Pašreizējais nesaglabātais melnraksts tiks aizstāts.",
    importBackupError: "Neizdevās importēt rezerves kopiju.",

    authLoginTitle: "Laipni lūdzam atpakaļ",
    authRegisterTitle: "Izveidot kontu",
    authLoginSubtitle: "Pierakstieties, lai pārvaldītu piedāvājumus.",
    authRegisterSubtitle: "Izveidojiet kontu piedāvājumu glabāšanai mākonī.",
    authLoginTab: "Pieteikties",
    authRegisterTab: "Reģistrēties",
    authEmail: "E-pasta adrese",
    authPassword: "Parole",
    authLoginButton: "Pieteikties",
    authForgotPassword: "Aizmirsāt paroli?", authResetEmailSent: "Ja konts ar šo e-pastu eksistē, paroles atjaunošanas saite ir nosūtīta.", authResetPrompt: "Ievadiet jauno paroli (vismaz 8 rakstzīmes):", authResetSuccess: "Parole ir atjaunināta. Tagad varat pieteikties.",
    authRegisterButton: "Izveidot kontu",
    authOffline: "Turpināt bez konta",
    authCheckEmail: "Reģistrācija veiksmīga. Apstipriniet kontu savā e-pastā.",
    authSuccess: "Pieteikšanās veiksmīga.",
    authWeakPassword: "Izmantojiet paroli ar vismaz 8 rakstzīmēm.",
    authConfigError: "Supabase SDK nav pieejams. Pārbaudiet internetu.",
    cloudConnecting: "Savienojas...",
    cloudSyncing: "Sinhronizē...",
    cloudOnline: "Mākonis savienots",
    cloudOffline: "Bezsaistē",
    cloudWarning: "Sinhronizācijas kļūda",
    logout: "Izrakstīties",
    localSaved: "Saglabāts lokāli. Sinhronizācija neizdevās.",

    invalidDiscount: "Ievadiet derīgu atlaidi.",
    invalidVat: "Ievadiet PVN likmi no 0 līdz 100.",
    companyRegistration: "Reģistrācijas numurs",
    companyVat: "PVN maksātāja numurs",
    bankName: "Bankas nosaukums",
    bankAccount: "IBAN / konta numurs",
    bankSwift: "SWIFT / BIC",
    signatureTitle: "Paraksti",
    companySignature: "Uzņēmuma vārdā",
    customerSignature: "Klienta piekrišana",
    signatureDate: "Datums"
  }

};


// ==================================================
// 3. CONSTANTS AND STATE
// ==================================================

const STORAGE_KEY = "quotekit_quotes_v02";
const PROFILE_KEY = "quotekit_company_profile_v03";
const MIGRATION_KEY = "quotekit_cloud_v06_migration_done";

const DEFAULT_COLOR = "#7667f5";

const VALID_STATUSES = [
  "draft",
  "sent",
  "accepted",
  "rejected"
];

const VALID_TEMPLATES = [
  "classic",
  "modern",
  "minimal"
];

let currentLanguage = "en";
let currentSection = "create";

let currentUser = null;
let offlineMode = false;
let appInitialized = false;
let handledCloudUserId = null;

let editingQuoteId = null;
let items = [];
let savedQuotes = [];

let companyProfile = createEmptyProfile();
let activeCompanyProfile = null;
let pendingLogo = null;

const $ = id => document.getElementById(id);


// ==================================================
// 4. GENERAL HELPERS
// ==================================================

function createEmptyProfile() {
  return {
    name: "",
    email: "",
    phone: "",
    address: "",
    registrationNumber: "",
    vatNumber: "",
    bankName: "",
    bankAccount: "",
    bankSwift: "",
    logo: "",
    color: DEFAULT_COLOR
  };
}


function translate(key) {
  return translations[currentLanguage]?.[key] || key;
}


function uniqueId() {
  if (window.crypto?.randomUUID) {
    return window.crypto.randomUUID();
  }

  if (window.crypto?.getRandomValues) {
    const bytes = new Uint8Array(16);
    window.crypto.getRandomValues(bytes);

    bytes[6] = (bytes[6] & 0x0f) | 0x40;
    bytes[8] = (bytes[8] & 0x3f) | 0x80;

    const hex = Array.from(bytes, byte =>
      byte.toString(16).padStart(2, "0")
    ).join("");

    return [
      hex.slice(0, 8),
      hex.slice(8, 12),
      hex.slice(12, 16),
      hex.slice(16, 20),
      hex.slice(20)
    ].join("-");
  }

  throw new Error("Secure random UUID generation is unavailable.");
}


function isUuid(value) {
  return /^[0-9a-f]{8}-[0-9a-f]{4}-[1-8][0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}$/i
    .test(String(value || ""));
}


function escapeHTML(value) {
  return String(value ?? "").replace(/[&<>"']/g, char => ({
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#039;"
  })[char]);
}


function safeColor(value) {
  return /^#[0-9a-fA-F]{6}$/.test(String(value))
    ? value
    : DEFAULT_COLOR;
}


function safeStatus(value) {
  return VALID_STATUSES.includes(value) ? value : "draft";
}


function safeTemplate(value) {
  return VALID_TEMPLATES.includes(value) ? value : "classic";
}


function localDate() {
  const now = new Date();

  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, "0");
  const day = String(now.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
}


function formatDate(value) {
  if (!value) return "—";

  const parts = String(value).split("-");

  if (parts.length !== 3) {
    return escapeHTML(value);
  }

  const date = new Date(
    Number(parts[0]),
    Number(parts[1]) - 1,
    Number(parts[2])
  );

  const locale = currentLanguage === "lv"
    ? "lv-LV"
    : currentLanguage === "ru"
      ? "ru-RU"
      : "en-GB";

  return new Intl.DateTimeFormat(locale).format(date);
}


function formatMoney(value, currency = "EUR") {
  const amount = Number(value) || 0;

  const locale = currentLanguage === "lv"
    ? "lv-LV"
    : currentLanguage === "ru"
      ? "ru-RU"
      : "en-US";

  try {
    return new Intl.NumberFormat(locale, {
      style: "currency",
      currency
    }).format(amount);

  } catch {
    return amount.toFixed(2) + " " + currency;
  }
}


function formatRate(value) {
  const locale = currentLanguage === "lv"
    ? "lv-LV"
    : currentLanguage === "ru"
      ? "ru-RU"
      : "en-US";

  return Number(value || 0).toLocaleString(locale, {
    maximumFractionDigits: 2
  });
}


function getQuoteTotal(quote) {
  return Number(
    quote.total ??
    quote.totals?.total ??
    0
  ) || 0;
}


function getStatusLabel(status) {
  const keys = {
    draft: "statusDraft",
    sent: "statusSent",
    accepted: "statusAccepted",
    rejected: "statusRejected"
  };

  return translate(keys[safeStatus(status)]);
}


function getNextQuoteNumber() {
  let maximum = 0;

  savedQuotes.forEach(quote => {
    const match = String(quote.quoteNumber || "")
      .match(/^QK-(\d+)$/);

    if (match) {
      maximum = Math.max(maximum, Number(match[1]));
    }
  });

  return "QK-" + String(maximum + 1).padStart(4, "0");
}


function isQuoteNumberAvailable(number, exceptId = null) {
  return !savedQuotes.some(quote =>
    quote.quoteNumber === number &&
    quote.id !== exceptId
  );
}


function updateSaveButton() {
  $("saveQuote").textContent = editingQuoteId
    ? translate("update")
    : translate("save");
}


function setCloudState(state) {
  const element = $("cloudStatus");

  const labels = {
    online: translate("cloudOnline"),
    offline: translate("cloudOffline"),
    syncing: translate("cloudSyncing"),
    warning: translate("cloudWarning")
  };

  element.className = "cloud-status " + state;
  element.textContent = labels[state] || state;
}


function setAuthMessage(message, type = "") {
  const element = $("authMessage");

  element.textContent = message;
  element.className = "auth-message " + type;
}


// ==================================================
// 5. USER-SCOPED LOCAL STORAGE
// ==================================================

function userQuotesKey(userId) {
  return STORAGE_KEY + "_user_" + userId;
}


function userProfileKey(userId) {
  return PROFILE_KEY + "_user_" + userId;
}


function readJsonArray(key) {
  try {
    const value = JSON.parse(localStorage.getItem(key));
    return Array.isArray(value) ? value : [];
  } catch {
    return [];
  }
}


function readJsonObject(key, fallback = {}) {
  try {
    const value = JSON.parse(localStorage.getItem(key));

    if (!value || typeof value !== "object" || Array.isArray(value)) {
      return fallback;
    }

    return value;

  } catch {
    return fallback;
  }
}


function loadQuotesForUser(userId) {
  const key = userQuotesKey(userId);
  const scopedData = localStorage.getItem(key);

  if (scopedData !== null) {
    return readJsonArray(key);
  }

  const migrationDone =
    localStorage.getItem(MIGRATION_KEY) === "true";

  return migrationDone
    ? []
    : readJsonArray(STORAGE_KEY);
}


function loadSavedQuotes() {
  return currentUser
    ? loadQuotesForUser(currentUser.id)
    : readJsonArray(STORAGE_KEY);
}


function saveQuotesToStorage() {
  try {
    const key = currentUser
      ? userQuotesKey(currentUser.id)
      : STORAGE_KEY;

    localStorage.setItem(key, JSON.stringify(savedQuotes));

    return true;

  } catch (error) {
    console.error("Local quote storage failed:", error);
    return false;
  }
}


function loadProfileForUser(userId) {
  const scopedKey = userProfileKey(userId);

  if (localStorage.getItem(scopedKey) !== null) {
    return normalizeProfile(
      readJsonObject(scopedKey, createEmptyProfile())
    );
  }

  const migrationDone =
    localStorage.getItem(MIGRATION_KEY) === "true";

  return migrationDone
    ? createEmptyProfile()
    : normalizeProfile(
        readJsonObject(PROFILE_KEY, createEmptyProfile())
      );
}


function loadCompanyProfile() {
  return currentUser
    ? loadProfileForUser(currentUser.id)
    : normalizeProfile(
        readJsonObject(PROFILE_KEY, createEmptyProfile())
      );
}


function normalizeProfile(profile) {
  return {
    name: String(profile.name || ""),
    email: String(profile.email || ""),
    phone: String(profile.phone || ""),
    address: String(profile.address || ""),
    registrationNumber: String(profile.registrationNumber || ""),
    vatNumber: String(profile.vatNumber || ""),
    bankName: String(profile.bankName || ""),
    bankAccount: String(profile.bankAccount || ""),
    bankSwift: String(profile.bankSwift || ""),

    logo:
      typeof profile.logo === "string" &&
      profile.logo.startsWith("data:image/")
        ? profile.logo
        : "",

    color: safeColor(profile.color)
  };
}


function saveProfileToLocal(profile) {
  try {
    const key = currentUser
      ? userProfileKey(currentUser.id)
      : PROFILE_KEY;

    localStorage.setItem(key, JSON.stringify(profile));

    return true;

  } catch (error) {
    console.error("Profile storage failed:", error);
    return false;
  }
}


// ==================================================
// 6. AUTHENTICATION UI
// ==================================================

let authMode = "login";


function showAuthScreen() {
  $("authScreen").hidden = false;
  $("appShell").hidden = true;
}


function showApplication() {
  $("authScreen").hidden = true;
  $("appShell").hidden = false;
}


function setAuthMode(mode) {
  authMode = mode;

  const login = mode === "login";

  $("authTabLogin").classList.toggle("active", login);
  $("authTabRegister").classList.toggle("active", !login);

  $("authTitle").textContent = translate(
    login ? "authLoginTitle" : "authRegisterTitle"
  );

  $("authSubtitle").textContent = translate(
    login ? "authLoginSubtitle" : "authRegisterSubtitle"
  );

  $("authTabLogin").textContent = translate("authLoginTab");
  $("authTabRegister").textContent = translate("authRegisterTab");

  $("authEmailLabel").textContent = translate("authEmail");
  $("authPasswordLabel").textContent = translate("authPassword");

  $("authSubmit").textContent = translate(
    login ? "authLoginButton" : "authRegisterButton"
  );

  
  $("forgotPasswordButton").hidden = authMode !== "login";
  $("forgotPasswordButton").textContent = translate("authForgotPassword");
$("offlineMode").textContent = translate("authOffline");

  $("logoutButton").textContent = translate("logout");

  $("authPassword").autocomplete = login
    ? "current-password"
    : "new-password";

  $("authPassword").placeholder = login
    ? "Your password"
    : "At least 8 characters";

  setAuthMessage("");
}


function initializeAuthUI() {

  setAuthMode("login");


  $("authTabLogin").addEventListener("click", () => {
    setAuthMode("login");
  });


  $("authTabRegister").addEventListener("click", () => {
    setAuthMode("register");
  });


  
  $("forgotPasswordButton").addEventListener("click", async () => {
    if (!supabaseClient) {
      setAuthMessage(translate("authConfigError"), "error");
      return;
    }
    const email = $("authEmail").value.trim();
    if (!email) {
      $("authEmail").focus();
      setAuthMessage(currentLanguage === "ru" ? "Сначала введи адрес электронной почты." : currentLanguage === "lv" ? "Vispirms ievadi e-pasta adresi." : "Enter your email address first.", "error");
      return;
    }
    const button = $("forgotPasswordButton");
    button.disabled = true;
    button.textContent = currentLanguage === "ru" ? "Отправка..." : currentLanguage === "lv" ? "Sūta..." : "Sending...";
    try {
      const redirectTo = window.location.origin + window.location.pathname;
      const { error } = await supabaseClient.auth.resetPasswordForEmail(email, { redirectTo });
      if (error) throw error;
      setAuthMessage(translate("authResetEmailSent"), "success");
    } catch (error) {
      console.error("Password reset email failed:", error);
      setAuthMessage(error?.message || "Could not send reset email.", "error");
    } finally {
      button.disabled = false;
      button.textContent = translate("authForgotPassword");
    }
  });

  $("recoveryCancel").addEventListener("click", () => {
    $("passwordRecoveryForm").hidden = true;
    $("authForm").hidden = false;
    $("authTabLogin").parentElement.hidden = false;
    $("authDivider").hidden = false;
    $("offlineMode").hidden = false;
    $("authFooter").hidden = false;
    $("authTitle").textContent = translate("authLoginTitle");
    $("authSubtitle").textContent = translate("authLoginSubtitle");
    setAuthMode("login");
  });

  $("passwordRecoveryForm").addEventListener("submit", async event => {
    event.preventDefault();
    if (!supabaseClient) return setAuthMessage(translate("authConfigError"), "error");
    const password = $("recoveryPassword").value;
    const confirmation = $("recoveryPasswordConfirm").value;
    if (password.length < 8) return setAuthMessage(translate("authWeakPassword"), "error");
    if (password !== confirmation) {
      setAuthMessage(currentLanguage === "ru" ? "Пароли не совпадают." : currentLanguage === "lv" ? "Paroles nesakrīt." : "Passwords do not match.", "error");
      return;
    }
    const button = $("recoverySubmit");
    button.disabled = true;
    try {
      const { error } = await supabaseClient.auth.updateUser({ password });
      if (error) throw error;
      await supabaseClient.auth.signOut();
      $("passwordRecoveryForm").hidden = true;
      $("authForm").hidden = false;
      $("authTabLogin").parentElement.hidden = false;
      $("authDivider").hidden = false;
      $("offlineMode").hidden = false;
      $("authFooter").hidden = false;
      $("recoveryPassword").value = "";
      $("recoveryPasswordConfirm").value = "";
      $("authTitle").textContent = translate("authLoginTitle");
      $("authSubtitle").textContent = translate("authLoginSubtitle");
      setAuthMode("login");
      setAuthMessage(translate("authResetSuccess"), "success");
    } catch (error) {
      console.error("Password update failed:", error);
      setAuthMessage(error?.message || "Could not update password.", "error");
    } finally {
      button.disabled = false;
    }
  });

  $("authForm").addEventListener("submit", async event => {

    event.preventDefault();

    if (!supabaseClient) {
      setAuthMessage(translate("authConfigError"), "error");
      return;
    }


    const email = $("authEmail").value.trim();
    const password = $("authPassword").value;


    if (!email || !password) return;


    if (authMode === "register" && password.length < 8) {
      setAuthMessage(translate("authWeakPassword"), "error");
      return;
    }


    const button = $("authSubmit");

    button.disabled = true;

    setAuthMessage("Please wait...");


    try {

      if (authMode === "login") {

        const { data, error } =
          await supabaseClient.auth.signInWithPassword({
            email,
            password
          });

        if (error) throw error;

        if (data.user) {
          await handleSignedIn(data.user);
        }

        setAuthMessage(translate("authSuccess"), "success");

      } else {

        const redirectUrl = window.location.origin === "null"
          ? undefined
          : window.location.origin + window.location.pathname;

        const options = redirectUrl
          ? { emailRedirectTo: redirectUrl }
          : {};

        const { data, error } =
          await supabaseClient.auth.signUp({
            email,
            password,
            options
          });

        if (error) throw error;

        if (data.session && data.user) {

          await handleSignedIn(data.user);

          setAuthMessage(translate("authSuccess"), "success");

        } else {

          setAuthMessage(
            translate("authCheckEmail"),
            "success"
          );

        }

      }

    } catch (error) {

      console.error("Authentication error:", error);

      setAuthMessage(
        error.message || "Authentication failed.",
        "error"
      );

    } finally {

      button.disabled = false;

    }

  });


  $("offlineMode").addEventListener("click", () => {

    offlineMode = true;

    currentUser = null;

    showApplication();

    setCloudState("offline");

    if (!appInitialized) {

      initializeApp();

      appInitialized = true;

    } else {

      savedQuotes = loadSavedQuotes();

      companyProfile = loadCompanyProfile();

      activeCompanyProfile = { ...companyProfile };

      updateSavedQuotes();

      updateStatistics();

      setProfileFields();

      renderLogoPreview();

      startNewQuote();

    }

  });


  $("logoutButton").addEventListener("click", handleLogout);

}


// ==================================================
// 7. AUTHENTICATION STARTUP
// ==================================================

let authInitialized = false;


async function handleSignedIn(user) {

  if (!user) return;

  currentUser = user;

  offlineMode = false;

  showApplication();

  $("userEmail").textContent = user.email || "";

  $("userEmail").title = user.email || "";


  if (!appInitialized) {

    initializeApp();

    appInitialized = true;

  }


  // Prevent a duplicate initial sync.
  if (handledCloudUserId === user.id) {
    return;
  }

  handledCloudUserId = user.id;

  await syncCloudData(user);

}


async function handleLogout() {

  if (currentUser && supabaseClient) {

    const { error } = await supabaseClient.auth.signOut();

    if (error) {
      console.error("Sign out failed:", error);
      alert(error.message);
      return;
    }

  } else {

    offlineMode = false;

    showAuthScreen();

  }

}


async function startAuthentication() {

  initializeAuthUI();


  if (!supabaseClient) {

    showAuthScreen();

    setAuthMessage(
      translate("authConfigError"),
      "error"
    );

    return;

  }


  setCloudState("offline");


  if (!authInitialized) {

    authInitialized = true;

    supabaseClient.auth.onAuthStateChange((event, session) => {
      if (event === "PASSWORD_RECOVERY" && session?.user) {
        setTimeout(() => {
          showAuthScreen();
          $("authTitle").textContent = currentLanguage === "ru" ? "Новый пароль" : currentLanguage === "lv" ? "Jauna parole" : "Choose a new password";
          $("authSubtitle").textContent = currentLanguage === "ru" ? "Создай новый пароль для своего аккаунта." : currentLanguage === "lv" ? "Izveido jaunu paroli savam kontam." : "Create a new password for your account.";
          $("authForm").hidden = true;
          $("authTabLogin").parentElement.hidden = true;
          $("authDivider").hidden = true;
          $("offlineMode").hidden = true;
          $("authFooter").hidden = true;
          $("passwordRecoveryForm").hidden = false;
          $("recoveryPassword").focus();
          setAuthMessage("");
        }, 0);
        return;
      }


      setTimeout(() => {

        if (session?.user) {

          handleSignedIn(session.user);

        } else if (event === "SIGNED_OUT") {

          currentUser = null;

          handledCloudUserId = null;

          offlineMode = false;

          savedQuotes = [];
          items = [];

          companyProfile = createEmptyProfile();
          activeCompanyProfile = null;

          editingQuoteId = null;

          showAuthScreen();

        }

      }, 0);

    });

  }


  try {

    const { data, error } =
      await supabaseClient.auth.getSession();

    if (error) throw error;


    if (data.session?.user) {

      await handleSignedIn(data.session.user);

    } else {

      showAuthScreen();

      setCloudState("offline");

    }

  } catch (error) {

    console.error("Session initialization failed:", error);

    showAuthScreen();

    setAuthMessage(
      error.message || "Could not check the current session.",
      "error"
    );

  }

}


// ==================================================
// 8. CLOUD DATABASE FUNCTIONS
// ==================================================

async function syncQuoteToCloud(quote) {

  if (!currentUser || !supabaseClient) {
    return true;
  }


  if (!isUuid(quote.id)) {
    quote.id = uniqueId();
  }


  const row = {

    id: quote.id,

    user_id: currentUser.id,

    quote_number: quote.quoteNumber,

    data: quote,

    updated_at: new Date().toISOString()

  };


  const { error } = await supabaseClient
    .from("quotekit_quotes")
    .upsert(row, { onConflict: "id" });


  if (error) throw error;

  return true;

}


async function deleteQuoteFromCloud(id) {

  if (!currentUser || !supabaseClient || !isUuid(id)) {
    return true;
  }


  const { error } = await supabaseClient
    .from("quotekit_quotes")
    .delete()
    .eq("id", id);


  if (error) throw error;

  return true;

}


async function saveProfileToCloud(profile) {

  if (!currentUser || !supabaseClient) {
    return true;
  }


  const row = {

    user_id: currentUser.id,

    data: profile,

    updated_at: new Date().toISOString()

  };


  const { error } = await supabaseClient
    .from("quotekit_profiles")
    .upsert(row, { onConflict: "user_id" });


  if (error) throw error;

  return true;

}


// ==================================================
// 9. INITIAL CLOUD SYNCHRONIZATION
// ==================================================

function mapCloudQuote(row) {

  const data = row.data &&
    typeof row.data === "object"
      ? row.data
      : {};


  return {

    ...data,

    id: row.id,

    quoteNumber: row.quote_number,

    status: safeStatus(data.status),

    template: safeTemplate(data.template),

    createdAt: data.createdAt || row.created_at,

    updatedAt: row.updated_at || data.updatedAt

  };

}


async function syncCloudData(user) {

  if (!user || !supabaseClient) return;


  setCloudState("syncing");


  try {

    // STEP 1: Load this user's cloud quotations.
    const { data: cloudRows, error: loadError } =
      await supabaseClient
        .from("quotekit_quotes")
        .select("id,user_id,quote_number,data,created_at,updated_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });


    if (loadError) throw loadError;


    let cloudQuotes = (cloudRows || []).map(mapCloudQuote);


    // STEP 2: Load local quotes belonging to this user.
    // On first use, this can also include old v0.5 data.
    const localQuotes = loadQuotesForUser(user.id);

    const knownIds = new Set(
      cloudQuotes.map(quote => quote.id)
    );

    const knownNumbers = new Set(
      cloudQuotes.map(quote => quote.quoteNumber)
    );


    // STEP 3: Migrate local quotations that are not in the cloud.
    for (const localQuote of localQuotes) {

      if (
        knownIds.has(localQuote.id) ||
        knownNumbers.has(localQuote.quoteNumber)
      ) {
        continue;
      }


      const migrated = {

        ...localQuote,

        id: isUuid(localQuote.id)
          ? localQuote.id
          : uniqueId(),

        quoteNumber:
          localQuote.quoteNumber || getNextQuoteNumber(),

        status: safeStatus(localQuote.status),

        template: safeTemplate(localQuote.template)

      };


      const { error: migrationError } = await supabaseClient
        .from("quotekit_quotes")
        .upsert({

          id: migrated.id,

          user_id: user.id,

          quote_number: migrated.quoteNumber,

          data: migrated,

          updated_at: new Date().toISOString()

        }, { onConflict: "id" });


      // Stop migration on failure. Do not mark the legacy
      // data as migrated until all required operations succeed.
      if (migrationError) throw migrationError;


      knownIds.add(migrated.id);

      knownNumbers.add(migrated.quoteNumber);

    }


    // STEP 4: Reload the final cloud list.
    const { data: finalRows, error: finalError } =
      await supabaseClient
        .from("quotekit_quotes")
        .select("id,user_id,quote_number,data,created_at,updated_at")
        .eq("user_id", user.id)
        .order("created_at", { ascending: false });


    if (finalError) throw finalError;


    savedQuotes = (finalRows || []).map(mapCloudQuote);


    // STEP 5: Update this user's private local cache.
    localStorage.setItem(
      userQuotesKey(user.id),
      JSON.stringify(savedQuotes)
    );


    // STEP 6: Retrieve this user's company profile.
    const { data: profileRow, error: profileError } =
      await supabaseClient
        .from("quotekit_profiles")
        .select("data")
        .eq("user_id", user.id)
        .maybeSingle();


    if (profileError) throw profileError;


    if (profileRow?.data) {

      companyProfile = normalizeProfile(profileRow.data);

    } else {

      // Migrate an existing local company profile.
      companyProfile = loadProfileForUser(user.id);

      await saveProfileToCloud(companyProfile);

    }


    activeCompanyProfile = { ...companyProfile };


    localStorage.setItem(
      userProfileKey(user.id),
      JSON.stringify(companyProfile)
    );


    // STEP 7: Mark migration complete only after success.
    localStorage.setItem(MIGRATION_KEY, "true");


    updateSavedQuotes();

    updateStatistics();

    setProfileFields();

    renderLogoPreview();

    updatePreview();


    setCloudState("online");

    console.log("QuoteKit cloud synchronization completed.");

  } catch (error) {

    console.error("Cloud synchronization failed:", error);

    setCloudState("warning");


    // Keep local data intact if the cloud is unavailable.
    savedQuotes = loadQuotesForUser(user.id);

    companyProfile = loadProfileForUser(user.id);

    activeCompanyProfile = { ...companyProfile };


    updateSavedQuotes();

    updateStatistics();

    setProfileFields();

    renderLogoPreview();

    updatePreview();


    alert(
      "Cloud synchronization failed: " +
      (error.message || "Unknown error") +
      "\nYour local data has been preserved."
    );


    handledCloudUserId = null;

  }

}


// ==================================================
// 9.5. AUTOMATIC DRAFT SAVE / RESTORE
// ==================================================

let draftSaveTimer = null;
const DRAFT_STORAGE_PREFIX = "quotekit_draft_v1_";

function getDraftStorageKey() {
  return DRAFT_STORAGE_PREFIX + (currentUser?.id || "guest");
}

function hasDraftContent(quote, quoteEditingId = null) {
  if (!quote) return false;
  return Boolean(
    quote.customerName?.trim() ||
    quote.customerEmail?.trim() ||
    quote.customerPhone?.trim() ||
    quote.quoteNotes?.trim() ||
    quoteEditingId ||
    (quote.items || []).some(item => item.description?.trim() || Number(item.price) > 0)
  );
}

function setDraftStatus(message = "") {
  const status = $("draftStatus");
  if (status) status.textContent = message;
}

function saveDraft() {
  clearTimeout(draftSaveTimer);
  draftSaveTimer = null;
  try {
    const quote = collectQuote();
    if (!hasDraftContent(quote, editingQuoteId)) {
      localStorage.removeItem(getDraftStorageKey());
      setDraftStatus("");
      return;
    }
    localStorage.setItem(getDraftStorageKey(), JSON.stringify({
      version: 1,
      savedAt: new Date().toISOString(),
      editingQuoteId,
      quote
    }));
    setDraftStatus(translate("draftSaved"));
  } catch (error) {
    console.warn("QuoteKit draft could not be saved:", error);
  }
}

function scheduleDraftSave() {
  clearTimeout(draftSaveTimer);
  draftSaveTimer = setTimeout(saveDraft, 400);
}

function clearDraft() {
  clearTimeout(draftSaveTimer);
  draftSaveTimer = null;
  try { localStorage.removeItem(getDraftStorageKey()); }
  catch (error) { console.warn("QuoteKit draft could not be cleared:", error); }
  setDraftStatus("");
}

function restoreDraft() {
  let draft;
  try {
    const raw = localStorage.getItem(getDraftStorageKey());
    if (!raw) return false;
    draft = JSON.parse(raw);
  } catch (error) {
    console.warn("QuoteKit draft is invalid:", error);
    clearDraft();
    return false;
  }

  const quote = draft?.quote;
  if (draft?.version !== 1 || !hasDraftContent(quote, draft.editingQuoteId)) {
    clearDraft();
    return false;
  }

  $("customerName").value = quote.customerName || "";
  $("customerEmail").value = quote.customerEmail || "";
  $("customerPhone").value = quote.customerPhone || "";
  $("quoteNumber").value = quote.quoteNumber || getNextQuoteNumber();
  $("quoteDate").value = quote.quoteDate || localDate();
  $("validUntil").value = quote.validUntil || "";
  $("currency").value = quote.currency || "EUR";
  $("paymentTerms").value = quote.paymentTerms || "";
  $("quoteNotes").value = quote.quoteNotes || "";
  $("discountRate").value = quote.discountRate ?? 0;
  $("discountType").value = quote.discountType || "percent";
  $("vatRate").value = quote.vatRate ?? 21;
  $("quoteTemplate").value = safeTemplate(quote.template);
  $("quoteStatus").value = safeStatus(quote.status);

  currentLanguage = translations[quote.language] ? quote.language : currentLanguage;
  $("languageSelect").value = currentLanguage;
  activeCompanyProfile = quote.company && typeof quote.company === "object"
    ? { ...companyProfile, ...quote.company }
    : { ...companyProfile };

  items = (Array.isArray(quote.items) ? quote.items : []).map(item => ({
    id: uniqueId(),
    description: item.description || "",
    quantity: Math.max(0, Number(item.quantity) || 0),
    price: Math.max(0, Number(item.price) || 0)
  }));

  editingQuoteId = draft.editingQuoteId || null;
  updateTranslations();
  updateItems();
  updatePreview();
  updateSaveButton();
  showSection("create");
  setDraftStatus(translate("draftSaved"));
  return true;
}

// ==================================================
// 10. APP INITIALIZATION
// ==================================================

function initializeApp() {

  savedQuotes = loadSavedQuotes();

  companyProfile = loadCompanyProfile();

  activeCompanyProfile = { ...companyProfile };

  attachAppEventListeners();

  setProfileFields();

  renderLogoPreview();

  startNewQuote();

  restoreDraft();

  updateTranslations();

  updateSavedQuotes();

  updateStatistics();

  console.log("QuoteKit v0.10.0 application initialized.");

}


// ==================================================
// 11. APP EVENT LISTENERS
// ==================================================

function attachAppEventListeners() {

  $("addItem").addEventListener("click", addItem);

  $("newQuote").addEventListener("click", () => {
    saveDraft();
    const existingDraft = (() => {
      try { return JSON.parse(localStorage.getItem(getDraftStorageKey()) || "null"); }
      catch { return null; }
    })();
    if (existingDraft && !confirm(translate("confirmNewDraft"))) return;
    clearDraft();
    startNewQuote();
  });

  $("saveQuote").addEventListener("click", saveQuote);

  $("printQuote").addEventListener("click", printQuote);

  $("saveProfile").addEventListener("click", saveCompanyProfile);

  $("exportBackup").addEventListener("click", exportBackup);

  $("importBackup").addEventListener("change", importBackup);


  $("languageSelect").addEventListener("change", event => {

    const language = event.target.value;

    if (!translations[language]) return;

    currentLanguage = language;

    document.documentElement.lang = language;

    updateTranslations();

    updateItems();

    updatePreview();

    updateSavedQuotes();

    updateStatistics();

    renderLogoPreview();

    showSection(currentSection);

  });


  $("navCreate").addEventListener("click", () => {
    showSection("create");
  });

  $("navSaved").addEventListener("click", () => {
    showSection("saved");
  });

  $("navSettings").addEventListener("click", () => {
    showSection("settings");
  });


  const watchedFields = [

    "customerName",
    "customerEmail",
    "customerPhone",

    "quoteNumber",
    "quoteDate",
    "validUntil",

    "currency",
    "quoteStatus",
    "quoteTemplate",

    "discountRate",
    "discountType",
    "vatRate",

    "paymentTerms",
    "quoteNotes"

  ];


  watchedFields.forEach(id => {

    $(id).addEventListener("input", () => {
      updatePreview();
      scheduleDraftSave();
    });

    $(id).addEventListener("change", () => {
      updatePreview();
      scheduleDraftSave();
    });

  });


  $("companyLogo").addEventListener(
    "change",
    handleLogoUpload
  );


  $("companyColor").addEventListener("input", updatePreview);

  $("quoteSearch").addEventListener("input", updateSavedQuotes);

  window.addEventListener("beforeunload", saveDraft);
  document.addEventListener("visibilitychange", () => {
    if (document.visibilityState === "hidden") saveDraft();
  });

}


// ==================================================
// 12. NAVIGATION
// ==================================================

function showSection(section) {

  if (!["create", "saved", "settings"].includes(section)) {
    return;
  }


  currentSection = section;

  $("createSection").hidden = section !== "create";

  $("savedSection").hidden = section !== "saved";

  $("settingsSection").hidden = section !== "settings";


  const navigation = {
    create: "navCreate",
    saved: "navSaved",
    settings: "navSettings"
  };


  document.querySelectorAll(".nav-item").forEach(button => {
    button.classList.remove("active");
  });


  $(navigation[section]).classList.add("active");


  const titleKeys = {
    create: "title",
    saved: "saved",
    settings: "companySettings"
  };

  const subtitleKeys = {
    create: "subtitle",
    saved: "savedSubtitle",
    settings: "settingsSubtitle"
  };


  $("pageTitle").textContent = translate(titleKeys[section]);

  $("pageSubtitle").textContent = translate(subtitleKeys[section]);

}


// ==================================================
// 13. TRANSLATIONS
// ==================================================

function updateTranslations() {

  const selectedTemplate =
    $("quoteTemplate").value || "classic";

  const selectedDiscount =
    $("discountType").value || "percent";

  const selectedStatus =
    $("quoteStatus").value || "draft";


  document.querySelectorAll("[data-i18n]").forEach(element => {

    element.textContent = translate(element.dataset.i18n);

  });


  document.querySelectorAll("[data-i18n-placeholder]").forEach(element => {

    element.placeholder = translate(element.dataset.i18nPlaceholder);

  });


  $("quoteTemplate").innerHTML = `

    <option value="classic">
      ${translate("templateClassic")}
    </option>

    <option value="modern">
      ${translate("templateModern")}
    </option>

    <option value="minimal">
      ${translate("templateMinimal")}
    </option>

  `;


  $("quoteTemplate").value = safeTemplate(selectedTemplate);


  $("discountType").innerHTML = `

    <option value="percent">
      ${translate("percent")} (%)
    </option>

    <option value="fixed">
      ${translate("fixed")}
    </option>

  `;


  $("discountType").value = selectedDiscount;


  $("quoteStatus").innerHTML = `

    <option value="draft">
      ${translate("statusDraft")}
    </option>

    <option value="sent">
      ${translate("statusSent")}
    </option>

    <option value="accepted">
      ${translate("statusAccepted")}
    </option>

    <option value="rejected">
      ${translate("statusRejected")}
    </option>

  `;


  $("quoteStatus").value = safeStatus(selectedStatus);


  $("saveProfile").textContent = translate("saveProfile");

  $("printQuote").textContent = translate("print");

  updateSaveButton();

  setAuthMode(authMode);

}


// ==================================================
// 14. NEW QUOTE
// ==================================================

function startNewQuote() {

  editingQuoteId = null;

  items = [];

  activeCompanyProfile = { ...companyProfile };

  pendingLogo = null;


  $("customerName").value = "";

  $("customerEmail").value = "";

  $("customerPhone").value = "";


  $("quoteNumber").value = getNextQuoteNumber();

  $("quoteDate").value = localDate();

  $("validUntil").value = "";


  $("currency").value = "EUR";

  $("quoteStatus").value = "draft";

  $("quoteTemplate").value = "classic";


  $("discountRate").value = 0;

  $("discountType").value = "percent";

  $("vatRate").value = 21;


  $("paymentTerms").value = "Payment due within 14 days.";

  $("quoteNotes").value = "";


  updateTranslations();

  addItem();

  updatePreview();

  updateSaveButton();

  showSection("create");

}


// ==================================================
// 15. ITEMS MANAGEMENT
// ==================================================

function addItem(data = {}) {

  items.push({

    id: uniqueId(),

    description: data.description || "",

    quantity: Math.max(0, Number(data.quantity ?? 1)),

    price: Math.max(0, Number(data.price ?? 0))

  });


  updateItems();

  updatePreview();

  scheduleDraftSave();

}


function removeItem(id) {

  items = items.filter(item => item.id !== id);

  updateItems();

  updatePreview();

  scheduleDraftSave();

}


function updateItems() {

  const container = $("itemsContainer");

  container.innerHTML = "";


  items.forEach(item => {

    const element = document.createElement("div");

    element.className = "item-row";


    element.innerHTML = `

      <div class="field item-description">

        <label>${translate("description")}</label>

        <input
          type="text"
          data-id="${escapeHTML(item.id)}"
          data-field="description"
          value="${escapeHTML(item.description)}"
          placeholder="${translate("description")}"
        >

      </div>


      <div class="field item-quantity">

        <label>${translate("quantity")}</label>

        <input
          type="number"
          min="0"
          step="any"
          data-id="${escapeHTML(item.id)}"
          data-field="quantity"
          value="${item.quantity}"
        >

      </div>


      <div class="field item-price">

        <label>${translate("price")}</label>

        <input
          type="number"
          min="0"
          step="0.01"
          data-id="${escapeHTML(item.id)}"
          data-field="price"
          value="${item.price}"
        >

      </div>


      <button
        type="button"
        class="remove-button"
        data-remove="${escapeHTML(item.id)}"
        aria-label="${translate("delete")}"
      >×</button>

    `;


    container.appendChild(element);

  });


  container.querySelectorAll("input").forEach(input => {

    input.addEventListener("input", event => {

      const item = items.find(
        entry => entry.id === event.target.dataset.id
      );

      if (!item) return;


      const field = event.target.dataset.field;

      if (field === "description") {

        item.description = event.target.value;

      } else {

        item[field] = Math.max(
          0,
          Number(event.target.value) || 0
        );

      }


      updatePreview();
      scheduleDraftSave();

    });

  });


  container.querySelectorAll("[data-remove]").forEach(button => {

    button.addEventListener("click", () => {
      removeItem(button.dataset.remove);
    });

  });

}


// ==================================================
// 16. CALCULATIONS
// ==================================================

function calculateTotals() {

  const subtotal = items.reduce((sum, item) => {

    return sum +
      (Number(item.quantity) || 0) *
      (Number(item.price) || 0);

  }, 0);


  const discountRate = Math.max(
    0,
    Number($("discountRate").value) || 0
  );


  const discountType = $("discountType").value;


  let discount = discountType === "percent"

    ? subtotal * Math.min(discountRate, 100) / 100

    : discountRate;


  discount = Math.min(
    subtotal,
    Math.max(0, discount)
  );


  const taxable = Math.max(
    0,
    subtotal - discount
  );


  const vatRate = Math.min(
    100,
    Math.max(0, Number($("vatRate").value) || 0)
  );


  const vat = taxable * vatRate / 100;

  const total = taxable + vat;


  return {

    subtotal,

    discount,

    taxable,

    vatRate,

    vat,

    total

  };

}


// ==================================================
// 17. LIVE PREVIEW
// ==================================================

function updatePreview() {

  const customer = $("customerName").value ||
    translate("emptyCustomer");

  const email = $("customerEmail").value;

  const phone = $("customerPhone").value;


  const quoteNumber = $("quoteNumber").value;

  const date = $("quoteDate").value;

  const validUntil = $("validUntil").value;


  const payment = $("paymentTerms").value;

  const notes = $("quoteNotes").value;

  const currency = $("currency").value;


  const totals = calculateTotals();

  const profile = activeCompanyProfile || companyProfile;

  const template = safeTemplate($("quoteTemplate").value);

  const color = safeColor(profile.color || DEFAULT_COLOR);


  $("quotePreview").classList.remove(
    "template-classic",
    "template-modern",
    "template-minimal"
  );

  $("quotePreview").classList.add("template-" + template);

  $("quotePreview").style.setProperty(
    "--document-accent",
    color
  );


  const logoHTML = (
    typeof profile.logo === "string" &&
    profile.logo.startsWith("data:image/")
  )

    ? `
      <img
        class="company-logo"
        src="${escapeHTML(profile.logo)}"
        alt="Company logo"
      >
    `

    : `<div class="document-logo">Q</div>`;


  const contactHTML = [

    profile.email
      ? `<p>${escapeHTML(profile.email)}</p>`
      : "",

    profile.phone
      ? `<p>${escapeHTML(profile.phone)}</p>`
      : "",

    profile.address
      ? `<p>${escapeHTML(profile.address).replace(/\\n/g, "<br>")}</p>`
      : "",

    profile.registrationNumber
      ? `<p>${escapeHTML(translate("companyRegistration"))}: ${escapeHTML(profile.registrationNumber)}</p>`
      : "",

    profile.vatNumber
      ? `<p>${escapeHTML(translate("companyVat"))}: ${escapeHTML(profile.vatNumber)}</p>`
      : ""

  ].join("");


  const itemRows = items.map(item => `

    <tr>
      <td>${escapeHTML(item.description || translate("emptyDescription"))}</td>
      <td>${item.quantity}</td>
      <td>${formatMoney(item.price, currency)}</td>
      <td>${formatMoney(item.quantity * item.price, currency)}</td>
    </tr>

  `).join("");


  $("previewContent").innerHTML = `

    <div class="document-header">

      <div class="document-company">

        ${logoHTML}

        <h3>${escapeHTML(profile.name || translate("company"))}</h3>

        ${contactHTML}

      </div>


      <div class="document-type">

        <h2>${translate("quote")}</h2>

        <p>
          ${translate("numberLabel")}:
          ${escapeHTML(quoteNumber)}
        </p>

      </div>

    </div>


    <hr>


    <div class="document-info">

      <div>

        <strong>${translate("customerLabel")}</strong>

        <p>${escapeHTML(customer)}</p>

        ${email ? `<p>${escapeHTML(email)}</p>` : ""}

        ${phone ? `<p>${escapeHTML(phone)}</p>` : ""}

      </div>


      <div>

        <strong>${translate("dateLabel")}</strong>

        <p>${formatDate(date)}</p>

        ${validUntil ? `

          <strong class="validity-label">
            ${translate("validUntilLabel")}
          </strong>

          <p>${formatDate(validUntil)}</p>

        ` : ""}

      </div>

    </div>


    <table class="document-table">

      <thead>

        <tr>
          <th>${translate("description")}</th>
          <th>${translate("quantity")}</th>
          <th>${translate("price")}</th>
          <th>${translate("total")}</th>
        </tr>

      </thead>


      <tbody>

        ${itemRows || `
          <tr>
            <td colspan="4">${translate("noItems")}</td>
          </tr>
        `}

      </tbody>

    </table>


    <div class="document-calculations">

      <div class="calculation-line">
        <span>${translate("subtotal")}</span>
        <span>${formatMoney(totals.subtotal, currency)}</span>
      </div>

      <div class="calculation-line">
        <span>${translate("discountAmount")}</span>
        <span>− ${formatMoney(totals.discount, currency)}</span>
      </div>

      <div class="calculation-line">
        <span>${translate("taxable")}</span>
        <span>${formatMoney(totals.taxable, currency)}</span>
      </div>

      <div class="calculation-line">
        <span>
          ${translate("vatAmount")}
          (${formatRate(totals.vatRate)}%)
        </span>
        <span>${formatMoney(totals.vat, currency)}</span>
      </div>

      <div class="document-total">
        <span>${translate("grandTotal")}</span>
        <strong>${formatMoney(totals.total, currency)}</strong>
      </div>

    </div>


    ${payment ? `
      <div class="document-extra">
        <strong>${translate("paymentLabel")}</strong>
        <p>${escapeHTML(payment).replace(/\n/g, "<br>")}</p>
      </div>
    ` : ""}


    ${notes ? `
      <div class="document-extra">
        <strong>${translate("notesLabel")}</strong>
        <p>${escapeHTML(notes).replace(/\n/g, "<br>")}</p>
      </div>
    ` : ""}


    ${(profile.bankName || profile.bankAccount || profile.bankSwift) ? `
      <div class="document-extra document-bank-details">
        <strong>${translate("payment")}</strong>
        ${profile.bankName ? `<p>${translate("bankName")}: ${escapeHTML(profile.bankName)}</p>` : ""}
        ${profile.bankAccount ? `<p>${translate("bankAccount")}: ${escapeHTML(profile.bankAccount)}</p>` : ""}
        ${profile.bankSwift ? `<p>${translate("bankSwift")}: ${escapeHTML(profile.bankSwift)}</p>` : ""}
      </div>
    ` : ""}

    <section class="document-signatures">
      <strong class="signature-heading">${translate("signatureTitle")}</strong>
      <div class="signature-grid">
        <div class="signature-cell">
          <span>${translate("companySignature")}</span>
          <div class="signature-line"></div>
          <small>${translate("signatureDate")}: __________________</small>
        </div>
        <div class="signature-cell">
          <span>${translate("customerSignature")}</span>
          <div class="signature-line"></div>
          <small>${translate("signatureDate")}: __________________</small>
        </div>
      </div>
    </section>

    <div class="document-footer">
      ${translate("documentFooter")}
    </div>

  `;

}


// ==================================================
// 18. SAVE OR UPDATE QUOTE
// ==================================================

function collectQuote() {

  const totals = calculateTotals();

  return {

    id: editingQuoteId || uniqueId(),

    customerName: $("customerName").value,

    customerEmail: $("customerEmail").value,

    customerPhone: $("customerPhone").value,


    quoteNumber: $("quoteNumber").value.trim(),

    quoteDate: $("quoteDate").value,

    validUntil: $("validUntil").value,

    currency: $("currency").value,


    paymentTerms: $("paymentTerms").value,

    quoteNotes: $("quoteNotes").value,


    items: items.map(item => ({ ...item })),


    discountRate: Number($("discountRate").value) || 0,

    discountType: $("discountType").value,

    vatRate: Number($("vatRate").value) || 0,


    status: safeStatus($("quoteStatus").value),

    template: safeTemplate($("quoteTemplate").value),


    totals: { ...totals },

    total: totals.total,


    language: currentLanguage,

    company: { ...(activeCompanyProfile || companyProfile) }

  };

}


async function saveQuote() {

  const discountValue = Number($("discountRate").value);

  const vatValue = Number($("vatRate").value);


  if (!Number.isFinite(discountValue) || discountValue < 0) {
    alert(translate("invalidDiscount"));
    return;
  }


  if (!Number.isFinite(vatValue) || vatValue < 0 || vatValue > 100) {
    alert(translate("invalidVat"));
    return;
  }


  const quote = collectQuote();


  if (!quote.quoteNumber) {

    quote.quoteNumber = getNextQuoteNumber();

    $("quoteNumber").value = quote.quoteNumber;

  }


  if (!isQuoteNumberAvailable(
    quote.quoteNumber,
    editingQuoteId
  )) {

    alert(translate("duplicateNumber"));

    return;

  }


  const previousQuotes = [...savedQuotes];

  const existingIndex = savedQuotes.findIndex(
    item => item.id === editingQuoteId
  );

  const isEditing = existingIndex !== -1;


  if (isEditing) {

    quote.createdAt = savedQuotes[existingIndex].createdAt;

    savedQuotes[existingIndex] = quote;

  } else {

    quote.createdAt = new Date().toISOString();

    savedQuotes.push(quote);

  }


  if (!saveQuotesToStorage()) {

    savedQuotes = previousQuotes;

    alert(translate("storageError"));

    return;

  }


  editingQuoteId = quote.id;

  clearDraft();

  updateSaveButton();

  updateSavedQuotes();

  updateStatistics();


  if (currentUser) {

    try {

      await syncQuoteToCloud(quote);

      setCloudState("online");

      alert(
        isEditing
          ? translate("updateSuccess")
          : translate("saveSuccess")
      );

    } catch (error) {

      console.error("Cloud quote save failed:", error);

      setCloudState("warning");

      alert(translate("localSaved"));

    }

  } else {

    setCloudState("offline");

    alert(translate("saveSuccess"));

  }

}


// ==================================================
// 19. LOAD EXISTING QUOTE
// ==================================================

function loadQuote(id) {

  const quote = savedQuotes.find(item => item.id === id);

  if (!quote) return;


  $("customerName").value = quote.customerName || "";

  $("customerEmail").value = quote.customerEmail || "";

  $("customerPhone").value = quote.customerPhone || "";


  $("quoteNumber").value = quote.quoteNumber || getNextQuoteNumber();

  $("quoteDate").value = quote.quoteDate || "";

  $("validUntil").value = quote.validUntil || "";


  $("currency").value = quote.currency || "EUR";


  $("paymentTerms").value = quote.paymentTerms || "";

  $("quoteNotes").value = quote.quoteNotes || "";


  $("discountRate").value = quote.discountRate ?? 0;

  $("discountType").value = quote.discountType || "percent";

  $("vatRate").value = quote.vatRate ?? 0;


  $("quoteTemplate").value = safeTemplate(quote.template);

  $("quoteStatus").value = safeStatus(quote.status);


  currentLanguage = translations[quote.language]
    ? quote.language
    : "en";

  $("languageSelect").value = currentLanguage;


  if (quote.company && typeof quote.company === "object") {

    activeCompanyProfile = {
      ...companyProfile,
      ...quote.company,
      color: safeColor(
        quote.company.color || companyProfile.color
      )
    };

  } else {

    activeCompanyProfile = { ...companyProfile };

  }


  items = (
    Array.isArray(quote.items)
      ? quote.items
      : []
  ).map(item => ({

    id: uniqueId(),

    description: item.description || "",

    quantity: Math.max(0, Number(item.quantity) || 0),

    price: Math.max(0, Number(item.price) || 0)

  }));


  editingQuoteId = quote.id;


  updateTranslations();

  updateItems();

  updatePreview();

  updateSaveButton();

  showSection("create");

  clearDraft();

}


// ==================================================
// 20. DUPLICATE QUOTE
// ==================================================

function duplicateQuote(id) {

  const quote = savedQuotes.find(item => item.id === id);

  if (!quote) return;


  loadQuote(id);

  editingQuoteId = null;

  $("quoteNumber").value = getNextQuoteNumber();

  $("quoteDate").value = localDate();

  $("validUntil").value = "";

  $("quoteStatus").value = "draft";


  updateSaveButton();

  updatePreview();

  scheduleDraftSave();

  showSection("create");

}


// ==================================================
// 21. DELETE QUOTE
// ==================================================

async function deleteQuote(id) {

  if (!confirm(translate("confirmDelete"))) {
    return;
  }


  const previousQuotes = savedQuotes;

  savedQuotes = savedQuotes.filter(
    quote => quote.id !== id
  );


  if (!saveQuotesToStorage()) {

    savedQuotes = previousQuotes;

    alert(translate("storageError"));

    return;

  }


  if (currentUser) {

    try {

      await deleteQuoteFromCloud(id);

      setCloudState("online");

    } catch (error) {

      console.error("Cloud deletion failed:", error);

      savedQuotes = previousQuotes;

      saveQuotesToStorage();

      setCloudState("warning");

      alert("Could not delete the cloud record. Your local list was restored.");

      return;

    }

  }


  if (editingQuoteId === id) {

    editingQuoteId = null;

    updateSaveButton();

  }


  updateSavedQuotes();

  updateStatistics();

}


// ==================================================
// 22. UPDATE QUOTE STATUS
// ==================================================

async function updateQuoteStatus(id, status) {

  if (!VALID_STATUSES.includes(status)) return;


  const quote = savedQuotes.find(item => item.id === id);

  if (!quote) return;


  const previousStatus = quote.status;

  quote.status = status;

  quote.updatedAt = new Date().toISOString();


  if (!saveQuotesToStorage()) {

    quote.status = previousStatus;

    alert(translate("storageError"));

    updateSavedQuotes();

    return;

  }


  if (currentUser) {

    try {

      await syncQuoteToCloud(quote);

      setCloudState("online");

    } catch (error) {

      console.error("Cloud status update failed:", error);

      setCloudState("warning");

      alert(translate("localSaved"));

    }

  }


  updateSavedQuotes();

  updateStatistics();

}


// ==================================================
// 23. DISPLAY SAVED QUOTES
// ==================================================

function updateSavedQuotes() {

  const container = $("savedQuotes");

  const search = (
    $("quoteSearch").value || ""
  ).trim().toLowerCase();


  const filteredQuotes = savedQuotes.filter(quote => {

    const searchableText = [

      quote.quoteNumber,

      quote.customerName,

      quote.customerEmail,

      quote.customerPhone

    ].join(" ").toLowerCase();


    return searchableText.includes(search);

  });


  if (savedQuotes.length === 0) {

    container.innerHTML = `<p>${translate("emptyQuotes")}</p>`;

    return;

  }


  if (filteredQuotes.length === 0) {

    container.innerHTML = `<p>${translate("noSearchResults")}</p>`;

    return;

  }


  container.innerHTML = filteredQuotes.map(quote => {

    const customer = quote.customerName ||
      translate("emptyCustomer");

    const total = getQuoteTotal(quote);

    const currency = quote.currency || "EUR";

    const status = safeStatus(quote.status);


    const statusOptions = VALID_STATUSES.map(value => `

      <option
        value="${value}"
        ${value === status ? "selected" : ""}
      >
        ${getStatusLabel(value)}
      </option>

    `).join("");


    return `

      <div class="saved-quote">

        <div class="saved-quote-info">

          <strong>
            ${escapeHTML(quote.quoteNumber || "Quote")}
          </strong>

          <p>${escapeHTML(customer)}</p>

          <span class="saved-quote-total">
            ${formatMoney(total, currency)}
          </span>

          <div style="margin-top: 9px;">

            <span class="status-badge status-${status}">
              ${getStatusLabel(status)}
            </span>

          </div>

        </div>


        <div class="saved-actions">

          <select
            class="status-select"
            data-status="${escapeHTML(quote.id)}"
            aria-label="${translate("status")}"
          >
            ${statusOptions}
          </select>


          <button
            type="button"
            class="primary-button"
            data-load="${escapeHTML(quote.id)}"
          >
            ${translate("load")}
          </button>

          <button
            type="button"
            class="secondary-button"
            data-copy-share="${escapeHTML(quote.id)}"
          >
            ${currentLanguage === "ru" ? "Копировать ссылку" : currentLanguage === "lv" ? "Kopēt saiti" : "Copy link"}
          </button>

          <button
            type="button"
            class="secondary-button"
            data-email-share="${escapeHTML(quote.id)}"
          >
            Email
          </button>

          ${quote.shareToken ? `
            <button type="button" class="secondary-button" data-revoke-share="${escapeHTML(quote.id)}">
              ${currentLanguage === "ru" ? "Отозвать ссылку" : currentLanguage === "lv" ? "Atsaukt saiti" : "Revoke link"}
            </button>
          ` : ""}


          <button
            type="button"
            class="secondary-button"
            data-duplicate="${escapeHTML(quote.id)}"
          >
            ${translate("duplicate")}
          </button>


          <button
            type="button"
            class="remove-button"
            data-delete="${escapeHTML(quote.id)}"
          >
            ${translate("delete")}
          </button>

        </div>

      </div>

    `;

  }).join("");


  container.querySelectorAll("[data-load]").forEach(button => {

    button.addEventListener("click", () => {
      loadQuote(button.dataset.load);
    });

  });


  container.querySelectorAll("[data-copy-share]").forEach(button => {
    button.addEventListener("click", async () => {
      const quote = savedQuotes.find(item => item.id === button.dataset.copyShare);
      if (!quote) return;
      button.disabled = true;
      try {
        const link = await createOrGetPublicQuoteLink(quote);
        await navigator.clipboard.writeText(link);
        button.textContent = currentLanguage === "ru" ? "Скопировано!" : currentLanguage === "lv" ? "Nokopēts!" : "Copied!";
        setTimeout(() => { button.textContent = currentLanguage === "ru" ? "Копировать ссылку" : currentLanguage === "lv" ? "Kopēt saiti" : "Copy link"; }, 1800);
      } catch (error) {
        console.error("Quote link copy failed:", error);
        alert(error.message || "Could not create or copy the link.");
      } finally { button.disabled = false; }
    });
  });

  container.querySelectorAll("[data-email-share]").forEach(button => {
    button.addEventListener("click", async () => {
      const quote = savedQuotes.find(item => item.id === button.dataset.emailShare);
      if (!quote) return;
      if (!quote.customerEmail) {
        alert(currentLanguage === "ru" ? "Сначала добавь Email клиента в предложение." : currentLanguage === "lv" ? "Vispirms pievieno klienta e-pastu piedāvājumam." : "Add the customer email address to this quote first.");
        return;
      }
      button.disabled = true;
      try {
        await createOrGetPublicQuoteLink(quote);
        const { data, error } = await supabaseClient.functions.invoke("quotekit-share", {
          body: { action: "send", token: quote.shareToken, recipient: quote.customerEmail }
        });
        if (error) throw error;
        if (!data?.sent) throw new Error(data?.error || "Email could not be sent.");
        quote.status = "sent";
        saveQuotesToStorage();
        await syncQuoteToCloud(quote);
        updateSavedQuotes();
        alert(currentLanguage === "ru" ? "Предложение отправлено на " + quote.customerEmail : currentLanguage === "lv" ? "Piedāvājums nosūtīts uz " + quote.customerEmail : "Quotation sent to " + quote.customerEmail);
      } catch (error) {
        console.error("Quote email send failed:", error);
        alert(error.message || "Could not send the email.");
      } finally { button.disabled = false; }
    });
  });

  container.querySelectorAll("[data-revoke-share]").forEach(button => {
    button.addEventListener("click", async () => {
      const quote = savedQuotes.find(item => item.id === button.dataset.revokeShare);
      if (!quote?.shareToken) return;
      const prompt = currentLanguage === "ru" ? "Отключить публичную ссылку?" : currentLanguage === "lv" ? "Atsaukt publisko saiti?" : "Revoke this public link?";
      if (!confirm(prompt)) return;
      button.disabled = true;
      try {
        const { error } = await supabaseClient.functions.invoke("quotekit-share", {
          body: { action: "revoke", token: quote.shareToken }
        });
        if (error) throw error;
        quote.shareToken = "";
        saveQuotesToStorage();
        await syncQuoteToCloud(quote);
        updateSavedQuotes();
      } catch (error) {
        console.error("Quote link revoke failed:", error);
        alert(error.message || "Could not revoke the link.");
        button.disabled = false;
      }
    });
  });

  container.querySelectorAll("[data-duplicate]").forEach(button => {

    button.addEventListener("click", () => {
      duplicateQuote(button.dataset.duplicate);
    });

  });


  container.querySelectorAll("[data-delete]").forEach(button => {

    button.addEventListener("click", () => {
      deleteQuote(button.dataset.delete);
    });

  });


  container.querySelectorAll("[data-status]").forEach(select => {

    select.addEventListener("change", () => {

      updateQuoteStatus(
        select.dataset.status,
        select.value
      );

    });

  });

}


// ==================================================
// 24. PUBLIC QUOTE SHARING — v0.13.0
// Public quotations are stored server-side and accessed with random expiring tokens.
// Anyone with an active link can view the shared customer-facing fields.
// ==================================================

function getPublicQuotePayload(quote) {
  const company = quote.company && typeof quote.company === "object" ? quote.company : {};
  return {
    quoteNumber: quote.quoteNumber || "", quoteDate: quote.quoteDate || "",
    validUntil: quote.validUntil || "", currency: quote.currency || "EUR",
    customerName: quote.customerName || "", customerEmail: quote.customerEmail || "",
    customerPhone: quote.customerPhone || "",
    items: Array.isArray(quote.items) ? quote.items.map(item => ({
      description: String(item.description || ""), quantity: Number(item.quantity) || 0,
      price: Number(item.price) || 0
    })) : [],
    total: getQuoteTotal(quote), totals: quote.totals || null,
    status: safeStatus(quote.status), paymentTerms: quote.paymentTerms || "",
    quoteNotes: quote.quoteNotes || "",
    company: {
      name: company.name || "", email: company.email || "", phone: company.phone || "",
      address: company.address || "", registrationNumber: company.registrationNumber || "",
      vatNumber: company.vatNumber || "", color: safeColor(company.color)
    }
  };
}

async function createOrGetPublicQuoteLink(quote) {
  if (!currentUser || !supabaseClient) throw new Error("Sign in to create a secure public link.");
  if (quote.shareToken) {
    const existing = await supabaseClient.functions.invoke("quotekit-share", {
      body: { action: "get", token: quote.shareToken }
    });
    if (!existing.error && existing.data?.quote) {
      const base = window.location.href.split("#")[0].replace(/index\.html?(?:\?.*)?$/i, "");
      return base + "share.html?token=" + encodeURIComponent(quote.shareToken);
    }
    quote.shareToken = "";
  }
  const { data, error } = await supabaseClient.functions.invoke("quotekit-share", {
    body: { action: "create", quoteId: String(quote.id), quote: getPublicQuotePayload(quote) }
  });
  if (error) {
    let serverMessage = "";
    const context = error.context;
    try {
      if (context && typeof context.clone === "function") {
        const payload = await context.clone().json();
        serverMessage = [payload?.error, payload?.details, payload?.hint].filter(Boolean).join(" — ");
      } else if (context && typeof context === "object") {
        serverMessage = [context.message, context.details, context.hint].filter(Boolean).join(" — ");
      } else if (typeof context === "string") {
        serverMessage = context;
      }
    } catch (_) {
      try {
        if (context && typeof context.clone === "function") {
          serverMessage = await context.clone().text();
        }
      } catch (_) {}
    }
    throw new Error(serverMessage || error.message || "Could not create a share link.");
  }
  if (!data?.token) throw new Error(data?.details ? String(data.error || "Share creation failed.") + " — " + data.details : data?.error || "Could not create a share link.");
  quote.shareToken = data.token;
  saveQuotesToStorage();
  await syncQuoteToCloud(quote);
  updateSavedQuotes();
  const base = window.location.href.split("#")[0].replace(/index\.html?(?:\?.*)?$/i, "");
  return base + "share.html?token=" + encodeURIComponent(data.token);
}


// ==================================================
// 24. STATISTICS
// ==================================================

function renderMonthlyAnalytics() {

  const container = $("monthlyAnalytics");
  if (!container) return;

  const now = new Date();
  const months = [];

  for (let offset = 5; offset >= 0; offset -= 1) {
    const date = new Date(now.getFullYear(), now.getMonth() - offset, 1);
    months.push({
      year: date.getFullYear(),
      month: date.getMonth(),
      total: 0,
      accepted: 0,
      label: new Intl.DateTimeFormat(
        currentLanguage === "lv" ? "lv-LV" :
        currentLanguage === "ru" ? "ru-RU" : "en-US",
        { month: "short" }
      ).format(date)
    });
  }

  const monthLookup = new Map(
    months.map((month, index) => [
      `${month.year}-${String(month.month + 1).padStart(2, "0")}`,
      index
    ])
  );

  savedQuotes.forEach(quote => {
    const rawDate = quote.quoteDate || quote.createdAt || quote.created_at;
    if (!rawDate) return;

    const parsedDate = new Date(rawDate);
    if (Number.isNaN(parsedDate.getTime())) return;

    const key = `${parsedDate.getFullYear()}-${String(parsedDate.getMonth() + 1).padStart(2, "0")}`;
    const monthIndex = monthLookup.get(key);
    if (monthIndex === undefined) return;

    months[monthIndex].total += 1;
    if (safeStatus(quote.status) === "accepted") {
      months[monthIndex].accepted += 1;
    }
  });

  const maximum = Math.max(1, ...months.map(month => month.total));
  const hasActivity = months.some(month => month.total > 0);

  if (!hasActivity) {
    container.innerHTML = `<p class="analytics-empty">${escapeHTML(translate("analyticsLoading"))}</p>`;
    return;
  }

  container.innerHTML = months.map(month => {
    const totalHeight = month.total
      ? Math.max(4, (month.total / maximum) * 100)
      : 0;
    const acceptedHeight = month.accepted
      ? Math.max(4, (month.accepted / maximum) * 100)
      : 0;

    return `
      <div class="analytics-month">
        <div class="analytics-bars">
          <div class="analytics-bar analytics-bar-total"
               style="height:${totalHeight}%"
               title="${month.total} ${escapeHTML(translate("allQuotes"))}"></div>
          <div class="analytics-bar analytics-bar-accepted"
               style="height:${acceptedHeight}%"
               title="${month.accepted} ${escapeHTML(translate("acceptedQuotes"))}"></div>
        </div>
        <span class="analytics-month-label">${escapeHTML(month.label)}</span>
        <span class="analytics-month-counts">
          <strong>${month.total}</strong>
          <span>/</span>
          <span>${month.accepted}</span>
        </span>
      </div>
    `;
  }).join("");

}


function updateStatistics() {

  const statusCounts = {
    draft: 0,
    sent: 0,
    accepted: 0,
    rejected: 0
  };

  savedQuotes.forEach(quote => {
    statusCounts[safeStatus(quote.status)] += 1;
  });

  $("statsTotal").textContent = savedQuotes.length;
  $("statsAccepted").textContent = statusCounts.accepted;
  $("statsSent").textContent = statusCounts.sent;
  $("statsRejected").textContent = statusCounts.rejected;

  // Different currencies are displayed separately.
  const totalsByCurrency = {};

  savedQuotes
    .filter(quote => safeStatus(quote.status) === "accepted")
    .forEach(quote => {
      const currency = quote.currency || "EUR";
      totalsByCurrency[currency] =
        (totalsByCurrency[currency] || 0) + getQuoteTotal(quote);
    });

  const currencies = Object.keys(totalsByCurrency);
  const valueText = currencies.length === 0
    ? formatMoney(0, "EUR")
    : currencies.map(currency =>
        formatMoney(totalsByCurrency[currency], currency)
      ).join(" · ");

  $("statsValue").textContent = valueText;

  renderMonthlyAnalytics();

  // Keep the visual breakdown in sync with the same saved quote data.
  ["draft", "sent", "accepted", "rejected"].forEach(status => {
    const suffix = status.charAt(0).toUpperCase() + status.slice(1);
    const countElement = $(`status${suffix}Count`);
    const barElement = $(`status${suffix}Bar`);
    const count = statusCounts[status];

    if (countElement) countElement.textContent = count;
    if (barElement) {
      const percentage = savedQuotes.length
        ? (count / savedQuotes.length) * 100
        : 0;
      barElement.style.width = `${percentage}%`;
    }
  });

}


// ==================================================
// 25. COMPANY PROFILE
// ==================================================

function setProfileFields() {

  $("companyName").value = companyProfile.name || "";

  $("companyEmail").value = companyProfile.email || "";

  $("companyPhone").value = companyProfile.phone || "";

  $("companyAddress").value = companyProfile.address || "";
  $("companyRegistration").value = companyProfile.registrationNumber || "";
  $("companyVat").value = companyProfile.vatNumber || "";
  $("bankName").value = companyProfile.bankName || "";
  $("bankAccount").value = companyProfile.bankAccount || "";
  $("bankSwift").value = companyProfile.bankSwift || "";

  $("companyColor").value = safeColor(companyProfile.color);

}


async function saveCompanyProfile() {

  const updatedProfile = {

    name: $("companyName").value.trim(),

    email: $("companyEmail").value.trim(),

    phone: $("companyPhone").value.trim(),

    address: $("companyAddress").value.trim(),
    registrationNumber: $("companyRegistration").value.trim(),
    vatNumber: $("companyVat").value.trim(),
    bankName: $("bankName").value.trim(),
    bankAccount: $("bankAccount").value.trim(),
    bankSwift: $("bankSwift").value.trim(),

    logo: pendingLogo !== null
      ? pendingLogo
      : companyProfile.logo,

    color: safeColor($("companyColor").value)

  };


  if (!saveProfileToLocal(updatedProfile)) {

    alert(translate("profileError"));

    return;

  }


  companyProfile = updatedProfile;

  activeCompanyProfile = { ...companyProfile };

  pendingLogo = null;


  renderLogoPreview();

  updatePreview();


  if (currentUser) {

    try {

      await saveProfileToCloud(updatedProfile);

      setCloudState("online");

      alert(translate("profileSaved"));

    } catch (error) {

      console.error("Cloud profile save failed:", error);

      setCloudState("warning");

      alert(translate("localSaved"));

    }

  } else {

    setCloudState("offline");

    alert(translate("profileSaved"));

  }

}


// ==================================================
// 26. LOGO UPLOAD
// ==================================================

function handleLogoUpload(event) {

  const file = event.target.files?.[0];

  if (!file) return;


  const allowedTypes = [
    "image/png",
    "image/jpeg",
    "image/webp"
  ];


  if (!allowedTypes.includes(file.type)) {

    alert(translate("logoError"));

    event.target.value = "";

    return;

  }


  if (file.size > 10 * 1024 * 1024) {

    alert("Please select an image smaller than 10 MB.");

    event.target.value = "";

    return;

  }


  const reader = new FileReader();


  reader.onload = () => {

    const image = new Image();


    image.onload = () => {

      try {

        const canvas = document.createElement("canvas");

        const maxSize = 500;

        const scale = Math.min(
          1,
          maxSize / Math.max(image.width, image.height)
        );


        canvas.width = Math.max(
          1,
          Math.round(image.width * scale)
        );

        canvas.height = Math.max(
          1,
          Math.round(image.height * scale)
        );


        const context = canvas.getContext("2d");

        if (!context) {
          throw new Error("Canvas unavailable");
        }


        context.drawImage(
          image,
          0,
          0,
          canvas.width,
          canvas.height
        );


        let compressed = canvas.toDataURL(
          "image/webp",
          0.8
        );


        if (!compressed.startsWith("data:image/webp")) {

          compressed = canvas.toDataURL(
            "image/jpeg",
            0.82
          );

        }


        pendingLogo = compressed;

        renderLogoPreview();


      } catch (error) {

        console.error("Logo processing failed:", error);

        alert(translate("logoError"));

      }

    };


    image.onerror = () => {
      alert(translate("logoError"));
    };


    image.src = reader.result;

  };


  reader.onerror = () => {
    alert(translate("logoError"));
  };


  reader.readAsDataURL(file);

}


function renderLogoPreview() {

  const container = $("logoPreview");

  const logo = pendingLogo !== null
    ? pendingLogo
    : companyProfile.logo;


  if (
    typeof logo === "string" &&
    logo.startsWith("data:image/")
  ) {

    const image = document.createElement("img");

    image.src = logo;

    image.alt = "Company logo preview";

    image.className = "profile-logo-image";

    container.replaceChildren(image);

  } else {

    container.textContent = translate("noLogo");

  }

}


// ==================================================
// 27. BACKUP EXPORT
// ==================================================

function exportBackup() {

  const backup = {

    app: "QuoteKit",

    version: "0.11.0",

    exportedAt: new Date().toISOString(),

    quotes: savedQuotes,

    companyProfile: companyProfile

  };


  try {

    const blob = new Blob(
      [JSON.stringify(backup, null, 2)],
      { type: "application/json" }
    );


    const url = URL.createObjectURL(blob);

    const link = document.createElement("a");

    link.href = url;

    link.download =
      "quotekit-backup-" + localDate() + ".json";


    document.body.appendChild(link);

    link.click();

    link.remove();

    URL.revokeObjectURL(url);


    alert(translate("backupExported"));

  } catch (error) {

    console.error("Backup export failed:", error);

    alert(translate("storageError"));

  }

}


// ==================================================
// 28. BACKUP IMPORT
// ==================================================

async function importBackup(event) {

  const file = event.target.files?.[0];

  if (!file) return;


  try {

    if (file.size > 20 * 1024 * 1024) {
      throw new Error("Backup file too large.");
    }


    const backup = JSON.parse(await file.text());


    if (
      !backup ||
      backup.app !== "QuoteKit" ||
      !Array.isArray(backup.quotes)
    ) {
      throw new Error("Invalid backup.");
    }


    if (!confirm(translate("backupConfirm"))) {
      return;
    }


    const merged = new Map(
      savedQuotes.map(quote => [quote.quoteNumber, quote])
    );


    backup.quotes.forEach(quote => {

      if (!quote || typeof quote !== "object") return;


      const imported = {

        ...quote,

        id: uniqueId(),

        status: safeStatus(quote.status),

        template: safeTemplate(quote.template),

        items: Array.isArray(quote.items)
          ? quote.items.map(item => ({
              id: uniqueId(),
              description: String(item.description || ""),
              quantity: Math.max(0, Number(item.quantity) || 0),
              price: Math.max(0, Number(item.price) || 0)
            }))
          : []

      };


      const number = imported.quoteNumber ||
        getNextQuoteNumber();

      imported.quoteNumber = number;


      if (!merged.has(number)) {
        merged.set(number, imported);
      }

    });


    const previousQuotes = savedQuotes;

    savedQuotes = Array.from(merged.values());


    if (!saveQuotesToStorage()) {

      savedQuotes = previousQuotes;

      throw new Error("Local storage failed.");

    }


    if (currentUser) {

      for (const quote of savedQuotes) {

        await syncQuoteToCloud(quote);

      }

    }


    if (
      backup.companyProfile &&
      typeof backup.companyProfile === "object"
    ) {

      const importedProfile = normalizeProfile(
        backup.companyProfile
      );


      if (saveProfileToLocal(importedProfile)) {

        companyProfile = importedProfile;

        activeCompanyProfile = { ...companyProfile };


        if (currentUser) {
          await saveProfileToCloud(companyProfile);
        }

      }

    }


    updateSavedQuotes();

    updateStatistics();

    setProfileFields();

    renderLogoPreview();

    updatePreview();


    alert(translate("backupImportSuccess"));

  } catch (error) {

    console.error("Backup import failed:", error);

    alert(
      error.message === "Backup file too large."
        ? error.message
        : translate("importBackupError")
    );

  } finally {

    event.target.value = "";

  }

}


// ==================================================
// 29. PRINT / PDF
// ==================================================

function printQuote() {

  updatePreview();

  window.print();

}


// ==================================================
// 30. REQUIRED ELEMENTS
// ==================================================

function checkRequiredElements() {

  const requiredElements = [

    "authScreen",
    "authForm",
    "authEmail",
    "authPassword",
    "authEmailLabel",
    "authPasswordLabel",
    "authSubmit",
    "forgotPasswordButton",
    "passwordRecoveryForm",
    "recoveryPassword",
    "recoveryPasswordConfirm",
    "recoverySubmit",
    "recoveryCancel",
    "authDivider",
    "authFooter",
    "authMessage",
    "authTitle",
    "authSubtitle",
    "authTabLogin",
    "authTabRegister",
    "offlineMode",

    "appShell",

    "pageTitle",
    "pageSubtitle",

    "navCreate",
    "navSaved",
    "navSettings",

    "createSection",
    "savedSection",
    "settingsSection",

    "languageSelect",
    "cloudStatus",
    "userEmail",
    "logoutButton",

    "customerName",
    "customerEmail",
    "customerPhone",

    "quoteNumber",
    "quoteDate",
    "validUntil",
    "quoteStatus",
    "currency",
    "quoteTemplate",

    "itemsContainer",
    "addItem",

    "discountRate",
    "discountType",
    "vatRate",

    "paymentTerms",
    "quoteNotes",

    "newQuote",
    "saveQuote",
    "printQuote",

    "quotePreview",
    "previewContent",

    "savedQuotes",
    "quoteSearch",

    "statsTotal",
    "statsAccepted",
    "statsValue",

    "companyName",
    "companyEmail",
    "companyPhone",
    "companyAddress",
    "companyLogo",
    "companyColor",

    "logoPreview",
    "saveProfile",

    "exportBackup",
    "importBackup"

  ];


  const missing = requiredElements.filter(
    id => !$(id)
  );


  if (missing.length) {

    console.error(
      "QuoteKit is missing HTML elements:",
      missing
    );

    alert(
      "QuoteKit: some HTML elements are missing. Check index.html."
    );

    return false;

  }


  return true;

}


// ==================================================
// 31. APPLICATION START
// ==================================================

document.addEventListener("DOMContentLoaded", async () => {

  if (!checkRequiredElements()) return;


  try {

    await startAuthentication();

  } catch (error) {

    console.error("QuoteKit startup failed:", error);

    showAuthScreen();

    setAuthMessage(
      error.message || "QuoteKit could not start.",
      "error"
    );

  }

});
