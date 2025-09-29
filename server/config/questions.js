// Question structure for Au Pair questionnaire
const questions = {
  personalInfo: {
    title: {
      de: "Persönliche Informationen",
      en: "Personal Information"
    },
    fields: [
      {
        id: "firstName",
        type: "text",
        required: true,
        label: {
          de: "Vorname",
          en: "First Name"
        }
      },
      {
        id: "lastName",
        type: "text",
        required: true,
        label: {
          de: "Nachname",
          en: "Last Name"
        }
      },
      {
        id: "dateOfBirth",
        type: "date",
        required: true,
        label: {
          de: "Geburtsdatum",
          en: "Date of Birth"
        }
      },
      {
        id: "gender",
        type: "select",
        required: true,
        options: [
          { value: "female", label: { de: "Weiblich", en: "Female" } },
          { value: "male", label: { de: "Männlich", en: "Male" } },
          { value: "other", label: { de: "Andere", en: "Other" } }
        ],
        label: {
          de: "Geschlecht",
          en: "Gender"
        }
      },
      {
        id: "nationality",
        type: "text",
        required: true,
        label: {
          de: "Nationalität",
          en: "Nationality"
        }
      },
      {
        id: "countryOfResidence",
        type: "text",
        required: true,
        label: {
          de: "Land des Wohnsitzes",
          en: "Country of Residence"
        }
      },
      {
        id: "email",
        type: "email",
        required: true,
        label: {
          de: "E-Mail-Adresse",
          en: "Email Address"
        }
      },
      {
        id: "phone",
        type: "tel",
        required: true,
        label: {
          de: "Telefonnummer",
          en: "Phone Number"
        }
      }
    ]
  },
  languages: {
    title: {
      de: "Sprachkenntnisse",
      en: "Language Skills"
    },
    fields: [
      {
        id: "nativeLanguage",
        type: "text",
        required: true,
        label: {
          de: "Muttersprache",
          en: "Native Language"
        }
      },
      {
        id: "germanLevel",
        type: "select",
        required: true,
        options: [
          { value: "beginner", label: { de: "Anfänger", en: "Beginner" } },
          { value: "intermediate", label: { de: "Mittelstufe", en: "Intermediate" } },
          { value: "advanced", label: { de: "Fortgeschritten", en: "Advanced" } },
          { value: "fluent", label: { de: "Fließend", en: "Fluent" } }
        ],
        label: {
          de: "Deutschkenntnisse",
          en: "German Language Level"
        }
      },
      {
        id: "englishLevel",
        type: "select",
        required: true,
        options: [
          { value: "beginner", label: { de: "Anfänger", en: "Beginner" } },
          { value: "intermediate", label: { de: "Mittelstufe", en: "Intermediate" } },
          { value: "advanced", label: { de: "Fortgeschritten", en: "Advanced" } },
          { value: "fluent", label: { de: "Fließend", en: "Fluent" } }
        ],
        label: {
          de: "Englischkenntnisse",
          en: "English Language Level"
        }
      },
      {
        id: "otherLanguages",
        type: "textarea",
        required: false,
        label: {
          de: "Weitere Sprachen",
          en: "Other Languages"
        }
      }
    ]
  },
  experience: {
    title: {
      de: "Erfahrung mit Kindern",
      en: "Experience with Children"
    },
    fields: [
      {
        id: "childcareExperience",
        type: "select",
        required: true,
        options: [
          { value: "none", label: { de: "Keine Erfahrung", en: "No Experience" } },
          { value: "little", label: { de: "Wenig Erfahrung", en: "Little Experience" } },
          { value: "moderate", label: { de: "Mittlere Erfahrung", en: "Moderate Experience" } },
          { value: "extensive", label: { de: "Umfangreiche Erfahrung", en: "Extensive Experience" } }
        ],
        label: {
          de: "Betreuungserfahrung",
          en: "Childcare Experience"
        }
      },
      {
        id: "ageGroups",
        type: "checkbox",
        required: true,
        options: [
          { value: "0-2", label: { de: "0-2 Jahre", en: "0-2 years" } },
          { value: "3-5", label: { de: "3-5 Jahre", en: "3-5 years" } },
          { value: "6-10", label: { de: "6-10 Jahre", en: "6-10 years" } },
          { value: "11-15", label: { de: "11-15 Jahre", en: "11-15 years" } },
          { value: "16+", label: { de: "16+ Jahre", en: "16+ years" } }
        ],
        label: {
          de: "Bevorzugte Altersgruppen",
          en: "Preferred Age Groups"
        }
      },
      {
        id: "experienceDescription",
        type: "textarea",
        required: false,
        label: {
          de: "Beschreibung der Erfahrung",
          en: "Experience Description"
        }
      }
    ]
  },
  preferences: {
    title: {
      de: "Präferenzen und Verfügbarkeit",
      en: "Preferences and Availability"
    },
    fields: [
      {
        id: "startDate",
        type: "date",
        required: true,
        label: {
          de: "Gewünschter Starttermin",
          en: "Preferred Start Date"
        }
      },
      {
        id: "duration",
        type: "select",
        required: true,
        options: [
          { value: "6", label: { de: "6 Monate", en: "6 months" } },
          { value: "12", label: { de: "12 Monate", en: "12 months" } },
          { value: "18", label: { de: "18 Monate", en: "18 months" } },
          { value: "24", label: { de: "24 Monate", en: "24 months" } }
        ],
        label: {
          de: "Gewünschte Dauer",
          en: "Preferred Duration"
        }
      },
      {
        id: "workingHours",
        type: "select",
        required: true,
        options: [
          { value: "25", label: { de: "25 Stunden/Woche", en: "25 hours/week" } },
          { value: "30", label: { de: "30 Stunden/Woche", en: "30 hours/week" } },
          { value: "35", label: { de: "35 Stunden/Woche", en: "35 hours/week" } },
          { value: "40", label: { de: "40 Stunden/Woche", en: "40 hours/week" } }
        ],
        label: {
          de: "Gewünschte Arbeitsstunden",
          en: "Preferred Working Hours"
        }
      },
      {
        id: "specialNeeds",
        type: "checkbox",
        required: false,
        options: [
          { value: "disabilities", label: { de: "Kinder mit Behinderungen", en: "Children with disabilities" } },
          { value: "allergies", label: { de: "Kinder mit Allergien", en: "Children with allergies" } },
          { value: "medical", label: { de: "Medizinische Betreuung", en: "Medical care" } },
          { value: "none", label: { de: "Keine besonderen Bedürfnisse", en: "No special needs" } }
        ],
        label: {
          de: "Bereitschaft für besondere Bedürfnisse",
          en: "Willingness for Special Needs"
        }
      }
    ]
  },
  additional: {
    title: {
      de: "Zusätzliche Informationen",
      en: "Additional Information"
    },
    fields: [
      {
        id: "drivingLicense",
        type: "select",
        required: true,
        options: [
          { value: "yes", label: { de: "Ja", en: "Yes" } },
          { value: "no", label: { de: "Nein", en: "No" } }
        ],
        label: {
          de: "Führerschein vorhanden",
          en: "Driving License Available"
        }
      },
      {
        id: "swimming",
        type: "select",
        required: true,
        options: [
          { value: "yes", label: { de: "Ja", en: "Yes" } },
          { value: "no", label: { de: "Nein", en: "No" } }
        ],
        label: {
          de: "Schwimmfähigkeiten",
          en: "Swimming Skills"
        }
      },
      {
        id: "hobbies",
        type: "textarea",
        required: false,
        label: {
          de: "Hobbys und Interessen",
          en: "Hobbies and Interests"
        }
      },
      {
        id: "motivation",
        type: "textarea",
        required: true,
        label: {
          de: "Warum möchten Sie Au Pair werden?",
          en: "Why do you want to become an Au Pair?"
        }
      },
      {
        id: "additionalInfo",
        type: "textarea",
        required: false,
        label: {
          de: "Weitere Informationen",
          en: "Additional Information"
        }
      }
    ]
  }
};

module.exports = questions;

