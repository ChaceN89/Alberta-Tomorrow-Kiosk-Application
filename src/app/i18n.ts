/**
  File: i18n.ts | Author: Chace Nielson
  Date Created: Oct 23, 2026
  Date Updated: Dec 18, 2026

  Description:
  - Register bundled English and French resources with typed keys.

  Usage:
  - App bootstrap and configuration files coordinate startup, routes, and translations.

  Notes:
  - Contains a lot of json files. anoying in this file, but makes adding text easier and more organized.
 */

// Localization
import i18n from 'i18next'
import { initReactI18next } from 'react-i18next'

// Application code
import { getSavedLanguage } from './language/languagePreference'

// English resources
import enDevelopment from '@/locales/en/development.json'
import enGlobal from '@/locales/en/global.json'
import enAccount from '@/locales/en/account.json'
import enFunfacts from '@/locales/en/funfacts.json'
import enHome from '@/locales/en/home.json'
import enAcknowledgements from '@/locales/en/acknowledgements.json'
import enTutorials from '@/locales/en/tutorials.json'
import enJournal from '@/locales/en/journal.json'
import enTesting from '@/locales/en/modules-dev/module.testing.json'
import enTestingOrdered from '@/locales/en/modules-dev/module.testingOrdered.json'
import enTestingThree from '@/locales/en/modules-dev/module.testingThree.json'
import enModuleTools from '@/locales/en/moduleTools.json'
import enMapping from '@/locales/en/mapping.json'

// French resources
import frDevelopment from '@/locales/fr/development.json'
import frGlobal from '@/locales/fr/global.json'
import frAccount from '@/locales/fr/account.json'
import frFunfacts from '@/locales/fr/funfacts.json'
import frHome from '@/locales/fr/home.json'
import frAcknowledgements from '@/locales/fr/acknowledgements.json'
import frTutorials from '@/locales/fr/tutorials.json'
import frJournal from '@/locales/fr/journal.json'
import frTesting from '@/locales/fr/modules-dev/module.testing.json'
import frTestingOrdered from '@/locales/fr/modules-dev/module.testingOrdered.json'
import frTestingThree from '@/locales/fr/modules-dev/module.testingThree.json'
import frModuleTools from '@/locales/fr/moduleTools.json'
import frMapping from '@/locales/fr/mapping.json'

// Extend i18next with typed resources for better autocompletion and type safety.
declare module 'i18next' {
  interface CustomTypeOptions {
    defaultNS: 'home'
    resources: {
      development: typeof enDevelopment // Add a trailing comment to indicate the type is for English development resources.
      global: typeof enGlobal // English global resources
      account: typeof enAccount
      funfacts: typeof enFunfacts // English funfacts resources
      home: typeof enHome // English home resources
      acknowledgements: typeof enAcknowledgements
      tutorials: typeof enTutorials // English tutorial resources
      journal: typeof enJournal // English journal resources
      mapping: typeof enMapping // English mapping resources
      moduleTools: typeof enModuleTools // English shared module tool resources
      testing: typeof enTesting // English testing module resources
      testingOrdered: typeof enTestingOrdered // English ordered testing module resources
      testingThree: typeof enTestingThree
    }
  }
}

// Initialize i18next with React integration and bundled language resources.
void i18n.use(initReactI18next).init({
  resources: {
    en: {
      development: enDevelopment,
      global: enGlobal,
      account: enAccount,
      funfacts: enFunfacts,
      home: enHome,
      acknowledgements: enAcknowledgements,
      tutorials: enTutorials,
      journal: enJournal,
      mapping: enMapping,
      moduleTools: enModuleTools,
      testing: enTesting,
      testingOrdered: enTestingOrdered,
      testingThree: enTestingThree,
    },
    fr: {
      development: frDevelopment,
      global: frGlobal,
      account: frAccount,
      funfacts: frFunfacts,
      home: frHome,
      acknowledgements: frAcknowledgements,
      tutorials: frTutorials,
      journal: frJournal,
      mapping: frMapping,
      moduleTools: frModuleTools,
      testing: frTesting,
      testingOrdered: frTestingOrdered,
      testingThree: frTestingThree,
    },
  },
  ns: [
    'development',
    'global',
    'account',
    'home',
    'acknowledgements',
    'tutorials',
    'journal',
    'mapping',
    'moduleTools',
    'funfacts',
    'testing',
    'testingOrdered',
    'testingThree',
  ],
  defaultNS: 'home',
  lng: getSavedLanguage(),
  fallbackLng: 'en',
  supportedLngs: ['en', 'fr'],
  interpolation: { escapeValue: false },
})

export default i18n
