export const INITIAL_COURSES = [
  {
    id: "course-dv",
    name: "DESARROLLO DE VIDEOJUEGOS",
    code: "DV101",
    color: "#6366f1", // Indigo
    nrcs: [
      {
        nrc: "30188 / 30187",
        section: "Opción 1",
        teacher: "PEÑA, G. / TORRES, M.",
        shift: "Tarde / Noche",
        modality: "Física",
        block: "A",
        vacancies: 35,
        schedules: [
          { day: "Martes", startTime: "15:40", endTime: "17:09", classroom: "H704", teacher: "PEÑA, GARCIA GUILLERMO EDUARDO", nrc: "30188" },
          { day: "Viernes", startTime: "19:00", endTime: "21:59", classroom: "J205", teacher: "TORRES, VARGAS MIGUEL", nrc: "30187" }
        ]
      },
      {
        nrc: "30192 / 30191",
        section: "Opción 2",
        teacher: "PEÑA, G. / TORRES, M.",
        shift: "Tarde / Mañana",
        modality: "Física",
        block: "A",
        vacancies: 35,
        schedules: [
          { day: "Jueves", startTime: "17:20", endTime: "18:49", classroom: "H607", teacher: "PEÑA, GARCIA GUILLERMO EDUARDO", nrc: "30192" },
          { day: "Sábado", startTime: "10:20", endTime: "11:49", classroom: "J301", teacher: "TORRES, VARGAS MIGUEL", nrc: "30191" },
          { day: "Sábado", startTime: "12:00", endTime: "13:29", classroom: "J301", teacher: "TORRES, VARGAS MIGUEL", nrc: "30191" }
        ]
      },
      {
        nrc: "30190 / 30189",
        section: "Opción 3",
        teacher: "PEÑA, G. / TORRES, M.",
        shift: "Tarde / Mañana",
        modality: "Física",
        block: "A",
        vacancies: 35,
        schedules: [
          { day: "Miércoles", startTime: "15:40", endTime: "17:09", classroom: "G802", teacher: "PEÑA, GARCIA GUILLERMO EDUARDO", nrc: "30190" },
          { day: "Sábado", startTime: "07:00", endTime: "08:29", classroom: "J301", teacher: "TORRES, VARGAS MIGUEL", nrc: "30189" },
          { day: "Sábado", startTime: "08:40", endTime: "10:09", classroom: "J301", teacher: "TORRES, VARGAS MIGUEL", nrc: "30189" }
        ]
      }
    ]
  },
  {
    id: "course-mn",
    name: "MÉTODOS NUMÉRICOS",
    code: "MN201",
    color: "#ec4899", // Pink
    nrcs: [
      {
        nrc: "48695",
        section: "Opción 1 (SAI)",
        teacher: "BLANCAS, SANCHEZ JORDAN DARWIN",
        shift: "Noche",
        modality: "Física",
        block: "A",
        vacancies: 30,
        schedules: [
          { day: "Miércoles", startTime: "19:00", endTime: "20:29", classroom: "I102", teacher: "BLANCAS, SANCHEZ JORDAN DARWIN", nrc: "48695" },
          { day: "Viernes", startTime: "19:00", endTime: "21:59", classroom: "I601", teacher: "BLANCAS, SANCHEZ JORDAN DARWIN", nrc: "48695" }
        ]
      },
      {
        nrc: "48838",
        section: "Opción 2 (CAI)",
        teacher: "BLANCAS, SANCHEZ JORDAN DARWIN",
        shift: "Noche / Tarde",
        modality: "Física",
        block: "A",
        vacancies: 30,
        schedules: [
          { day: "Lunes", startTime: "20:30", endTime: "21:59", classroom: "G803", teacher: "BLANCAS, SANCHEZ JORDAN DARWIN", nrc: "48838" },
          { day: "Sábado", startTime: "14:00", endTime: "15:29", classroom: "I603", teacher: "BLANCAS, SANCHEZ JORDAN DARWIN", nrc: "48838" },
          { day: "Sábado", startTime: "15:40", endTime: "17:09", classroom: "I603", teacher: "BLANCAS, SANCHEZ JORDAN DARWIN", nrc: "48838" }
        ]
      },
      {
        nrc: "48748",
        section: "Opción 3 (SBI)",
        teacher: "BLANCAS, SANCHEZ JORDAN DARWIN",
        shift: "Noche / Tarde",
        modality: "Física",
        block: "A",
        vacancies: 29,
        schedules: [
          { day: "Martes", startTime: "19:00", endTime: "20:29", classroom: "G806", teacher: "BLANCAS, SANCHEZ JORDAN DARWIN", nrc: "48748" },
          { day: "Viernes", startTime: "15:40", endTime: "17:09", classroom: "I501", teacher: "BLANCAS, SANCHEZ JORDAN DARWIN", nrc: "48748" },
          { day: "Viernes", startTime: "17:20", endTime: "18:49", classroom: "I501", teacher: "BLANCAS, SANCHEZ JORDAN DARWIN", nrc: "48748" }
        ]
      }
    ]
  },
  {
    id: "course-so",
    name: "SISTEMAS OPERATIVOS",
    code: "SO301",
    color: "#3b82f6", // Blue
    nrcs: [
      {
        nrc: "30193 / 30194",
        section: "Opción 1",
        teacher: "SIFUENTES, L. / MEDINA, R.",
        shift: "Noche",
        modality: "Remota + Física",
        block: "A",
        vacancies: 35,
        schedules: [
          { day: "Lunes",   startTime: "20:30", endTime: "21:59", classroom: "Sala Meet", teacher: "SIFUENTES, LOPEZ JORGE ASENCIO",    nrc: "30193", modality: "Remota"  },
          { day: "Jueves",  startTime: "19:00", endTime: "21:59", classroom: "E202",      teacher: "MEDINA, RAYMUNDO CARLOS ALBERTO",   nrc: "30194", modality: "Física"  }
        ]
      },
      {
        nrc: "30195 / 30196",
        section: "Opción 2",
        teacher: "SIFUENTES, L. / MEDINA, R.",
        shift: "Noche / Tarde",
        modality: "Remota + Física",
        block: "A",
        vacancies: 35,
        schedules: [
          { day: "Lunes",   startTime: "19:00", endTime: "20:29", classroom: "Sala Meet", teacher: "SIFUENTES, LOPEZ JORGE ASENCIO",    nrc: "30195", modality: "Remota"  },
          { day: "Viernes", startTime: "15:40", endTime: "17:09", classroom: "E202",      teacher: "MEDINA, RAYMUNDO CARLOS ALBERTO",   nrc: "30196", modality: "Física"  },
          { day: "Viernes", startTime: "17:20", endTime: "18:49", classroom: "E202",      teacher: "MEDINA, RAYMUNDO CARLOS ALBERTO",   nrc: "30196", modality: "Física"  }
        ]
      }
    ]
  },
  {
    id: "course-io",
    name: "INVESTIGACIÓN OPERATIVA 1",
    code: "IO101",
    color: "#f59e0b", // Amber
    nrcs: [
      {
        nrc: "47932",
        section: "Opción 1",
        teacher: "LAURA, SOTO FLAVIO VICENTE",
        shift: "Noche",
        modality: "Física",
        block: "A",
        vacancies: 35,
        schedules: [
          { day: "Martes", startTime: "20:30", endTime: "21:59", classroom: "D203", teacher: "LAURA, SOTO FLAVIO VICENTE", nrc: "47932", modality: "Física" },
          { day: "Sábado", startTime: "18:50", endTime: "21:49", classroom: "E502", teacher: "LAURA, SOTO FLAVIO VICENTE", nrc: "47932", modality: "Física" }
        ]
      },
      {
        nrc: "47941",
        section: "Opción 2",
        teacher: "PINTO, GOMEZ JOSEPH WALTER",
        shift: "Tarde / Noche",
        modality: "Física",
        block: "A",
        vacancies: 35,
        schedules: [
          { day: "Lunes", startTime: "19:00", endTime: "21:59", classroom: "I602", teacher: "PINTO, GOMEZ JOSEPH WALTER", nrc: "47941", modality: "Física" },
          { day: "Jueves", startTime: "17:20", endTime: "18:49", classroom: "C403", teacher: "PINTO, GOMEZ JOSEPH WALTER", nrc: "47941", modality: "Física" }
        ]
      },
      {
        nrc: "47962",
        section: "Opción 3",
        teacher: "NIETO, ASTAHUAMAN CARLOS ALBERTO",
        shift: "Mañana / Tarde",
        modality: "Física",
        block: "A",
        vacancies: 35,
        schedules: [
          { day: "Lunes", startTime: "07:00", endTime: "08:29", classroom: "I602", teacher: "NIETO, ASTAHUAMAN CARLOS ALBERTO", nrc: "47962", modality: "Física" },
          { day: "Lunes", startTime: "08:40", endTime: "10:09", classroom: "E503", teacher: "NIETO, ASTAHUAMAN CARLOS ALBERTO", nrc: "47962", modality: "Física" },
          { day: "Martes", startTime: "12:00", endTime: "13:29", classroom: "H608", teacher: "NIETO, ASTAHUAMAN CARLOS ALBERTO", nrc: "47962", modality: "Física" }
        ]
      },
      {
        nrc: "47945",
        section: "Opción 4",
        teacher: "PINTO, GOMEZ JOSEPH WALTER",
        shift: "Tarde / Noche",
        modality: "Física",
        block: "A",
        vacancies: 35,
        schedules: [
          { day: "Miércoles", startTime: "19:00", endTime: "20:29", classroom: "G807", teacher: "PINTO, GOMEZ JOSEPH WALTER", nrc: "47945", modality: "Física" },
          { day: "Jueves", startTime: "20:30", endTime: "21:59", classroom: "I603", teacher: "PINTO, GOMEZ JOSEPH WALTER", nrc: "47945", modality: "Física" },
          { day: "Sábado", startTime: "14:00", endTime: "15:29", classroom: "E201", teacher: "PINTO, GOMEZ JOSEPH WALTER", nrc: "47945", modality: "Física" }
        ]
      }
    ]
  },
  {
  "id": "course-ia",
  "name": "INVESTIGACIÓN ACADÉMICA",
  "code": "IA101",
  "color": "#10b981",
  "nrcs": [
    {
      "nrc": "48050 / 48044",
      "section": "Opción 1 (AAI / AA1)",
      "teacher": "BULEGE, GUTIERREZ, WILFREDO",
      "shift": "Tarde",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 44,
      "schedules": [
        {
          "day": "Jueves",
          "startTime": "17:20",
          "endTime": "18:49",
          "classroom": "Sala Meet",
          "teacher": "BULEGE, GUTIERREZ, WILFREDO",
          "nrc": "48050",
          "modality": "Remota"
        },
        {
          "day": "Miércoles",
          "startTime": "12:00",
          "endTime": "13:29",
          "classroom": "C503",
          "teacher": "BULEGE, GUTIERREZ, WILFREDO",
          "nrc": "48044",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "49023 / 49000",
      "section": "Opción 2 (ABI / AB1)",
      "teacher": "ORTEGA, RÉVOLO, DANIELA ISABEL DAYAN",
      "shift": "Tarde",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Miércoles",
          "startTime": "17:20",
          "endTime": "18:49",
          "classroom": "Sala Meet",
          "teacher": "ORTEGA, RÉVOLO, DANIELA ISABEL DAYAN",
          "nrc": "49023",
          "modality": "Remota"
        },
        {
          "day": "Sábado",
          "startTime": "12:00",
          "endTime": "13:29",
          "classroom": "C503",
          "teacher": "ORTEGA, RÉVOLO, DANIELA ISABEL DAYAN",
          "nrc": "49000",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "48051 / 48045",
      "section": "Opción 3 (BAI / BA1)",
      "teacher": "BULEGE, GUTIERREZ, WILFREDO",
      "shift": "Noche / Tarde",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 44,
      "schedules": [
        {
          "day": "Jueves",
          "startTime": "19:00",
          "endTime": "20:29",
          "classroom": "Sala Meet",
          "teacher": "BULEGE, GUTIERREZ, WILFREDO",
          "nrc": "48051",
          "modality": "Remota"
        },
        {
          "day": "Miércoles",
          "startTime": "14:00",
          "endTime": "15:29",
          "classroom": "H303",
          "teacher": "BULEGE, GUTIERREZ, WILFREDO",
          "nrc": "48045",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "49096 / 49024",
      "section": "Opción 4 (BBI / BB1)",
      "teacher": "CONDORI, APAZA, MARISOL",
      "shift": "Tarde / Noche",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Martes",
          "startTime": "15:40",
          "endTime": "17:09",
          "classroom": "Sala Meet",
          "teacher": "CONDORI, APAZA, MARISOL",
          "nrc": "49096",
          "modality": "Remota"
        },
        {
          "day": "Viernes",
          "startTime": "19:00",
          "endTime": "20:29",
          "classroom": "H107",
          "teacher": "CONDORI, APAZA, MARISOL",
          "nrc": "49024",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "48049 / 48041",
      "section": "Opción 5 (CAI / CA1)",
      "teacher": "BULEGE, GUTIERREZ, WILFREDO",
      "shift": "Tarde / Mañana",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 44,
      "schedules": [
        {
          "day": "Jueves",
          "startTime": "15:40",
          "endTime": "17:09",
          "classroom": "Sala Meet",
          "teacher": "BULEGE, GUTIERREZ, WILFREDO",
          "nrc": "48049",
          "modality": "Remota"
        },
        {
          "day": "Miércoles",
          "startTime": "07:00",
          "endTime": "08:29",
          "classroom": "H105",
          "teacher": "BULEGE, GUTIERREZ, WILFREDO",
          "nrc": "48041",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "49022 / 48992",
      "section": "Opción 6 (CBI / CB1)",
      "teacher": "ORTEGA, RÉVOLO, DANIELA ISABEL DAYAN",
      "shift": "Tarde / Mañana",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 39,
      "schedules": [
        {
          "day": "Miércoles",
          "startTime": "15:40",
          "endTime": "17:09",
          "classroom": "Sala Meet",
          "teacher": "ORTEGA, RÉVOLO, DANIELA ISABEL DAYAN",
          "nrc": "49022",
          "modality": "Remota"
        },
        {
          "day": "Sábado",
          "startTime": "10:20",
          "endTime": "11:49",
          "classroom": "H304",
          "teacher": "ORTEGA, RÉVOLO, DANIELA ISABEL DAYAN",
          "nrc": "48992",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "47897 / 47894",
      "section": "Opción 7 (DAC / DA1)",
      "teacher": "HINOSTROZA, BASTIDAS, LUIS ANGEL",
      "shift": "Noche / Mañana",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Lunes",
          "startTime": "20:30",
          "endTime": "21:59",
          "classroom": "Sala Meet",
          "teacher": "HINOSTROZA, BASTIDAS, LUIS ANGEL",
          "nrc": "47897",
          "modality": "Remota"
        },
        {
          "day": "Jueves",
          "startTime": "08:40",
          "endTime": "10:09",
          "classroom": "G502",
          "teacher": "HINOSTROZA, BASTIDAS, LUIS ANGEL",
          "nrc": "47894",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "47870 / 47861",
      "section": "Opción 8 (EAI / EA1)",
      "teacher": "ROMERO, ALVAREZ, JORGE ALBERTO",
      "shift": "Tarde / Mañana",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 44,
      "schedules": [
        {
          "day": "Martes",
          "startTime": "17:20",
          "endTime": "18:49",
          "classroom": "Sala Meet",
          "teacher": "ROMERO, ALVAREZ, JORGE ALBERTO",
          "nrc": "47870",
          "modality": "Remota"
        },
        {
          "day": "Viernes",
          "startTime": "07:00",
          "endTime": "08:29",
          "classroom": "G806-B",
          "teacher": "ROMERO, ALVAREZ, JORGE ALBERTO",
          "nrc": "47861",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "49101 / 49026",
      "section": "Opción 9 (EBI / EB1)",
      "teacher": "CONDORI, APAZA, MARISOL",
      "shift": "Noche",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 36,
      "schedules": [
        {
          "day": "Martes",
          "startTime": "19:00",
          "endTime": "20:29",
          "classroom": "Sala Meet",
          "teacher": "CONDORI, APAZA, MARISOL",
          "nrc": "49101",
          "modality": "Remota"
        },
        {
          "day": "Lunes",
          "startTime": "19:00",
          "endTime": "20:29",
          "classroom": "H804",
          "teacher": "CONDORI, APAZA, MARISOL",
          "nrc": "49026",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "48089 / 48083",
      "section": "Opción 10 (FAS / FA1)",
      "teacher": "SARMIENTO, CORNEJO, MARCO ANTONIO",
      "shift": "Noche / Tarde",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Jueves",
          "startTime": "20:30",
          "endTime": "21:59",
          "classroom": "Sala Meet",
          "teacher": "SARMIENTO, CORNEJO, MARCO ANTONIO",
          "nrc": "48089",
          "modality": "Remota"
        },
        {
          "day": "Domingo",
          "startTime": "12:40",
          "endTime": "14:09",
          "classroom": "G701",
          "teacher": "SARMIENTO, CORNEJO, MARCO ANTONIO",
          "nrc": "48083",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "47898 / 47892",
      "section": "Opción 11 (HAC / HA1)",
      "teacher": "CAMARGO, HINOSTROZA, STEVE DANN",
      "shift": "Noche / Tarde",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Martes",
          "startTime": "20:30",
          "endTime": "21:59",
          "classroom": "Sala Meet",
          "teacher": "CAMARGO, HINOSTROZA, STEVE DANN",
          "nrc": "47898",
          "modality": "Remota"
        },
        {
          "day": "Jueves",
          "startTime": "17:20",
          "endTime": "18:49",
          "classroom": "G701",
          "teacher": "CAMARGO, HINOSTROZA, STEVE DANN",
          "nrc": "47892",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "48052 / 48046",
      "section": "Opción 12 (IAI / IA1)",
      "teacher": "BULEGE, GUTIERREZ, WILFREDO",
      "shift": "Noche / Tarde",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 40,
      "schedules": [
        {
          "day": "Jueves",
          "startTime": "20:30",
          "endTime": "21:59",
          "classroom": "Sala Meet",
          "teacher": "BULEGE, GUTIERREZ, WILFREDO",
          "nrc": "48052",
          "modality": "Remota"
        },
        {
          "day": "Miércoles",
          "startTime": "17:20",
          "endTime": "18:49",
          "classroom": "C203",
          "teacher": "BULEGE, GUTIERREZ, WILFREDO",
          "nrc": "48046",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "49098 / 49025",
      "section": "Opción 13 (IBI / IB1)",
      "teacher": "CONDORI, APAZA, MARISOL",
      "shift": "Tarde / Noche",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Martes",
          "startTime": "17:20",
          "endTime": "18:49",
          "classroom": "Sala Meet",
          "teacher": "CONDORI, APAZA, MARISOL",
          "nrc": "49098",
          "modality": "Remota"
        },
        {
          "day": "Viernes",
          "startTime": "20:30",
          "endTime": "21:59",
          "classroom": "H502",
          "teacher": "CONDORI, APAZA, MARISOL",
          "nrc": "49025",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "48085 / 48079",
      "section": "Opción 14 (JAC / JA1)",
      "teacher": "SARMIENTO, CORNEJO, MARCO ANTONIO",
      "shift": "Noche / Tarde",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Miércoles",
          "startTime": "19:00",
          "endTime": "20:29",
          "classroom": "Sala Meet",
          "teacher": "SARMIENTO, CORNEJO, MARCO ANTONIO",
          "nrc": "48085",
          "modality": "Remota"
        },
        {
          "day": "Lunes",
          "startTime": "14:00",
          "endTime": "15:29",
          "classroom": "I102",
          "teacher": "SARMIENTO, CORNEJO, MARCO ANTONIO",
          "nrc": "48079",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "47877 / 47866",
      "section": "Opción 15 (KAI / KA1)",
      "teacher": "ROMERO, ALVAREZ, JORGE ALBERTO",
      "shift": "Tarde",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 44,
      "schedules": [
        {
          "day": "Lunes",
          "startTime": "17:20",
          "endTime": "18:49",
          "classroom": "Sala Meet",
          "teacher": "ROMERO, ALVAREZ, JORGE ALBERTO",
          "nrc": "47877",
          "modality": "Remota"
        },
        {
          "day": "Viernes",
          "startTime": "12:00",
          "endTime": "13:29",
          "classroom": "G806-B",
          "teacher": "ROMERO, ALVAREZ, JORGE ALBERTO",
          "nrc": "47866",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "44779 / 44762",
      "section": "Opción 16 (LAS / LA1)",
      "teacher": "COLACHAGUA, OBANDO, JULIO CESAR",
      "shift": "Mañana / Tarde",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 46,
      "schedules": [
        {
          "day": "Miércoles",
          "startTime": "10:20",
          "endTime": "11:49",
          "classroom": "Sala Meet",
          "teacher": "COLACHAGUA, OBANDO, JULIO CESAR",
          "nrc": "44779",
          "modality": "Remota"
        },
        {
          "day": "Jueves",
          "startTime": "15:40",
          "endTime": "17:09",
          "classroom": "D301",
          "teacher": "COLACHAGUA, OBANDO, JULIO CESAR",
          "nrc": "44762",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "44767 / 44768",
      "section": "Opción 17 (LDS / LD1)",
      "teacher": "COLACHAGUA, OBANDO, JULIO CESAR",
      "shift": "Tarde",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 46,
      "schedules": [
        {
          "day": "Miércoles",
          "startTime": "15:40",
          "endTime": "17:09",
          "classroom": "Sala Meet",
          "teacher": "COLACHAGUA, OBANDO, JULIO CESAR",
          "nrc": "44767",
          "modality": "Remota"
        },
        {
          "day": "Viernes",
          "startTime": "17:20",
          "endTime": "18:49",
          "classroom": "GS02",
          "teacher": "COLACHAGUA, OBANDO, JULIO CESAR",
          "nrc": "44768",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "47876 / 47863",
      "section": "Opción 18 (MAI / MA1)",
      "teacher": "ROMERO, ALVAREZ, JORGE ALBERTO",
      "shift": "Noche / Mañana",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 44,
      "schedules": [
        {
          "day": "Martes",
          "startTime": "19:00",
          "endTime": "20:29",
          "classroom": "Sala Meet",
          "teacher": "ROMERO, ALVAREZ, JORGE ALBERTO",
          "nrc": "47876",
          "modality": "Remota"
        },
        {
          "day": "Viernes",
          "startTime": "10:20",
          "endTime": "11:49",
          "classroom": "G806-B",
          "teacher": "ROMERO, ALVAREZ, JORGE ALBERTO",
          "nrc": "47863",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "47872 / 47862",
      "section": "Opción 19 (NAI / NA1)",
      "teacher": "ROMERO, ALVAREZ, JORGE ALBERTO",
      "shift": "Tarde / Mañana",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 44,
      "schedules": [
        {
          "day": "Martes",
          "startTime": "15:40",
          "endTime": "17:09",
          "classroom": "Sala Meet",
          "teacher": "ROMERO, ALVAREZ, JORGE ALBERTO",
          "nrc": "47872",
          "modality": "Remota"
        },
        {
          "day": "Viernes",
          "startTime": "08:40",
          "endTime": "10:09",
          "classroom": "G806-B",
          "teacher": "ROMERO, ALVAREZ, JORGE ALBERTO",
          "nrc": "47862",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "49102 / 49027",
      "section": "Opción 20 (NBI / NB1)",
      "teacher": "CONDORI, APAZA, MARISOL",
      "shift": "Noche",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 44,
      "schedules": [
        {
          "day": "Martes",
          "startTime": "20:30",
          "endTime": "21:59",
          "classroom": "Sala Meet",
          "teacher": "CONDORI, APAZA, MARISOL",
          "nrc": "49102",
          "modality": "Remota"
        },
        {
          "day": "Lunes",
          "startTime": "20:30",
          "endTime": "21:59",
          "classroom": "H405",
          "teacher": "CONDORI, APAZA, MARISOL",
          "nrc": "49027",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "48084 / 48078",
      "section": "Opción 21 (ÑAC / ÑA1)",
      "teacher": "SARMIENTO, CORNEJO, MARCO ANTONIO",
      "shift": "Tarde",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Miércoles",
          "startTime": "17:20",
          "endTime": "18:49",
          "classroom": "Sala Meet",
          "teacher": "SARMIENTO, CORNEJO, MARCO ANTONIO",
          "nrc": "48084",
          "modality": "Remota"
        },
        {
          "day": "Viernes",
          "startTime": "17:20",
          "endTime": "18:49",
          "classroom": "H303",
          "teacher": "SARMIENTO, CORNEJO, MARCO ANTONIO",
          "nrc": "48078",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "49020 / 48989",
      "section": "Opción 22 (OAS / OA1)",
      "teacher": "ORTEGA, RÉVOLO, DANIELA ISABEL DAYAN",
      "shift": "Tarde / Mañana",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Jueves",
          "startTime": "14:00",
          "endTime": "15:29",
          "classroom": "Sala Meet",
          "teacher": "ORTEGA, RÉVOLO, DANIELA ISABEL DAYAN",
          "nrc": "49020",
          "modality": "Remota"
        },
        {
          "day": "Sábado",
          "startTime": "07:00",
          "endTime": "08:29",
          "classroom": "G702",
          "teacher": "ORTEGA, RÉVOLO, DANIELA ISABEL DAYAN",
          "nrc": "48989",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "48088 / 48082",
      "section": "Opción 23 (PAC / PA1)",
      "teacher": "SARMIENTO, CORNEJO, MARCO ANTONIO",
      "shift": "Noche / Mañana",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Jueves",
          "startTime": "19:00",
          "endTime": "20:29",
          "classroom": "Sala Meet",
          "teacher": "SARMIENTO, CORNEJO, MARCO ANTONIO",
          "nrc": "48088",
          "modality": "Remota"
        },
        {
          "day": "Domingo",
          "startTime": "11:10",
          "endTime": "12:39",
          "classroom": "G701",
          "teacher": "SARMIENTO, CORNEJO, MARCO ANTONIO",
          "nrc": "48082",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "47895 / 47882",
      "section": "Opción 24 (SAI / SA1)",
      "teacher": "HINOSTROZA, BASTIDAS, LUIS ANGEL",
      "shift": "Noche / Mañana",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Lunes",
          "startTime": "19:00",
          "endTime": "20:29",
          "classroom": "Sala Meet",
          "teacher": "HINOSTROZA, BASTIDAS, LUIS ANGEL",
          "nrc": "47895",
          "modality": "Remota"
        },
        {
          "day": "Miércoles",
          "startTime": "07:00",
          "endTime": "08:29",
          "classroom": "H103",
          "teacher": "HINOSTROZA, BASTIDAS, LUIS ANGEL",
          "nrc": "47882",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "49021 / 48990",
      "section": "Opción 25 (SBI / SB1)",
      "teacher": "ORTEGA, RÉVOLO, DANIELA ISABEL DAYAN",
      "shift": "Tarde / Mañana",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 39,
      "schedules": [
        {
          "day": "Miércoles",
          "startTime": "14:00",
          "endTime": "15:29",
          "classroom": "Sala Meet",
          "teacher": "ORTEGA, RÉVOLO, DANIELA ISABEL DAYAN",
          "nrc": "49021",
          "modality": "Remota"
        },
        {
          "day": "Sábado",
          "startTime": "08:40",
          "endTime": "10:09",
          "classroom": "H407",
          "teacher": "ORTEGA, RÉVOLO, DANIELA ISABEL DAYAN",
          "nrc": "48990",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "44753 / 44754",
      "section": "Opción 26 (TAS / TA1)",
      "teacher": "COLACHAGUA, OBANDO, JULIO CESAR",
      "shift": "Mañana",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 46,
      "schedules": [
        {
          "day": "Martes",
          "startTime": "10:20",
          "endTime": "11:49",
          "classroom": "Sala Meet",
          "teacher": "COLACHAGUA, OBANDO, JULIO CESAR",
          "nrc": "44753",
          "modality": "Remota"
        },
        {
          "day": "Jueves",
          "startTime": "07:00",
          "endTime": "08:29",
          "classroom": "H202",
          "teacher": "COLACHAGUA, OBANDO, JULIO CESAR",
          "nrc": "44754",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "44755 / 44756",
      "section": "Opción 27 (TBS / TB1)",
      "teacher": "COLACHAGUA, OBANDO, JULIO CESAR",
      "shift": "Tarde / Mañana",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 46,
      "schedules": [
        {
          "day": "Martes",
          "startTime": "12:00",
          "endTime": "13:29",
          "classroom": "Sala Meet",
          "teacher": "COLACHAGUA, OBANDO, JULIO CESAR",
          "nrc": "44755",
          "modality": "Remota"
        },
        {
          "day": "Jueves",
          "startTime": "08:40",
          "endTime": "10:09",
          "classroom": "D502",
          "teacher": "COLACHAGUA, OBANDO, JULIO CESAR",
          "nrc": "44756",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "44757 / 44758",
      "section": "Opción 28 (TCS / TC1)",
      "teacher": "COLACHAGUA, OBANDO, JULIO CESAR",
      "shift": "Tarde / Mañana",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 46,
      "schedules": [
        {
          "day": "Martes",
          "startTime": "14:00",
          "endTime": "15:29",
          "classroom": "Sala Meet",
          "teacher": "COLACHAGUA, OBANDO, JULIO CESAR",
          "nrc": "44757",
          "modality": "Remota"
        },
        {
          "day": "Jueves",
          "startTime": "10:20",
          "endTime": "11:49",
          "classroom": "D502",
          "teacher": "COLACHAGUA, OBANDO, JULIO CESAR",
          "nrc": "44758",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "44759 / 44760",
      "section": "Opción 29 (TDS / TD1)",
      "teacher": "COLACHAGUA, OBANDO, JULIO CESAR",
      "shift": "Mañana / Tarde",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 46,
      "schedules": [
        {
          "day": "Miércoles",
          "startTime": "07:00",
          "endTime": "08:29",
          "classroom": "Sala Meet",
          "teacher": "COLACHAGUA, OBANDO, JULIO CESAR",
          "nrc": "44759",
          "modality": "Remota"
        },
        {
          "day": "Jueves",
          "startTime": "12:00",
          "endTime": "13:29",
          "classroom": "D502",
          "teacher": "COLACHAGUA, OBANDO, JULIO CESAR",
          "nrc": "44760",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "44761 / 44778",
      "section": "Opción 30 (TES / TE1)",
      "teacher": "COLACHAGUA, OBANDO, JULIO CESAR",
      "shift": "Mañana / Tarde",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 46,
      "schedules": [
        {
          "day": "Miércoles",
          "startTime": "08:40",
          "endTime": "10:09",
          "classroom": "Sala Meet",
          "teacher": "COLACHAGUA, OBANDO, JULIO CESAR",
          "nrc": "44761",
          "modality": "Remota"
        },
        {
          "day": "Jueves",
          "startTime": "14:00",
          "endTime": "15:29",
          "classroom": "D401",
          "teacher": "COLACHAGUA, OBANDO, JULIO CESAR",
          "nrc": "44778",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "48086 / 48080",
      "section": "Opción 31 (UAC / UA1)",
      "teacher": "SARMIENTO, CORNEJO, MARCO ANTONIO",
      "shift": "Noche / Tarde",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Miércoles",
          "startTime": "20:30",
          "endTime": "21:59",
          "classroom": "Sala Meet",
          "teacher": "SARMIENTO, CORNEJO, MARCO ANTONIO",
          "nrc": "48086",
          "modality": "Remota"
        },
        {
          "day": "Viernes",
          "startTime": "15:40",
          "endTime": "17:09",
          "classroom": "G806",
          "teacher": "SARMIENTO, CORNEJO, MARCO ANTONIO",
          "nrc": "48080",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "47879 / 47867",
      "section": "Opción 32 (VAI / VA1)",
      "teacher": "ROMERO, ALVAREZ, JORGE ALBERTO",
      "shift": "Tarde",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Lunes",
          "startTime": "15:40",
          "endTime": "17:09",
          "classroom": "Sala Meet",
          "teacher": "ROMERO, ALVAREZ, JORGE ALBERTO",
          "nrc": "47879",
          "modality": "Remota"
        },
        {
          "day": "Viernes",
          "startTime": "14:00",
          "endTime": "15:29",
          "classroom": "D504",
          "teacher": "ROMERO, ALVAREZ, JORGE ALBERTO",
          "nrc": "47867",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "48047 / 48040",
      "section": "Opción 33 (WAC / WA1)",
      "teacher": "BULEGE, GUTIERREZ, WILFREDO",
      "shift": "Tarde / Mañana",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 44,
      "schedules": [
        {
          "day": "Jueves",
          "startTime": "14:00",
          "endTime": "15:29",
          "classroom": "Sala Meet",
          "teacher": "BULEGE, GUTIERREZ, WILFREDO",
          "nrc": "48047",
          "modality": "Remota"
        },
        {
          "day": "Miércoles",
          "startTime": "08:40",
          "endTime": "10:09",
          "classroom": "C503",
          "teacher": "BULEGE, GUTIERREZ, WILFREDO",
          "nrc": "48040",
          "modality": "Física"
        }
      ]
    },
    {
      "nrc": "47896 / 47883",
      "section": "Opción 34 (XAC / XA1)",
      "teacher": "HINOSTROZA, BASTIDAS, LUIS ANGEL",
      "shift": "Tarde / Mañana",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Lunes",
          "startTime": "17:20",
          "endTime": "18:49",
          "classroom": "Sala Meet",
          "teacher": "HINOSTROZA, BASTIDAS, LUIS ANGEL",
          "nrc": "47896",
          "modality": "Remota"
        },
        {
          "day": "Jueves",
          "startTime": "07:00",
          "endTime": "08:29",
          "classroom": "Remota",
          "teacher": "HINOSTROZA, BASTIDAS, LUIS ANGEL",
          "nrc": "47883",
          "modality": "Remota"
        }
      ]
    },
    {
      "nrc": "48087 / 48081",
      "section": "Opción 35 (YAC / YA1)",
      "teacher": "SARMIENTO, CORNEJO, MARCO ANTONIO",
      "shift": "Tarde / Mañana",
      "modality": "Remota + Física",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Jueves",
          "startTime": "17:20",
          "endTime": "18:49",
          "classroom": "Sala Meet",
          "teacher": "SARMIENTO, CORNEJO, MARCO ANTONIO",
          "nrc": "48087",
          "modality": "Remota"
        },
        {
          "day": "Domingo",
          "startTime": "09:30",
          "endTime": "10:59",
          "classroom": "G701",
          "teacher": "SARMIENTO, CORNEJO, MARCO ANTONIO",
          "nrc": "48081",
          "modality": "Física"
        }
      ]
    }
  ]
},
  {
  "id": "course-ec3",
  "name": "ENGLISH COURSE 3",
  "code": "EC301",
  "color": "#8b5cf6",
  "nrcs": [
    {
      "nrc": "47829",
      "section": "Opción 1 (AAI)",
      "teacher": "Docente por asignar",
      "shift": "Tarde",
      "modality": "Remota",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Lunes",
          "startTime": "14:00",
          "endTime": "15:29",
          "classroom": "Sala Meet",
          "teacher": "Docente por asignar",
          "nrc": "47829",
          "modality": "Remota"
        },
        {
          "day": "Lunes",
          "startTime": "15:40",
          "endTime": "17:09",
          "classroom": "Sala Meet",
          "teacher": "Docente por asignar",
          "nrc": "47829",
          "modality": "Remota"
        },
        {
          "day": "Martes",
          "startTime": "17:20",
          "endTime": "18:49",
          "classroom": "Sala Meet",
          "teacher": "Docente por asignar",
          "nrc": "47829",
          "modality": "Remota"
        }
      ]
    },
    {
      "nrc": "47833",
      "section": "Opción 2 (BAI)",
      "teacher": "ALARCON, PORRAS, CARLA MILAGROS",
      "shift": "Tarde",
      "modality": "Remota",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Jueves",
          "startTime": "14:00",
          "endTime": "15:29",
          "classroom": "Sala Meet",
          "teacher": "ALARCON, PORRAS, CARLA MILAGROS",
          "nrc": "47833",
          "modality": "Remota"
        },
        {
          "day": "Jueves",
          "startTime": "15:40",
          "endTime": "17:09",
          "classroom": "Sala Meet",
          "teacher": "ALARCON, PORRAS, CARLA MILAGROS",
          "nrc": "47833",
          "modality": "Remota"
        },
        {
          "day": "Viernes",
          "startTime": "14:00",
          "endTime": "15:29",
          "classroom": "Sala Meet",
          "teacher": "ALARCON, PORRAS, CARLA MILAGROS",
          "nrc": "47833",
          "modality": "Remota"
        }
      ]
    },
    {
      "nrc": "47856",
      "section": "Opción 3 (BBI)",
      "teacher": "PERALES, CARDENAS, ELBA MARITZA",
      "shift": "Noche / Tarde",
      "modality": "Remota",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Jueves",
          "startTime": "19:00",
          "endTime": "21:59",
          "classroom": "Sala Meet",
          "teacher": "PERALES, CARDENAS, ELBA MARITZA",
          "nrc": "47856",
          "modality": "Remota"
        },
        {
          "day": "Miércoles",
          "startTime": "17:20",
          "endTime": "18:49",
          "classroom": "Sala Meet",
          "teacher": "PERALES, CARDENAS, ELBA MARITZA",
          "nrc": "47856",
          "modality": "Remota"
        }
      ]
    },
    {
      "nrc": "47826",
      "section": "Opción 4 (CAI)",
      "teacher": "Docente por asignar",
      "shift": "Tarde",
      "modality": "Remota",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Jueves",
          "startTime": "17:20",
          "endTime": "18:49",
          "classroom": "Sala Meet",
          "teacher": "Docente por asignar",
          "nrc": "47826",
          "modality": "Remota"
        },
        {
          "day": "Martes",
          "startTime": "14:00",
          "endTime": "15:29",
          "classroom": "Sala Meet",
          "teacher": "Docente por asignar",
          "nrc": "47826",
          "modality": "Remota"
        },
        {
          "day": "Martes",
          "startTime": "15:40",
          "endTime": "17:09",
          "classroom": "Sala Meet",
          "teacher": "Docente por asignar",
          "nrc": "47826",
          "modality": "Remota"
        }
      ]
    },
    {
      "nrc": "47848",
      "section": "Opción 5 (DAI)",
      "teacher": "GARCIA, MALAGA, DIANA FIORELLA",
      "shift": "Mañana",
      "modality": "Remota",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Jueves",
          "startTime": "07:00",
          "endTime": "08:29",
          "classroom": "Sala Meet",
          "teacher": "GARCIA, MALAGA, DIANA FIORELLA",
          "nrc": "47848",
          "modality": "Remota"
        },
        {
          "day": "Viernes",
          "startTime": "07:00",
          "endTime": "08:29",
          "classroom": "Sala Meet",
          "teacher": "GARCIA, MALAGA, DIANA FIORELLA",
          "nrc": "47848",
          "modality": "Remota"
        },
        {
          "day": "Viernes",
          "startTime": "08:40",
          "endTime": "10:09",
          "classroom": "Sala Meet",
          "teacher": "GARCIA, MALAGA, DIANA FIORELLA",
          "nrc": "47848",
          "modality": "Remota"
        }
      ]
    },
    {
      "nrc": "47835",
      "section": "Opción 6 (EAI)",
      "teacher": "ALARCON, PORRAS, CARLA MILAGROS",
      "shift": "Tarde",
      "modality": "Remota",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Martes",
          "startTime": "14:00",
          "endTime": "15:29",
          "classroom": "Sala Meet",
          "teacher": "ALARCON, PORRAS, CARLA MILAGROS",
          "nrc": "47835",
          "modality": "Remota"
        },
        {
          "day": "Martes",
          "startTime": "15:40",
          "endTime": "17:09",
          "classroom": "Sala Meet",
          "teacher": "ALARCON, PORRAS, CARLA MILAGROS",
          "nrc": "47835",
          "modality": "Remota"
        },
        {
          "day": "Viernes",
          "startTime": "15:40",
          "endTime": "17:09",
          "classroom": "Sala Meet",
          "teacher": "ALARCON, PORRAS, CARLA MILAGROS",
          "nrc": "47835",
          "modality": "Remota"
        }
      ]
    },
    {
      "nrc": "47851",
      "section": "Opción 7 (HAC)",
      "teacher": "GARCIA, MALAGA, DIANA FIORELLA",
      "shift": "Mañana / Tarde",
      "modality": "Remota",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Miércoles",
          "startTime": "07:00",
          "endTime": "08:29",
          "classroom": "Sala Meet",
          "teacher": "GARCIA, MALAGA, DIANA FIORELLA",
          "nrc": "47851",
          "modality": "Remota"
        },
        {
          "day": "Miércoles",
          "startTime": "08:40",
          "endTime": "10:09",
          "classroom": "Sala Meet",
          "teacher": "GARCIA, MALAGA, DIANA FIORELLA",
          "nrc": "47851",
          "modality": "Remota"
        },
        {
          "day": "Viernes",
          "startTime": "12:00",
          "endTime": "13:29",
          "classroom": "Sala Meet",
          "teacher": "GARCIA, MALAGA, DIANA FIORELLA",
          "nrc": "47851",
          "modality": "Remota"
        }
      ]
    },
    {
      "nrc": "47832",
      "section": "Opción 8 (IAI)",
      "teacher": "Docente por asignar",
      "shift": "Tarde / Noche",
      "modality": "Remota",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Miércoles",
          "startTime": "17:20",
          "endTime": "18:49",
          "classroom": "Sala Meet",
          "teacher": "Docente por asignar",
          "nrc": "47832",
          "modality": "Remota"
        },
        {
          "day": "Miércoles",
          "startTime": "19:00",
          "endTime": "20:29",
          "classroom": "Sala Meet",
          "teacher": "Docente por asignar",
          "nrc": "47832",
          "modality": "Remota"
        },
        {
          "day": "Viernes",
          "startTime": "17:20",
          "endTime": "18:49",
          "classroom": "Sala Meet",
          "teacher": "Docente por asignar",
          "nrc": "47832",
          "modality": "Remota"
        }
      ]
    },
    {
      "nrc": "47852",
      "section": "Opción 9 (JAC)",
      "teacher": "GARCIA, MALAGA, DIANA FIORELLA",
      "shift": "Tarde / Mañana",
      "modality": "Remota",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Jueves",
          "startTime": "12:00",
          "endTime": "13:29",
          "classroom": "Sala Meet",
          "teacher": "GARCIA, MALAGA, DIANA FIORELLA",
          "nrc": "47852",
          "modality": "Remota"
        },
        {
          "day": "Miércoles",
          "startTime": "10:20",
          "endTime": "11:49",
          "classroom": "Sala Meet",
          "teacher": "GARCIA, MALAGA, DIANA FIORELLA",
          "nrc": "47852",
          "modality": "Remota"
        },
        {
          "day": "Miércoles",
          "startTime": "12:00",
          "endTime": "13:29",
          "classroom": "Sala Meet",
          "teacher": "GARCIA, MALAGA, DIANA FIORELLA",
          "nrc": "47852",
          "modality": "Remota"
        }
      ]
    },
    {
      "nrc": "47842",
      "section": "Opción 10 (KAI)",
      "teacher": "ALARCON, PORRAS, CARLA MILAGROS",
      "shift": "Tarde",
      "modality": "Remota",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Miércoles",
          "startTime": "14:00",
          "endTime": "15:29",
          "classroom": "Sala Meet",
          "teacher": "ALARCON, PORRAS, CARLA MILAGROS",
          "nrc": "47842",
          "modality": "Remota"
        },
        {
          "day": "Miércoles",
          "startTime": "15:40",
          "endTime": "17:09",
          "classroom": "Sala Meet",
          "teacher": "ALARCON, PORRAS, CARLA MILAGROS",
          "nrc": "47842",
          "modality": "Remota"
        },
        {
          "day": "Viernes",
          "startTime": "17:20",
          "endTime": "18:49",
          "classroom": "Sala Meet",
          "teacher": "ALARCON, PORRAS, CARLA MILAGROS",
          "nrc": "47842",
          "modality": "Remota"
        }
      ]
    },
    {
      "nrc": "41490",
      "section": "Opción 11 (LAS)",
      "teacher": "FAJARDO, CAYHUALLA, JUAN ALBERTO",
      "shift": "Mañana / Tarde",
      "modality": "Remota",
      "block": "A",
      "vacancies": 50,
      "schedules": [
        {
          "day": "Domingo",
          "startTime": "11:10",
          "endTime": "14:09",
          "classroom": "Sala Meet",
          "teacher": "FAJARDO, CAYHUALLA, JUAN ALBERTO",
          "nrc": "41490",
          "modality": "Remota"
        },
        {
          "day": "Sábado",
          "startTime": "14:00",
          "endTime": "15:29",
          "classroom": "Sala Meet",
          "teacher": "FAJARDO, CAYHUALLA, JUAN ALBERTO",
          "nrc": "41490",
          "modality": "Remota"
        }
      ]
    },
    {
      "nrc": "41493",
      "section": "Opción 12 (LBS)",
      "teacher": "FAJARDO, CAYHUALLA, JUAN ALBERTO",
      "shift": "Noche",
      "modality": "Remota",
      "block": "A",
      "vacancies": 50,
      "schedules": [
        {
          "day": "Jueves",
          "startTime": "20:30",
          "endTime": "21:59",
          "classroom": "Sala Meet",
          "teacher": "FAJARDO, CAYHUALLA, JUAN ALBERTO",
          "nrc": "41493",
          "modality": "Remota"
        },
        {
          "day": "Sábado",
          "startTime": "18:50",
          "endTime": "21:49",
          "classroom": "Sala Meet",
          "teacher": "FAJARDO, CAYHUALLA, JUAN ALBERTO",
          "nrc": "41493",
          "modality": "Remota"
        }
      ]
    },
    {
      "nrc": "47841",
      "section": "Opción 13 (MAI)",
      "teacher": "ALARCON, PORRAS, CARLA MILAGROS",
      "shift": "Tarde",
      "modality": "Remota",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Lunes",
          "startTime": "15:40",
          "endTime": "17:09",
          "classroom": "Sala Meet",
          "teacher": "ALARCON, PORRAS, CARLA MILAGROS",
          "nrc": "47841",
          "modality": "Remota"
        },
        {
          "day": "Lunes",
          "startTime": "17:20",
          "endTime": "18:49",
          "classroom": "Sala Meet",
          "teacher": "ALARCON, PORRAS, CARLA MILAGROS",
          "nrc": "47841",
          "modality": "Remota"
        },
        {
          "day": "Miércoles",
          "startTime": "17:20",
          "endTime": "18:49",
          "classroom": "Sala Meet",
          "teacher": "ALARCON, PORRAS, CARLA MILAGROS",
          "nrc": "47841",
          "modality": "Remota"
        }
      ]
    },
    {
      "nrc": "47836",
      "section": "Opción 14 (NAI)",
      "teacher": "ALARCON, PORRAS, CARLA MILAGROS",
      "shift": "Tarde / Noche",
      "modality": "Remota",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Lunes",
          "startTime": "14:00",
          "endTime": "15:29",
          "classroom": "Sala Meet",
          "teacher": "ALARCON, PORRAS, CARLA MILAGROS",
          "nrc": "47836",
          "modality": "Remota"
        },
        {
          "day": "Martes",
          "startTime": "17:20",
          "endTime": "18:49",
          "classroom": "Sala Meet",
          "teacher": "ALARCON, PORRAS, CARLA MILAGROS",
          "nrc": "47836",
          "modality": "Remota"
        },
        {
          "day": "Martes",
          "startTime": "19:00",
          "endTime": "20:29",
          "classroom": "Sala Meet",
          "teacher": "ALARCON, PORRAS, CARLA MILAGROS",
          "nrc": "47836",
          "modality": "Remota"
        }
      ]
    },
    {
      "nrc": "47849",
      "section": "Opción 15 (ÑAC)",
      "teacher": "GARCIA, MALAGA, DIANA FIORELLA",
      "shift": "Mañana",
      "modality": "Remota",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Jueves",
          "startTime": "08:40",
          "endTime": "10:09",
          "classroom": "Sala Meet",
          "teacher": "GARCIA, MALAGA, DIANA FIORELLA",
          "nrc": "47849",
          "modality": "Remota"
        },
        {
          "day": "Jueves",
          "startTime": "10:20",
          "endTime": "11:49",
          "classroom": "Sala Meet",
          "teacher": "GARCIA, MALAGA, DIANA FIORELLA",
          "nrc": "47849",
          "modality": "Remota"
        },
        {
          "day": "Viernes",
          "startTime": "10:20",
          "endTime": "11:49",
          "classroom": "Sala Meet",
          "teacher": "GARCIA, MALAGA, DIANA FIORELLA",
          "nrc": "47849",
          "modality": "Remota"
        }
      ]
    },
    {
      "nrc": "41492",
      "section": "Opción 16 (QAS)",
      "teacher": "FAJARDO, CAYHUALLA, JUAN ALBERTO",
      "shift": "Tarde",
      "modality": "Remota",
      "block": "A",
      "vacancies": 50,
      "schedules": [
        {
          "day": "Sábado",
          "startTime": "15:40",
          "endTime": "18:39",
          "classroom": "Sala Meet",
          "teacher": "FAJARDO, CAYHUALLA, JUAN ALBERTO",
          "nrc": "41492",
          "modality": "Remota"
        },
        {
          "day": "Viernes",
          "startTime": "17:20",
          "endTime": "18:49",
          "classroom": "Sala Meet",
          "teacher": "FAJARDO, CAYHUALLA, JUAN ALBERTO",
          "nrc": "41492",
          "modality": "Remota"
        }
      ]
    },
    {
      "nrc": "41491",
      "section": "Opción 17 (RAS)",
      "teacher": "FAJARDO, CAYHUALLA, JUAN ALBERTO",
      "shift": "Mañana / Noche",
      "modality": "Remota",
      "block": "A",
      "vacancies": 50,
      "schedules": [
        {
          "day": "Sábado",
          "startTime": "07:00",
          "endTime": "08:29",
          "classroom": "Sala Meet",
          "teacher": "FAJARDO, CAYHUALLA, JUAN ALBERTO",
          "nrc": "41491",
          "modality": "Remota"
        },
        {
          "day": "Sábado",
          "startTime": "08:40",
          "endTime": "10:09",
          "classroom": "Sala Meet",
          "teacher": "FAJARDO, CAYHUALLA, JUAN ALBERTO",
          "nrc": "41491",
          "modality": "Remota"
        },
        {
          "day": "Viernes",
          "startTime": "19:00",
          "endTime": "20:29",
          "classroom": "Sala Meet",
          "teacher": "FAJARDO, CAYHUALLA, JUAN ALBERTO",
          "nrc": "41491",
          "modality": "Remota"
        }
      ]
    },
    {
      "nrc": "41489",
      "section": "Opción 18 (TAS)",
      "teacher": "FAJARDO, CAYHUALLA, JUAN ALBERTO",
      "shift": "Mañana / Noche",
      "modality": "Remota",
      "block": "A",
      "vacancies": 50,
      "schedules": [
        {
          "day": "Domingo",
          "startTime": "08:00",
          "endTime": "10:59",
          "classroom": "Sala Meet",
          "teacher": "FAJARDO, CAYHUALLA, JUAN ALBERTO",
          "nrc": "41489",
          "modality": "Remota"
        },
        {
          "day": "Viernes",
          "startTime": "20:30",
          "endTime": "21:59",
          "classroom": "Sala Meet",
          "teacher": "FAJARDO, CAYHUALLA, JUAN ALBERTO",
          "nrc": "41489",
          "modality": "Remota"
        }
      ]
    },
    {
      "nrc": "41494",
      "section": "Opción 19 (TBS)",
      "teacher": "FAJARDO, CAYHUALLA, JUAN ALBERTO",
      "shift": "Noche / Mañana / Tarde",
      "modality": "Remota",
      "block": "A",
      "vacancies": 50,
      "schedules": [
        {
          "day": "Jueves",
          "startTime": "19:00",
          "endTime": "20:29",
          "classroom": "Sala Meet",
          "teacher": "FAJARDO, CAYHUALLA, JUAN ALBERTO",
          "nrc": "41494",
          "modality": "Remota"
        },
        {
          "day": "Sábado",
          "startTime": "10:20",
          "endTime": "11:49",
          "classroom": "Sala Meet",
          "teacher": "FAJARDO, CAYHUALLA, JUAN ALBERTO",
          "nrc": "41494",
          "modality": "Remota"
        },
        {
          "day": "Sábado",
          "startTime": "12:00",
          "endTime": "13:29",
          "classroom": "Sala Meet",
          "teacher": "FAJARDO, CAYHUALLA, JUAN ALBERTO",
          "nrc": "41494",
          "modality": "Remota"
        }
      ]
    },
    {
      "nrc": "47845",
      "section": "Opción 20 (VAI)",
      "teacher": "ROMERO, VILLAR, CARLOS ANTHONY",
      "shift": "Mañana / Tarde",
      "modality": "Remota",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Lunes",
          "startTime": "10:20",
          "endTime": "11:49",
          "classroom": "Sala Meet",
          "teacher": "ROMERO, VILLAR, CARLOS ANTHONY",
          "nrc": "47845",
          "modality": "Remota"
        },
        {
          "day": "Lunes",
          "startTime": "12:00",
          "endTime": "13:29",
          "classroom": "Sala Meet",
          "teacher": "ROMERO, VILLAR, CARLOS ANTHONY",
          "nrc": "47845",
          "modality": "Remota"
        },
        {
          "day": "Martes",
          "startTime": "10:20",
          "endTime": "11:49",
          "classroom": "Sala Meet",
          "teacher": "ROMERO, VILLAR, CARLOS ANTHONY",
          "nrc": "47845",
          "modality": "Remota"
        }
      ]
    },
    {
      "nrc": "47846",
      "section": "Opción 21 (WAC)",
      "teacher": "ROMERO, VILLAR, CARLOS ANTHONY",
      "shift": "Mañana",
      "modality": "Remota",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Lunes",
          "startTime": "07:00",
          "endTime": "08:29",
          "classroom": "Sala Meet",
          "teacher": "ROMERO, VILLAR, CARLOS ANTHONY",
          "nrc": "47846",
          "modality": "Remota"
        },
        {
          "day": "Lunes",
          "startTime": "08:40",
          "endTime": "10:09",
          "classroom": "Sala Meet",
          "teacher": "ROMERO, VILLAR, CARLOS ANTHONY",
          "nrc": "47846",
          "modality": "Remota"
        },
        {
          "day": "Martes",
          "startTime": "08:40",
          "endTime": "10:09",
          "classroom": "Sala Meet",
          "teacher": "ROMERO, VILLAR, CARLOS ANTHONY",
          "nrc": "47846",
          "modality": "Remota"
        }
      ]
    },
    {
      "nrc": "47855",
      "section": "Opción 22 (YAC)",
      "teacher": "PERALES, CARDENAS, ELBA MARITZA",
      "shift": "Tarde / Noche",
      "modality": "Remota",
      "block": "A",
      "vacancies": 45,
      "schedules": [
        {
          "day": "Martes",
          "startTime": "17:20",
          "endTime": "18:49",
          "classroom": "Sala Meet",
          "teacher": "PERALES, CARDENAS, ELBA MARITZA",
          "nrc": "47855",
          "modality": "Remota"
        },
        {
          "day": "Miércoles",
          "startTime": "19:00",
          "endTime": "21:59",
          "classroom": "Sala Meet",
          "teacher": "PERALES, CARDENAS, ELBA MARITZA",
          "nrc": "47855",
          "modality": "Remota"
        }
      ]
    }
  ]
}
];

export const DAYS_OF_WEEK = [
  "Lunes",
  "Martes",
  "Miércoles",
  "Jueves",
  "Viernes",
  "Sábado",
  "Domingo"
];

export const TIME_SLOTS = [
  "07:00", "08:00", "09:00", "10:00", "11:00", "12:00", 
  "13:00", "14:00", "15:00", "16:00", "17:00", "18:00", 
  "19:00", "20:00", "21:00", "22:00"
];
