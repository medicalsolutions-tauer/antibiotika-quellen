const PEDS_DATA = {
  "conditions": {
    "pcap": "Ambulant erworbene Pneumonie (pCAP)",
    "aom": "Akute Otitis media",
    "arsin": "Akute bakterielle Rhinosinusitis",
    "gas": "GAS-Tonsillopharyngitis",
    "zystitis": "Unkomplizierte afebrile Zystitis",
    "haut": "Unkomplizierte Haut- und Weichteilinfektion",
    "mykoplasmen": "Mykoplasmenpneumonie bei dringendem Verdacht"
  },
  "rows": {
    "pcap": {
      "condition": "pcap",
      "label": "Amoxicillin",
      "name": "Ambulant erworbene Pneumonie (pCAP) · nicht schwer",
      "rate": 50,
      "doses": 3,
      "max": 3000,
      "products": [
        [
          250,
          "InfectoMox 250 mg/5 ml"
        ],
        [
          500,
          "InfectoMox 500 mg/5 ml"
        ],
        [
          750,
          "InfectoMox 750 mg/5 ml"
        ]
      ],
      "column": 3,
      "note": "Orales Amoxicillin bei nicht schwerer pCAP, wenn nach klinischer Beurteilung eine antibakterielle Therapie angezeigt ist. Das Testszenario gilt nicht für schwere, komplizierte oder neonatale Verläufe.",
      "days": "5 Tage bei unkomplizierter pCAP.",
      "refs": [
        [
          "AWMF 048-013 · Tabelle 4.1",
          "https://register.awmf.org/assets/guidelines/048-013l_S2k_Management-ambulant-erworbene-Pneumonie-Kinder-Jugendlichen-paediatric-community-acquired_pneumonia-pCAP_2024-01_1.pdf#page=37"
        ],
        [
          "AWMF · Therapiedauer",
          "https://register.awmf.org/assets/guidelines/048-013l_S2k_Management-ambulant-erworbene-Pneumonie-Kinder-Jugendlichen-paediatric-community-acquired_pneumonia-pCAP_2024-01_1.pdf#page=40"
        ],
        [
          "AG ABSaP · § 1.7",
          "https://sbdf236d8e7eba8e8.jimcontent.com/download/version/1773747232/module/8321804664/name/Antibiotika_V4_Jan2026.pdf#page=2"
        ],
        [
          "InfectoMox · Fachinformation § 4.2",
          "https://data-storage.live/data/unsec/fi-infectomox-saft.pdf#page=2"
        ],
        [
          "AmoxiHEXAL · Fachinformation § 4.2",
          "https://mediately-spcs.s3.amazonaws.com/de_web/2107786.pdf#page=3"
        ]
      ],
      "minAge": 6,
      "maxAge": 144,
      "minKg": 5,
      "maxKg": 40,
      "u": "mg"
    },
    "aom": {
      "condition": "aom",
      "label": "Amoxicillin",
      "name": "Akute Otitis media · Kinder",
      "rate": 50,
      "doses": 3,
      "max": 3000,
      "products": [
        [
          250,
          "InfectoMox 250 mg/5 ml"
        ],
        [
          500,
          "InfectoMox 500 mg/5 ml"
        ],
        [
          750,
          "InfectoMox 750 mg/5 ml"
        ]
      ],
      "column": 3,
      "note": "Nicht jede akute Mittelohrentzündung benötigt Antibiotika. Falls eine Antibiose bei unkomplizierter AOM indiziert ist, ist Amoxicillin die erste Wahl. Alter, Verlauf und Risikofaktoren beeinflussen die Therapiedauer.",
      "days": "Ab 2 Jahren 5 Tage im ABSaP-Schema bei gutem Ansprechen.",
      "refs": [
        [
          "AWMF 017-066 · Therapiedauer",
          "https://register.awmf.org/assets/guidelines/017-066l_S2k_Antibiotikatherapie-bei-HNO-Infektionen_2025-09.pdf#page=16"
        ],
        [
          "AWMF · Tabelle Ohr",
          "https://register.awmf.org/assets/guidelines/017-066l_S2k_Antibiotikatherapie-bei-HNO-Infektionen_2025-09.pdf#page=45"
        ],
        [
          "AG ABSaP · § 1.2",
          "https://sbdf236d8e7eba8e8.jimcontent.com/download/version/1773747232/module/8321804664/name/Antibiotika_V4_Jan2026.pdf#page=1"
        ],
        [
          "InfectoMox · Fachinformation § 4.2",
          "https://data-storage.live/data/unsec/fi-infectomox-saft.pdf#page=2"
        ],
        [
          "AmoxiHEXAL · Fachinformation § 4.2",
          "https://mediately-spcs.s3.amazonaws.com/de_web/2107786.pdf#page=3"
        ]
      ],
      "minAge": 6,
      "maxAge": 144,
      "minKg": 5,
      "maxKg": 40,
      "u": "mg",
      "underTwoDays": "Unter 2 Jahren 7 Tage im ABSaP-Schema. Die HNO-Leitlinie nennt 7–10 Tage."
    },
    "arsin": {
      "condition": "arsin",
      "label": "Amoxicillin",
      "name": "Akute bakterielle Rhinosinusitis · Kinder",
      "rate": 50,
      "doses": 3,
      "max": 3000,
      "products": [
        [
          250,
          "InfectoMox 250 mg/5 ml"
        ],
        [
          500,
          "InfectoMox 500 mg/5 ml"
        ],
        [
          750,
          "InfectoMox 750 mg/5 ml"
        ]
      ],
      "column": 3,
      "note": "Bei unkompliziertem Verlauf ist nicht automatisch eine Antibiose angezeigt. Das verknüpfte Testszenario betrifft ausschließlich ausgewählte Fälle mit bereits festgestellter Indikation für orales Amoxicillin, ohne drohende Komplikationen.",
      "days": "5–10 Tage nach Befund und Verlauf.",
      "refs": [
        [
          "AWMF 017-066 · Tabelle Nase und Nasennebenhöhlen",
          "https://register.awmf.org/assets/guidelines/017-066l_S2k_Antibiotikatherapie-bei-HNO-Infektionen_2025-09.pdf#page=48"
        ],
        [
          "AG ABSaP · § 1.4",
          "https://sbdf236d8e7eba8e8.jimcontent.com/download/version/1773747232/module/8321804664/name/Antibiotika_V4_Jan2026.pdf#page=2"
        ],
        [
          "InfectoMox · Fachinformation § 4.2",
          "https://data-storage.live/data/unsec/fi-infectomox-saft.pdf#page=2"
        ],
        [
          "AmoxiHEXAL · Fachinformation § 4.2",
          "https://mediately-spcs.s3.amazonaws.com/de_web/2107786.pdf#page=3"
        ]
      ],
      "minAge": 24,
      "maxAge": 144,
      "minKg": 5,
      "maxKg": 40,
      "u": "mg"
    },
    "gas": {
      "condition": "gas",
      "label": "Benzathin-Penicillin V (oral)",
      "name": "GAS-Tonsillopharyngitis · unkompliziert, ambulant",
      "rate": 50000,
      "doses": 2,
      "max": 1500000,
      "products": [
        [
          750000,
          "InfectoBicillin Saft 750 · 750.000 I.E./5 ml"
        ]
      ],
      "column": 2,
      "note": "Wenn eine orale Penicillintherapie indiziert ist, nennt die AG ABSaP neben Penicillin V auch orales Benzathin-Penicillin V. Nur dieses konkrete orale Testszenario ist im Rechner hinterlegt. Nicht mit i.v. Penicillin G oder injizierbarem Benzathin-Benzylpenicillin verwechseln. Soja- oder Erdnussallergie und hereditäre Fructoseintoleranz ausschließen.",
      "days": "7 Tage laut Fachinformation. Die AG ABSaP nennt 5–7 Tage.",
      "refs": [
        [
          "AWMF 017-024 · Diagnostik und Behandlung",
          "https://register.awmf.org/assets/guidelines/017-024k_S2k_Therapie-Tonsillo-Pharyngitis__2024-03.pdf#page=5"
        ],
        [
          "AG ABSaP · § 1.1",
          "https://sbdf236d8e7eba8e8.jimcontent.com/download/version/1773747232/module/8321804664/name/Antibiotika_V4_Jan2026.pdf#page=1"
        ],
        [
          "InfectoBicillin · Fachinformation § 4.2",
          "https://data-storage.live/data/unsec/fi-infectobicillin-saft.pdf#page=1"
        ]
      ],
      "minAge": 36,
      "maxAge": 144,
      "minKg": 10,
      "maxKg": 40,
      "u": "I.E."
    },
    "penicillin-v": {
      "condition": "gas",
      "label": "Penicillin V-Kalium",
      "name": "GAS-Tonsillopharyngitis · Penicillin V-Kalium",
      "rate": 50000,
      "doses": 3,
      "max": 3000000,
      "products": [
        [
          250000,
          "InfectoCillin 250 · 250.000 I.E./5 ml"
        ],
        [
          300000,
          "InfectoCillin 300 · 300.000 I.E./5 ml"
        ],
        [
          400000,
          "InfectoCillin 400 · 400.000 I.E./5 ml"
        ],
        [
          500000,
          "InfectoCillin 500 · 500.000 I.E./5 ml"
        ]
      ],
      "column": 1,
      "note": "Orales Phenoxymethylpenicillin bei gesicherter Indikation. Den Dosisansatz für den fiktiven Fall ausdrücklich wählen. Rezidive haben ein eigenes Schema.",
      "days": "AG ABSaP 5–7 Tage. Die InfectoCillin-Fachinformation nennt bei Streptococcus pyogenes 10 Tage.",
      "refs": [
        [
          "AG ABSaP 2026 · § 1.1",
          "https://sbdf236d8e7eba8e8.jimcontent.com/download/version/1773747232/module/8321804664/name/Antibiotika_V4_Jan2026.pdf#page=1"
        ],
        [
          "AWMF 017-066 · Dosierung",
          "https://register.awmf.org/assets/guidelines/017-066l_S2k_Antibiotikatherapie-bei-HNO-Infektionen_2025-09.pdf#page=54"
        ],
        [
          "InfectoCillin · Fachinformation §§ 2 und 4.2",
          "https://data-storage.live/data/unsec/fi-infectocillin-saft.pdf#page=1"
        ],
        [
          "InfectoCillin · Dauer bei GAS",
          "https://data-storage.live/data/unsec/fi-infectocillin-saft.pdf#page=3"
        ]
      ],
      "minAge": 36,
      "maxAge": 144,
      "minKg": 10,
      "maxKg": 40,
      "u": "I.E.",
      "rateRange": [
        50000,
        100000
      ]
    },
    "amoxicillin-zweimal": {
      "condition": "aom",
      "label": "Amoxicillin",
      "name": "Akute Otitis media · Amoxicillin zweimal täglich",
      "rate": 90,
      "doses": 2,
      "max": 3000,
      "products": [
        [
          250,
          "InfectoMox 250 mg/5 ml"
        ],
        [
          500,
          "InfectoMox 500 mg/5 ml"
        ],
        [
          750,
          "InfectoMox 750 mg/5 ml"
        ]
      ],
      "column": 4,
      "note": "Explizit gewähltes internationales Hochdosis-Lernschema mit 90 mg/kg/Tag. Die AG ABSaP nennt für die unkomplizierte AOM in Deutschland 50 mg/kg/Tag. Ausgeschlossen sind kürzliche Amoxicillintherapie, eitrige Konjunktivitis, Perforation und Therapieversagen.",
      "days": "Im CPS-Schema 5 Tage ab 2 Jahren bei unkomplizierter AOM.",
      "refs": [
        [
          "Canadian Paediatric Society · Dosierung und Dauer",
          "https://cps.ca/en/documents/position/acute-otitis-media"
        ],
        [
          "AHRQ · Amoxicillin in zwei Gaben",
          "https://www.ahrq.gov/sites/default/files/wysiwyg/antibiotic-use/telemedicine/otitis-media-children-clinician-guide.pdf#page=1"
        ],
        [
          "AG ABSaP 2026 · § 1.2 · deutsches Vergleichsschema",
          "https://sbdf236d8e7eba8e8.jimcontent.com/download/version/1773747232/module/8321804664/name/Antibiotika_V4_Jan2026.pdf#page=1"
        ],
        [
          "InfectoMox · Fachinformation § 4.2",
          "https://data-storage.live/data/unsec/fi-infectomox-saft.pdf#page=2"
        ]
      ],
      "minAge": 6,
      "maxAge": 144,
      "minKg": 5,
      "maxKg": 40,
      "u": "mg",
      "underTwoDays": "Im CPS-Schema 10 Tage bei Kindern unter 2 Jahren.",
      "stopAboveCap": true
    },
    "amoxiclav": {
      "condition": "aom",
      "label": "Amoxicillin + Clavulansäure",
      "name": "Akute Otitis media · Amoxicillin/Clavulansäure 7:1",
      "rate": 25,
      "doses": 2,
      "max": null,
      "products": [
        [
          400,
          "Amoclav 400 mg + 57 mg/5 ml"
        ]
      ],
      "column": 5,
      "note": "Nur bei gezielt gewählter Kombination mit 400 mg Amoxicillin und 57 mg Clavulansäure je 5 ml. Eingegeben wird der Amoxicillin-Anteil im regulären Bereich der Fachinformation. Eine frühere Gelbsucht oder Leberstörung durch diese Kombination schließt das Beispiel aus.",
      "days": "Nach Alter, Verlauf und Erreger festlegen. Laut Fachinformation spätestens vor Überschreiten von 14 Tagen erneut beurteilen.",
      "refs": [
        [
          "Amoclav 400 + 57 · Fachinformation § 4.2",
          "https://mediately-spcs.s3.amazonaws.com/de_web/2158918.pdf#page=2"
        ],
        [
          "AWMF 017-066 · Ohr",
          "https://register.awmf.org/assets/guidelines/017-066l_S2k_Antibiotikatherapie-bei-HNO-Infektionen_2025-09.pdf#page=45"
        ]
      ],
      "minAge": 6,
      "maxAge": 144,
      "minKg": 5,
      "maxKg": 40,
      "u": "mg",
      "rateRange": [
        25,
        45
      ],
      "clavPer5": 57
    },
    "trimethoprim": {
      "condition": "zystitis",
      "label": "Trimethoprim",
      "name": "Afebrile Zystitis · Trimethoprim als Monopräparat",
      "rate": 6,
      "doses": 2,
      "max": 400,
      "products": [
        [
          50,
          "InfectoTrimet 50 mg/5 ml"
        ],
        [
          100,
          "InfectoTrimet 100 mg/5 ml"
        ]
      ],
      "column": 6,
      "note": "Nur unkomplizierte untere Harnwegsinfektion mit empfindlichem Erreger. Fieber, Pyelonephritis und Prophylaxe sind ausgeschlossen. Gewichtsbezogene Rechnung nach AG ABSaP. Die Fachinformation zeigt zusätzlich gerundete Stufen.",
      "days": "3–5 Tage nach AG ABSaP.",
      "refs": [
        [
          "AG ABSaP 2026 · § 2.1 Zystitis",
          "https://sbdf236d8e7eba8e8.jimcontent.com/download/version/1773747232/module/8321804664/name/Antibiotika_V4_Jan2026.pdf#page=3"
        ],
        [
          "InfectoTrimet · Fachinformation § 4.2",
          "https://data-storage.live/data/unsec/fi-infectotrimet-saft.pdf#page=1"
        ],
        [
          "AWMF · Harnwegsinfektionen im Kindesalter",
          "https://register.awmf.org/de/leitlinien/detail/166-004"
        ]
      ],
      "minAge": 24,
      "maxAge": 144,
      "minKg": 5,
      "maxKg": 40,
      "u": "mg"
    },
    "cefaclor": {
      "condition": "haut",
      "label": "Cefaclor",
      "name": "Empfindliche Haut-/Weichteilinfektion · Cefaclor",
      "rate": 30,
      "doses": 3,
      "max": 1000,
      "products": [
        [
          125,
          "Cefaclor Aristo 125 mg/5 ml"
        ],
        [
          250,
          "Cefaclor Aristo forte 250 mg/5 ml"
        ]
      ],
      "column": 7,
      "note": "Nur bereits gezielt gewählte orale Behandlung einer unkomplizierten Infektion. Das Beispiel verwendet die Normaldosierung. Ab 6 Jahren gilt die Altersstufe der Fachinformation.",
      "days": "In der Regel 7–10 Tage. Bei Infektion mit β-hämolysierenden Streptokokken mindestens 10 Tage.",
      "refs": [
        [
          "Cefaclor Aristo · Fachinformation § 4.2",
          "https://fachinformation.srz.de/pdf/aristo/cefacloraristocefacloraristoforte.pdf#page=1"
        ],
        [
          "Cefaclor Aristo · Therapiedauer",
          "https://fachinformation.srz.de/pdf/aristo/cefacloraristocefacloraristoforte.pdf#page=2"
        ],
        [
          "AG ABSaP 2026 · § 3.2 Impetigo",
          "https://sbdf236d8e7eba8e8.jimcontent.com/download/version/1773747232/module/8321804664/name/Antibiotika_V4_Jan2026.pdf#page=3"
        ]
      ],
      "minAge": 12,
      "maxAge": 120,
      "minKg": 5,
      "maxKg": 40,
      "u": "mg",
      "fixedAge": {
        "months": 72,
        "single": 250
      }
    },
    "cefuroximaxetil": {
      "condition": "haut",
      "label": "Cefuroximaxetil",
      "name": "Empfindliche Haut-/Weichteilinfektion · Cefuroximaxetil",
      "rate": 30,
      "doses": 2,
      "max": 500,
      "products": [
        [
          125,
          "Cefurox Basics 125 mg Cefuroxim/5 ml"
        ]
      ],
      "column": 8,
      "note": "Orale Suspension bei unkomplizierter empfindlicher Haut-/Weichteilinfektion. Die Dosis bezieht sich auf Cefuroxim. Mit einer Mahlzeit einnehmen. Suspension und Tabletten sind nicht mg für mg austauschbar.",
      "days": "Üblicherweise 7 Tage, laut Fachinformation 5–10 Tage.",
      "refs": [
        [
          "Cefurox Basics · Fachinformation, Tabelle 2",
          "https://www.sun-pharmaceuticals.de/wp-content/uploads/2024/05/de-spc-cefuroxbasicssusp042023clean_public.pdf#page=2"
        ]
      ],
      "minAge": 3,
      "maxAge": 144,
      "minKg": 5,
      "maxKg": 40,
      "u": "mg"
    },
    "azithromycin": {
      "condition": "aom",
      "label": "Azithromycin",
      "name": "Akute Otitis media · Azithromycin im Dreitagesschema",
      "rate": 10,
      "doses": 1,
      "max": 500,
      "products": [
        [
          200,
          "Azithromycin 200 mg/5 ml · Zithromax / ratiopharm"
        ]
      ],
      "column": 9,
      "note": "Nur bei begründeter Wahl eines Makrolids als Alternative. Das Dreitagesschema und seine gewichtsabhängigen Obergrenzen gelten für diese Indikation. Verlängerte QT-Zeit, relevante Interaktionen und Lebererkrankung ausschließen.",
      "days": "3 Tage mit je einer Gabe.",
      "refs": [
        [
          "AWMF 017-066 · Alternativen bei AOM",
          "https://register.awmf.org/assets/guidelines/017-066l_S2k_Antibiotikatherapie-bei-HNO-Infektionen_2025-09.pdf#page=45"
        ],
        [
          "EU-Produktinformation · Dreitagesschema",
          "https://ec.europa.eu/health/documents/community-register/2025/20250908166972/anx_166972_de.pdf#page=102"
        ],
        [
          "EU-Produktinformation · Gewichtstabelle",
          "https://ec.europa.eu/health/documents/community-register/2025/20250908166972/anx_166972_de.pdf#page=104"
        ],
        [
          "Azithromycin-ratiopharm · Fachinformation",
          "https://www.fachinfo.de/fi/pdf/010322/azithromycin-ratiopharm-r-200-mg-5-ml#page=3"
        ]
      ],
      "minAge": 6,
      "maxAge": 144,
      "minKg": 9,
      "maxKg": 45,
      "u": "mg",
      "weightCaps": [
        [
          16,
          25,
          200
        ],
        [
          26,
          35,
          300
        ],
        [
          36,
          45,
          400
        ]
      ]
    },
    "clarithromycin": {
      "condition": "mykoplasmen",
      "label": "Clarithromycin",
      "name": "Mykoplasmenpneumonie · Clarithromycin",
      "rate": 15,
      "doses": 2,
      "max": 1000,
      "products": [
        [
          125,
          "Klacid 125 mg/5 ml"
        ],
        [
          250,
          "Klacid Saft Forte 250 mg/5 ml"
        ]
      ],
      "column": 10,
      "note": "Nur bei dringendem Mykoplasmenverdacht und deutlichem Krankheitsgefühl im Altersfenster der AG ABSaP. Der Rechner verwendet das mg/kg-Schema. Die gerundeten Präparatetabellen unterscheiden sich. QT-Zeit und Wechselwirkungen, insbesondere über CYP3A, prüfen.",
      "days": "5 Tage in diesem ABSaP-Szenario.",
      "refs": [
        [
          "AG ABSaP 2026 · § 1.7 · Mykoplasmen",
          "https://sbdf236d8e7eba8e8.jimcontent.com/download/version/1773747232/module/8321804664/name/Antibiotika_V4_Jan2026.pdf#page=2"
        ],
        [
          "Klacid · Fachinformation",
          "https://www.fachinfo.de/fi/pdf/000897/klacid-saft#page=1"
        ],
        [
          "Klacid Saft Forte · Fachinformation",
          "https://www.fachinfo.de/fi/pdf/000883/klacid-saft-forte-250-mg-5-ml#page=1"
        ]
      ],
      "minAge": 61,
      "maxAge": 96,
      "minKg": 12,
      "maxKg": 40,
      "u": "mg"
    },
    "cefpodoxim": {
      "condition": "zystitis",
      "label": "Cefpodoxim",
      "name": "Empfindliche unkomplizierte Harnwegsinfektion · Cefpodoxim",
      "rate": 8,
      "doses": 2,
      "max": 200,
      "products": [
        [
          40,
          "Orelox junior 40 mg Cefpodoxim/5 ml"
        ]
      ],
      "column": 11,
      "note": "Gezielte orale Therapie bei empfindlichem Erreger mit Cefpodoximproxetil. Die Dosis bezieht sich auf Cefpodoxim. Mit einer Mahlzeit einnehmen. Phenylketonurie ausschließen. Für Pyelonephritis beschreibt die AG ABSaP ein anderes Schema.",
      "days": "Für dieses Fachinformationsbeispiel üblicherweise 5–10 Tage, abhängig von Erkrankung und Verlauf.",
      "refs": [
        [
          "Orelox junior · Fachinformation § 4.2",
          "https://www.daiichi-sankyo.de/fileadmin/daiichi-sankyo-contents/DS_DE/Downloads/Products/FI_Stand_DEZ_2021/Orelox_junior_40mg-5ml_Juni_2020.pdf#page=1"
        ],
        [
          "Orelox junior · Therapiedauer",
          "https://www.daiichi-sankyo.de/fileadmin/daiichi-sankyo-contents/DS_DE/Downloads/Products/FI_Stand_DEZ_2021/Orelox_junior_40mg-5ml_Juni_2020.pdf#page=1"
        ],
        [
          "AG ABSaP 2026 · § 2.2 · Abgrenzung Pyelonephritis",
          "https://sbdf236d8e7eba8e8.jimcontent.com/download/version/1773747232/module/8321804664/name/Antibiotika_V4_Jan2026.pdf#page=3"
        ],
        [
          "AWMF · Harnwegsinfektionen im Kindesalter",
          "https://register.awmf.org/de/leitlinien/detail/166-004"
        ]
      ],
      "minAge": 1,
      "maxAge": 144,
      "minKg": 5,
      "maxKg": 40,
      "u": "mg"
    }
  }
};
if (typeof module !== 'undefined') module.exports = PEDS_DATA;
