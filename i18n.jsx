import { createContext, useContext, useState } from 'react'

const TRANSLATIONS = {
  en: {
    // Login
    loginSubtitle: 'Solar project tracking for the store.',
    usernameLabel: 'Username, phone or email',
    passwordLabel: 'Password or PIN',
    signIn: 'Sign in',
    signingIn: 'Signing in…',
    staffHint: 'Staff sign in with their username.',
    customerHint: 'Customers sign in with their phone number or email and the PIN the store gave them.',
    logOut: 'Log out',
    loading: 'Loading…',

    // Customer list
    customersTitle: 'Customers',
    projectsCount: '{n} project(s) in the pipeline',
    search: 'Search…',
    addCustomer: 'Add customer',
    newCustomer: 'New customer',
    customerNameReq: 'Customer name *',
    phone: 'Phone',
    address: 'Address',
    email: 'Email',
    contractValue: 'Contract value (₹)',
    saveCustomer: 'Save customer',
    saving: 'Saving…',
    cancel: 'Cancel',
    thCustomer: 'Customer',
    thStage: 'Stage',
    contract: 'Contract',
    paid: 'Paid',
    outstanding: 'Outstanding',
    noCustomersSearch: 'No customers match your search.',
    noCustomers: 'No customers yet.',
    addFirst: ' Add the first one to get started.',

    // Customer detail
    backToCustomers: '← Customers',
    noContact: 'No contact details yet',
    panel_sales: 'Sales & intake',
    panel_surveyor: 'Site survey',
    panel_pspcl: 'PSPCL net-metering',
    panel_inventory: 'Inventory',
    panel_accountant: 'Payments',
    panel_installer: 'Pipeline stage',
    f_name: 'Customer name',
    f_roof: 'Roof area (sq ft)',
    f_shading: 'Shading footprint',
    f_pspcl: 'Grid clearance status',
    f_inventory: 'Hardware track status',
    f_paid: 'Amount paid (₹)',
    f_stage: 'Project stage',
    stageOption: 'Stage {num}: {name}',
    saveChanges: 'Save changes',
    saved: 'Saved',
    overviewTitle: 'Project overview',
    ovRoof: 'Roof area',
    ovShading: 'Shading',
    ovPspcl: 'PSPCL',
    ovHardware: 'Hardware',
    sqft: '{n} sq ft',
    portalAccessTitle: 'Customer portal access',
    portalAccessText:
      'The customer can track this order themselves on this website using these details:',
    portalPin: 'PIN',
    generatePin: 'Generate new PIN',
    generatingPin: 'Generating…',
    activity: 'Activity',
    noActivity: 'No activity recorded yet.',
    roleNote:
      'You are signed in as {name}. You only see your own section — the rest is read-only.',

    // Customer portal
    portalGreeting: 'Sat Sri Akal, {name} ji',
    portalSubtitle: 'Here is the latest on your solar installation.',
    orderStatus: 'Your order status',
    stepOf: 'Step {a} of {b} · {name}',
    totalPrice: 'Total price',
    youPaid: 'You have paid',
    stillToPay: 'Still to pay',
    fullyPaid: 'Fully paid — thank you.',
    orderUpdates: 'Order updates',
    pspclRow: 'PSPCL net-metering',
    hardwareRow: 'Your solar hardware',
    questions: 'Questions? Call the store and we will be happy to help.',
    loadingOrder: 'Loading your order…',

    // Roles
    role_owner: 'Owner',
    role_sales: 'Sales Executive',
    role_surveyor: 'Site Surveyor',
    role_pspcl: 'PSPCL Desk',
    role_inventory: 'Inventory Controller',
    role_accountant: 'Firm Accountant',
    role_installer: 'Installation Lead',
    role_customer: 'Customer',

    stages: ['Order Booked', 'Site Survey', 'Permitting & Approvals', 'Installation', 'Grid Tie-In'],
    stageMessages: {
      1: 'Your order is booked! Our team is preparing your project file and getting things ready.',
      2: 'Our surveyor is measuring your roof and sunlight to design the best solar system for your home.',
      3: 'Your net-metering paperwork is with PSPCL for approval. We will update you as soon as it clears.',
      4: 'Panels and hardware are being installed at your property by our crew.',
      5: 'Your solar system is live and feeding power to the grid. Congratulations!',
    },
    values: {},
  },

  pa: {
    // Login
    loginSubtitle: 'ਸਟੋਰ ਲਈ ਸੋਲਰ ਪ੍ਰੋਜੈਕਟ ਟਰੈਕਿੰਗ।',
    usernameLabel: 'ਯੂਜ਼ਰਨੇਮ, ਫ਼ੋਨ ਜਾਂ ਈਮੇਲ',
    passwordLabel: 'ਪਾਸਵਰਡ ਜਾਂ ਪਿੰਨ',
    signIn: 'ਸਾਈਨ ਇਨ ਕਰੋ',
    signingIn: 'ਸਾਈਨ ਇਨ ਹੋ ਰਿਹਾ ਹੈ…',
    staffHint: 'ਸਟਾਫ਼ ਆਪਣੇ ਯੂਜ਼ਰਨੇਮ ਨਾਲ ਸਾਈਨ ਇਨ ਕਰਦੇ ਹਨ।',
    customerHint: 'ਗਾਹਕ ਆਪਣੇ ਫ਼ੋਨ ਨੰਬਰ ਜਾਂ ਈਮੇਲ ਅਤੇ ਸਟੋਰ ਵੱਲੋਂ ਦਿੱਤੇ ਪਿੰਨ ਨਾਲ ਸਾਈਨ ਇਨ ਕਰਦੇ ਹਨ।',
    logOut: 'ਲੌਗ ਆਊਟ',
    loading: 'ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ…',

    // Customer list
    customersTitle: 'ਗਾਹਕ',
    projectsCount: 'ਪਾਈਪਲਾਈਨ ਵਿੱਚ {n} ਪ੍ਰੋਜੈਕਟ',
    search: 'ਖੋਜੋ…',
    addCustomer: 'ਗਾਹਕ ਜੋੜੋ',
    newCustomer: 'ਨਵਾਂ ਗਾਹਕ',
    customerNameReq: 'ਗਾਹਕ ਦਾ ਨਾਮ *',
    phone: 'ਫ਼ੋਨ',
    address: 'ਪਤਾ',
    email: 'ਈਮੇਲ',
    contractValue: 'ਕੰਟਰੈਕਟ ਮੁੱਲ (₹)',
    saveCustomer: 'ਗਾਹਕ ਸੇਵ ਕਰੋ',
    saving: 'ਸੇਵ ਹੋ ਰਿਹਾ ਹੈ…',
    cancel: 'ਰੱਦ ਕਰੋ',
    thCustomer: 'ਗਾਹਕ',
    thStage: 'ਪੜਾਅ',
    contract: 'ਕੰਟਰੈਕਟ',
    paid: 'ਭੁਗਤਾਨ ਹੋਇਆ',
    outstanding: 'ਬਕਾਇਆ',
    noCustomersSearch: 'ਤੁਹਾਡੀ ਖੋਜ ਨਾਲ ਕੋਈ ਗਾਹਕ ਨਹੀਂ ਮਿਲਿਆ।',
    noCustomers: 'ਅਜੇ ਕੋਈ ਗਾਹਕ ਨਹੀਂ।',
    addFirst: ' ਸ਼ੁਰੂ ਕਰਨ ਲਈ ਪਹਿਲਾ ਗਾਹਕ ਜੋੜੋ।',

    // Customer detail
    backToCustomers: '← ਗਾਹਕ',
    noContact: 'ਅਜੇ ਕੋਈ ਸੰਪਰਕ ਵੇਰਵੇ ਨਹੀਂ',
    panel_sales: 'ਵਿਕਰੀ ਅਤੇ ਜਾਣਕਾਰੀ',
    panel_surveyor: 'ਸਾਈਟ ਸਰਵੇਖਣ',
    panel_pspcl: 'PSPCL ਨੈੱਟ-ਮੀਟਰਿੰਗ',
    panel_inventory: 'ਇਨਵੈਂਟਰੀ',
    panel_accountant: 'ਭੁਗਤਾਨ',
    panel_installer: 'ਪ੍ਰੋਜੈਕਟ ਪੜਾਅ',
    f_name: 'ਗਾਹਕ ਦਾ ਨਾਮ',
    f_roof: 'ਛੱਤ ਦਾ ਖੇਤਰ (ਵਰਗ ਫੁੱਟ)',
    f_shading: 'ਛਾਂ ਦੀ ਸਥਿਤੀ',
    f_pspcl: 'ਗਰਿੱਡ ਮਨਜ਼ੂਰੀ ਸਥਿਤੀ',
    f_inventory: 'ਹਾਰਡਵੇਅਰ ਸਥਿਤੀ',
    f_paid: 'ਭੁਗਤਾਨ ਕੀਤੀ ਰਕਮ (₹)',
    f_stage: 'ਪ੍ਰੋਜੈਕਟ ਪੜਾਅ',
    stageOption: 'ਪੜਾਅ {num}: {name}',
    saveChanges: 'ਤਬਦੀਲੀਆਂ ਸੇਵ ਕਰੋ',
    saved: 'ਸੇਵ ਹੋ ਗਿਆ',
    overviewTitle: 'ਪ੍ਰੋਜੈਕਟ ਝਲਕ',
    ovRoof: 'ਛੱਤ ਖੇਤਰ',
    ovShading: 'ਛਾਂ',
    ovPspcl: 'PSPCL',
    ovHardware: 'ਹਾਰਡਵੇਅਰ',
    sqft: '{n} ਵਰਗ ਫੁੱਟ',
    portalAccessTitle: 'ਗਾਹਕ ਪੋਰਟਲ ਪਹੁੰਚ',
    portalAccessText: 'ਗਾਹਕ ਇਨ੍ਹਾਂ ਵੇਰਵਿਆਂ ਨਾਲ ਇਸ ਵੈੱਬਸਾਈਟ ਤੇ ਆਪਣਾ ਆਰਡਰ ਖੁਦ ਦੇਖ ਸਕਦਾ ਹੈ:',
    portalPin: 'ਪਿੰਨ',
    generatePin: 'ਨਵਾਂ ਪਿੰਨ ਬਣਾਓ',
    generatingPin: 'ਬਣ ਰਿਹਾ ਹੈ…',
    activity: 'ਗਤੀਵਿਧੀ',
    noActivity: 'ਹਾਲੇ ਕੋਈ ਗਤੀਵਿਧੀ ਨਹੀਂ।',
    roleNote: 'ਤੁਸੀਂ {name} ਵਜੋਂ ਸਾਈਨ ਇਨ ਹੋ। ਤੁਸੀਂ ਸਿਰਫ਼ ਆਪਣਾ ਹਿੱਸਾ ਬਦਲ ਸਕਦੇ ਹੋ — ਬਾਕੀ ਸਿਰਫ਼ ਦੇਖਣ ਲਈ ਹੈ।',

    // Customer portal
    portalGreeting: 'ਸਤ ਸ੍ਰੀ ਅਕਾਲ, {name} ਜੀ',
    portalSubtitle: 'ਤੁਹਾਡੀ ਸੋਲਰ ਇੰਸਟਾਲੇਸ਼ਨ ਦੀ ਤਾਜ਼ਾ ਜਾਣਕਾਰੀ।',
    orderStatus: 'ਤੁਹਾਡੇ ਆਰਡਰ ਦੀ ਸਥਿਤੀ',
    stepOf: 'ਪੜਾਅ {a} / {b} · {name}',
    totalPrice: 'ਕੁੱਲ ਕੀਮਤ',
    youPaid: 'ਤੁਸੀਂ ਭੁਗਤਾਨ ਕੀਤਾ',
    stillToPay: 'ਬਾਕੀ ਰਕਮ',
    fullyPaid: 'ਪੂਰਾ ਭੁਗਤਾਨ ਹੋ ਗਿਆ — ਧੰਨਵਾਦ।',
    orderUpdates: 'ਆਰਡਰ ਅੱਪਡੇਟ',
    pspclRow: 'PSPCL ਨੈੱਟ-ਮੀਟਰਿੰਗ',
    hardwareRow: 'ਤੁਹਾਡਾ ਸੋਲਰ ਹਾਰਡਵੇਅਰ',
    questions: 'ਕੋਈ ਸਵਾਲ? ਸਟੋਰ ਨੂੰ ਫ਼ੋਨ ਕਰੋ, ਅਸੀਂ ਮਦਦ ਲਈ ਹਾਜ਼ਰ ਹਾਂ।',
    loadingOrder: 'ਤੁਹਾਡਾ ਆਰਡਰ ਲੋਡ ਹੋ ਰਿਹਾ ਹੈ…',

    // Roles
    role_owner: 'ਮਾਲਕ',
    role_sales: 'ਸੇਲਜ਼',
    role_surveyor: 'ਸਰਵੇਅਰ',
    role_pspcl: 'PSPCL ਡੈਸਕ',
    role_inventory: 'ਇਨਵੈਂਟਰੀ',
    role_accountant: 'ਅਕਾਊਂਟੈਂਟ',
    role_installer: 'ਇੰਸਟਾਲਰ',
    role_customer: 'ਗਾਹਕ',

    stages: ['ਆਰਡਰ ਬੁੱਕ ਹੋਇਆ', 'ਸਾਈਟ ਸਰਵੇਖਣ', 'ਮਨਜ਼ੂਰੀਆਂ', 'ਇੰਸਟਾਲੇਸ਼ਨ', 'ਗਰਿੱਡ ਕੁਨੈਕਸ਼ਨ'],
    stageMessages: {
      1: 'ਤੁਹਾਡਾ ਆਰਡਰ ਬੁੱਕ ਹੋ ਗਿਆ ਹੈ! ਸਾਡੀ ਟੀਮ ਤੁਹਾਡੀ ਪ੍ਰੋਜੈਕਟ ਫਾਈਲ ਤਿਆਰ ਕਰ ਰਹੀ ਹੈ।',
      2: 'ਸਾਡਾ ਸਰਵੇਅਰ ਤੁਹਾਡੇ ਘਰ ਲਈ ਵਧੀਆ ਸੋਲਰ ਸਿਸਟਮ ਡਿਜ਼ਾਈਨ ਕਰਨ ਲਈ ਛੱਤ ਅਤੇ ਧੁੱਪ ਦੀ ਜਾਂਚ ਕਰ ਰਿਹਾ ਹੈ।',
      3: 'ਤੁਹਾਡੇ ਨੈੱਟ-ਮੀਟਰਿੰਗ ਦਸਤਾਵੇਜ਼ ਮਨਜ਼ੂਰੀ ਲਈ PSPCL ਕੋਲ ਹਨ। ਮਨਜ਼ੂਰ ਹੁੰਦੇ ਹੀ ਅਸੀਂ ਦੱਸਾਂਗੇ।',
      4: 'ਸਾਡੀ ਟੀਮ ਤੁਹਾਡੇ ਘਰ ਪੈਨਲ ਅਤੇ ਹਾਰਡਵੇਅਰ ਲਗਾ ਰਹੀ ਹੈ।',
      5: 'ਤੁਹਾਡਾ ਸੋਲਰ ਸਿਸਟਮ ਚਾਲੂ ਹੈ ਅਤੇ ਗਰਿੱਡ ਨੂੰ ਬਿਜਲੀ ਦੇ ਰਿਹਾ ਹੈ। ਵਧਾਈਆਂ!',
    },
    // Translations for status values stored in English in the database
    values: {
      'Not surveyed yet': 'ਹਾਲੇ ਸਰਵੇਖਣ ਨਹੀਂ ਹੋਇਆ',
      'Optimal (0-5%)': 'ਉੱਤਮ (0-5%)',
      'Moderate (5-15%)': 'ਦਰਮਿਆਨੀ (5-15%)',
      'Heavy (15%+) - Revision Needed': 'ਜ਼ਿਆਦਾ (15%+) - ਮੁੜ ਵਿਚਾਰ ਚਾਹੀਦਾ',
      'Not started': 'ਸ਼ੁਰੂ ਨਹੀਂ ਹੋਇਆ',
      'Documents Lodged': 'ਦਸਤਾਵੇਜ਼ ਜਮ੍ਹਾਂ ਹੋ ਗਏ',
      'Feasibility Cleared': 'ਫੀਜ਼ੀਬਿਲਟੀ ਮਨਜ਼ੂਰ',
      'Net-Meter Ready for Installation': 'ਨੈੱਟ-ਮੀਟਰ ਇੰਸਟਾਲੇਸ਼ਨ ਲਈ ਤਿਆਰ',
      'Grid Commissioning Certified': 'ਗਰਿੱਡ ਚਾਲੂ ਪ੍ਰਮਾਣਿਤ',
      'Unallocated in stock': 'ਸਟਾਕ ਵਿੱਚ, ਅਲਾਟ ਨਹੀਂ',
      'Tier-1 Panels Allocated & Staged': 'ਪੈਨਲ ਅਲਾਟ ਅਤੇ ਤਿਆਰ',
      'Dispatched to Field Location': 'ਸਾਈਟ ਤੇ ਭੇਜ ਦਿੱਤਾ ਗਿਆ',
    },
  },
}

const LangContext = createContext(null)

export function LanguageProvider({ children }) {
  const [lang, setLangState] = useState(() => localStorage.getItem('lang') || 'en')

  function setLang(next) {
    setLangState(next)
    localStorage.setItem('lang', next)
  }

  return <LangContext.Provider value={{ lang, setLang }}>{children}</LangContext.Provider>
}

// eslint-disable-next-line react-refresh/only-export-components
export function useLang() {
  const { lang, setLang } = useContext(LangContext)
  const dict = TRANSLATIONS[lang] || TRANSLATIONS.en

  function t(key, vars) {
    let s = dict[key] ?? TRANSLATIONS.en[key] ?? key
    if (vars) {
      for (const [k, v] of Object.entries(vars)) s = s.replaceAll(`{${k}}`, v)
    }
    return s
  }

  // Translate a status value stored in English in the database
  function tValue(value) {
    return dict.values[value] || value
  }

  return { lang, setLang, t, tValue, stages: dict.stages, stageMessages: dict.stageMessages }
}
