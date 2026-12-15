/* Policy Window Monitor: Spanish overlay for data/chile-2026-11.js (window.PWM_DATA_ES).
   Read by assets/app.js on index-es.html only. Entries are matched by id or key, never by position:
   topics by id, calendar by "date|short", report.comingUp by "date|topic|stream", precedents by "date|source".
   _h holds a hash of the English text each translation was made from; when the English text changes
   (for example in a new weekly run), app.js shows the English text until the translation is updated.
   Hash: FNV-1a 32-bit over the UTF-16 code units of the English value (arrays joined with U+0001), 8 hex digits;
   see h32/canon in assets/app.js. To update a translation, replace the text and the hash of its new English source.
   report is used only when report.week (and weekStart) match the latest week in PWM_DATA. */
window.PWM_DATA_ES = {
 "lang": "es",
 "translatedFrom": "2026-12-11",
 "lanes": {
  "Approval": "Aprobación",
  "Public-sector pay": "Reajuste del sector público",
  "Security": "Seguridad",
  "Growth and employment": "Crecimiento y empleo",
  "Sentence reductions": "Rebajas de condena",
  "Fuel prices": "Precio de los combustibles",
  "Cabinet": "Gabinete",
  "Health": "Salud",
  "Budget": "Presupuesto"
 },
 "meta": {
  "title": "Monitor de Ventanas de Oportunidad — Chile",
  "note": "Ejecución piloto. Cada semana una persona revisa los niveles. Una ventana señalada es una apertura probable, no una certeza, ni un respaldo a ninguna propuesta.",
  "_h": {
   "title": "c0ef3bbe",
   "note": "d96bdb7b"
  }
 },
 "statusLabels": {
  "problem": "Ventana del problema",
  "political": "Ventana política",
  "watch": "En observación (una corriente)",
  "closing": "Cerrándose",
  "closed": "Cerrada",
  "none": "Sin ventana",
  "_h": {
   "problem": "d165eac8",
   "political": "e42f2128",
   "watch": "f9575217",
   "closing": "663bdde4",
   "closed": "3201cae5",
   "none": "35005952"
  }
 },
 "levels": [
  "Sin señal",
  "Señal débil",
  "Señal",
  "Señal fuerte"
 ],
 "method": {
  "framework": "El monitor aplica una versión modificada del Marco de Corrientes Múltiples de Kingdon, adaptado con Zahariadis y, para los sistemas presidenciales de América Latina, con Sanjurjo (2020). Cada semana lee una lista acotada de fuentes de cada país, califica la corriente del problema y la corriente política de cada tema, y señala una ventana de oportunidad potencial cuando ambas muestran una señal. La corriente de políticas (soluciones) —ideas, emprendedores, proyectos de ley y su evidencia— se analiza por separado una vez que se señala una ventana.",
  "process": [
   "Reunir y transcribir el material de la semana a partir de la lista de fuentes del país: titulares y bajadas de todo, y texto completo o transcripciones solo de las piezas sobre temas monitoreados y de los programas semanales de análisis político.",
   "Analizar el material en busca de temas comunes según los conceptos de la corriente del problema (eventos focalizadores, cambios en indicadores, retroalimentación, relevancia pública, consenso en el marco) y de la corriente política (aprobación del gobierno, intenciones del gobierno y herramientas de agenda, clima nacional, fuerzas organizadas, hechos dentro del gobierno). Cada ítem codificado conserva su contexto: fuente, programa, quién habla y fecha.",
   "Leer cada señal a la luz de los precedentes del tema (episodios anteriores, como paros, protestas o ventanas previas sobre el mismo asunto) y de su propio nivel habitual de atención.",
   "Ponderar cada concepto según su corroboración: gana fuerza cuando aparece en más de una fuente independiente en la misma semana.",
   "Proponer un nivel para cada corriente y tema, con un fundamento breve que cite los ítems en que se basa.",
   "Un revisor lee las señales propuestas y sus fundamentos, y las aprueba, modifica o rechaza.",
   "Publicar las señales y los niveles aprobados."
  ],
  "sourceTypes": [
   [
    "Prensa escrita y noticias en línea",
    "Eventos focalizadores, informes sobre indicadores y retroalimentación, decisiones del gobierno"
   ],
   [
    "Columnas y artículos de opinión",
    "Encuadres, impulsores del problema y posiciones de las élites, en especial las páginas de opinión del fin de semana"
   ],
   [
    "Noticias de radio y TV, incluidos los matinales",
    "La relevancia tal como la percibe el público; declaraciones de ministros y parlamentarios"
   ],
   [
    "Entrevistas políticas, programas de conversación y pódcasts",
    "Declaraciones que generan atención; intenciones anunciadas; posiciones de los partidos"
   ],
   [
    "Encuestas de opinión",
    "Cambios en los problemas más importantes (relevancia); aprobación y clima nacional"
   ],
   [
    "Indicadores clave e informes oficiales",
    "Cambios en crecimiento, inflación, desempleo, inversión, delincuencia"
   ],
   [
    "Registros del Congreso",
    "Proyectos de ley, urgencias, votaciones inusuales y comportamiento de las coaliciones"
   ],
   [
    "Documentos y discursos del Ejecutivo",
    "Programa, mensajes presidenciales, presupuesto, discursos en actividades empresariales y de la sociedad civil"
   ],
   [
    "Registros de lobby",
    "Acceso de los intereses organizados a quienes toman decisiones"
   ],
   [
    "Calendario de hitos",
    "Debate presupuestario, votaciones programadas, elecciones, aniversarios (para la dimensión temporal)"
   ],
   [
    "Periodismo de datos y boletines de análisis",
    "Cambios en indicadores con precedente histórico; agregación de encuestas"
   ]
  ],
  "publicLimitations": [
   "Las ventanas son difíciles de anticipar; el monitor estima ventanas probables y puede equivocarse.",
   "Los niveles dependen del juicio del revisor. Las descripciones explícitas de cada nivel, las citas con contexto y la corroboración reducen la subjetividad, pero no la eliminan.",
   "Una lista acotada de fuentes puede pasar por alto lo que ocurre fuera de ella; una red de detección de alzas en la cobertura y los aportes de los revisores lo corrigen en parte.",
   "Algunas fuentes están tras un muro de pago o solo disponibles en audio o video.",
   "La atención de los medios favorece los temas dramáticos por sobre los técnicos; las encuestas y los indicadores equilibran esto en parte.",
   "Una ventana señalada es una apertura probable, no una certeza, ni un respaldo a ninguna propuesta."
  ],
  "levels": [
   "Sin señal",
   "Señal débil",
   "Señal",
   "Señal fuerte"
  ],
  "rules": [
   "Se señala una ventana potencial cuando la corriente del problema y la corriente política están ambas en nivel 2 o 3 en la misma semana.",
   "La corriente que llegó primero al nivel 2 define el acoplamiento: ventana del problema (consecuente) o ventana política (doctrinario).",
   "El nivel político baja en uno cuando la aprobación o el clima nacional están claramente en contra de la medida, o cuando la aritmética de las coaliciones sugiere un bloqueo.",
   "Las señales del Ejecutivo tienen precedencia sobre las del Congreso.",
   "Un nivel se mantiene hasta dos semanas sin ítems nuevos y luego baja un nivel.",
   "La corriente de políticas (soluciones) se revisa solo en los temas en que se ha señalado una ventana.",
   "Desde W10, cada nivel de corriente se apoya en verificaciones de concepto: una por tema y concepto (por ejemplo, el precio de los combustibles como evento focalizador y, por separado, como tema relevante), cada una con su propio fundamento, evidencia y fuerza (1: una mención o una sola fuente; 2: sustantiva, de dos o más fuentes independientes o de una fuente directa; 3: decisiva). El revisor aprueba primero las verificaciones de concepto y después el nivel de la corriente.",
   "Los temas presupuestarios cuentan en la corriente del problema solo cuando hay un hecho: un recorte que genera cobertura, una partida rechazada o no aprobada, una votación fallida o un empate. El debate presupuestario rutinario es técnico y se codifica en la corriente política (desde W10, regla del revisor)."
  ],
  "_h": {
   "framework": "0e742fb4",
   "process": "1f501ea5",
   "sourceTypes": "713cade7",
   "publicLimitations": "b124a894",
   "levels": "38894da6",
   "rules": "f18322e2"
  }
 },
 "context": {
  "executive": "Presidente José Antonio Kast (Partido Republicano), en el cargo desde el 11 de marzo de 2026.",
  "approvalNote": "Cadem (6 de diciembre): 29% aprueba y 68% desaprueba; Criteria (6 de diciembre): 22% y 70% (desde 26% y 64% el 29 de noviembre). CEP (1 de diciembre) registró 21% y 69%; Pulso Ciudadano, 21,4% y 66,5% (29 de noviembre); Black & White, 21% (4 de diciembre). Cadem: 70% cree que el gobierno resuelve los problemas a medida que surgen y 71% duda de que haya resultados visibles al 11 de marzo.",
  "problems": [
   "IPC de noviembre: 4,8% en doce meses y 0,6% en el mes (INE, 7 de diciembre); desempleo de 10,0% en agosto–octubre; Imacec de octubre −1,7%; reunión del Banco Central el 15 de diciembre.",
   "Delincuencia: según Cadem, 61% cree que aumentó y 73% que es más violenta; Operación Alcatraz (50 detenidos, 33 de ellos funcionarios de Gendarmería); los sospechosos del homicidio en Bellavista fueron detenidos en Argentina el 8 de diciembre y su traslado a Chile se fijó para el 10 de diciembre.",
   "Sector público: la ANEF contabiliza más de 2.000 no renovaciones de contrata (9 de diciembre); el proyecto de reajuste (4,6% más la cláusula de inflación) se vota el 14 de diciembre."
  ],
  "budget": "Presupuesto 2027 despachado el 25 de noviembre; el pleno del Tribunal Constitucional tenía previsto revisar tres requerimientos el 9 y 10 de diciembre (fondos regionales, asignación del INDH y unas 20 glosas impugnadas por el Ejecutivo). Proyecto de reajuste del sector público (boletín 18940) con discusión inmediata; la Comisión de Hacienda vota las disposiciones pendientes el 14 de diciembre.",
  "cabinet": "Tercer cambio de gabinete en nueve meses: el ministro de Vivienda Iván Poduje salió el 4 de diciembre; el 9 de diciembre Guillermo Rolando asumió Vivienda y Gonzalo Arenas pasó a ser ministro de la Segegob y vocero; el ministro del Interior, Alvarado, queda solo a cargo de Interior. El ministro de Justicia, Rabat, se mantiene. El Presidente no ha descartado nuevos cambios; la comisión Nueva Arquitectura del Estado entrega su informe a fines de diciembre.",
  "_h": {
   "executive": "c370e639",
   "approvalNote": "ff8e0417",
   "problems": "a0b8417d",
   "budget": "f641bfca",
   "cabinet": "a823ef9c"
  }
 },
 "concepts": {
  "Focusing event": {
   "definition": "Un hecho repentino y visible (una crisis, un desastre, un escándalo, un paro o una votación fallida) que concentra de golpe la atención en un problema.",
   "_h": {
    "definition": "33d11b58"
   }
  },
  "Indicator change": {
   "definition": "Un movimiento en una medición periódica (inflación, desempleo, delincuencia, crecimiento, listas de espera) que muestra que un problema empeora o mejora.",
   "_h": {
    "definition": "7ed0995e"
   }
  },
  "Feedback": {
   "definition": "Evidencia sobre cómo funciona un programa o una decisión existente: evaluaciones, auditorías, fallas de implementación, reclamos.",
   "_h": {
    "definition": "bb1b811c"
   }
  },
  "Salience": {
   "definition": "Cuánta atención presta el público al tema: su lugar entre los “problemas más importantes” en las encuestas o una cobertura intensa y sostenida.",
   "_h": {
    "definition": "7adf2b1f"
   }
  },
  "Frame consensus": {
   "definition": "Actores de distintos lados describen el tema de la misma manera y coinciden en que es un problema.",
   "_h": {
    "definition": "8b55db22"
   }
  },
  "Government approval": {
   "definition": "Aprobación del Presidente o del gobierno en las encuestas. Una aprobación baja reduce el margen para medidas impopulares; una alta lo amplía.",
   "_h": {
    "definition": "a3173d37"
   }
  },
  "National mood": {
   "definition": "Sentimiento público general que empuja a favor o en contra de actuar, como el apoyo a una demanda o el pesimismo económico.",
   "_h": {
    "definition": "9bb4bc9e"
   }
  },
  "Agenda tool used (urgency)": {
   "definition": "El Ejecutivo pone una urgencia legislativa a un proyecto (simple, suma o discusión inmediata) y fuerza un calendario.",
   "_h": {
    "definition": "7cc6d221"
   }
  },
  "Agenda tool used (budget)": {
   "definition": "Se agregan, recortan o restituyen fondos mediante la Ley de Presupuestos o por decreto.",
   "_h": {
    "definition": "6d3a38e0"
   }
  },
  "Government intention": {
   "definition": "El Ejecutivo anuncia un plan, ingresa un proyecto de ley o asume un compromiso en un discurso.",
   "_h": {
    "definition": "4a2019ad"
   }
  },
  "Coalition or vote": {
   "definition": "Posiciones de los partidos, conteos de votos y votaciones en el Congreso que muestran si una medida puede aprobarse.",
   "_h": {
    "definition": "73502491"
   }
  },
  "Organised forces": {
   "definition": "Sindicatos, gremios empresariales, ONG y otros intereses organizados que se movilizan, hacen paro o ejercen lobby.",
   "_h": {
    "definition": "57f508ff"
   }
  },
  "Events within government": {
   "definition": "Cambios de gabinete, renuncias o disputas internas que alteran quién decide.",
   "_h": {
    "definition": "919ad571"
   }
  }
 },
 "conceptOld": {
  "Problem broker": "Etiqueta v0.3: un actor que presenta una situación como problema público y la empuja a la agenda.",
  "Competing frame": "Etiqueta v0.3: los actores describen el tema de formas contrapuestas (lo opuesto al consenso en el marco).",
  "Entrepreneur": "Etiqueta v0.3 (corriente de políticas): una persona o grupo que impulsa una propuesta específica.",
  "Idea mentioned": "Etiqueta v0.3 (corriente de políticas): una idea de política mencionada en el debate público.",
  "Idea adopted": "Etiqueta v0.3 (corriente de políticas): una idea de política adoptada por quien toma decisiones.",
  "Bill with specific intervention": "Etiqueta v0.3 (corriente de políticas): un proyecto de ley que establece una intervención concreta.",
  "_h": {
   "Problem broker": "6e4ad8d2",
   "Competing frame": "f6747954",
   "Entrepreneur": "2c450b6e",
   "Idea mentioned": "e8158ecf",
   "Idea adopted": "14711020",
   "Bill with specific intervention": "b0295d6e"
  }
 },
 "calendar": {
  "2026-12-13|Polls": {
   "label": "Encuestas semanales Cadem Plaza Pública y Criteria (patrón dominical, esperado)",
   "short": "Encuestas",
   "_h": {
    "label": "c2028528",
    "short": "2bb310b1"
   }
  },
  "2026-12-14|Pay bill": {
   "label": "Proyecto de reajuste del sector público: la Comisión de Hacienda de la Cámara vota las disposiciones pendientes (08:30) y luego la Sala (17:00)",
   "short": "Reajuste",
   "_h": {
    "label": "2fa650b4",
    "short": "9f1141d6"
   }
  },
  "2026-12-14|Committee": {
   "label": "Sesiones de la Comisión de Constitución del Senado sobre los proyectos de seguridad (tres por semana según su presidente; tabla no publicada)",
   "short": "Comisión",
   "_h": {
    "label": "92bd596e",
    "short": "65aef2a6"
   }
  },
  "2026-12-15|RPM": {
   "label": "Reunión de Política Monetaria del Banco Central (TPM 4,5%)",
   "short": "RPM",
   "_h": {
    "label": "e3bf125e",
    "short": "d0b33ab6"
   }
  },
  "2026-12-15|PNL accusation": {
   "label": "Acusación constitucional del PNL contra jueces (anunciada para mediados de diciembre)",
   "short": "Acusación PNL",
   "_h": {
    "label": "5f6bc2f0",
    "short": "b0833cb1"
   }
  },
  "2026-12-16|IPoM": {
   "label": "Informe de Política Monetaria (IPoM) de diciembre",
   "short": "IPoM",
   "_h": {
    "label": "9ae8ce7f",
    "short": "4b1444cc"
   }
  },
  "2026-12-16|ENAP": {
   "label": "Informe semanal de precios de combustibles de ENAP (patrón de los miércoles, esperado)",
   "short": "ENAP",
   "_h": {
    "label": "d605f27a",
    "short": "2f56f893"
   }
  },
  "2026-12-21|Labour package": {
   "label": "Ingreso del paquete de unas diez medidas del Ministerio del Trabajo (“la próxima semana o la subsiguiente”, dicho el 6 de diciembre)",
   "short": "Paquete laboral",
   "_h": {
    "label": "b9fce3e0",
    "short": "8cb4095e"
   }
  },
  "2026-12-25|Security target": {
   "label": "Meta del Presidente para la agenda de seguridad (proyectos con urgencia)",
   "short": "Meta seguridad",
   "_h": {
    "label": "21244baa",
    "short": "0ff08f74"
   }
  },
  "2026-12-27|State architecture": {
   "label": "La comisión Nueva Arquitectura del Estado termina su plazo de 120 días (fines de diciembre; la fusión Interior–Segegob la espera)",
   "short": "Arquitectura del Estado",
   "_h": {
    "label": "93c9fb14",
    "short": "74563b0d"
   }
  },
  "2026-12-30|INE": {
   "label": "Desempleo INE, septiembre–noviembre (esperado cerca del 30 de diciembre; podría pasar a enero)",
   "short": "INE",
   "_h": {
    "label": "d55dde2e",
    "short": "e9c3b041"
   }
  },
  "2026-12-31|PNL deadline": {
   "label": "Plazo del PNL al ministro de Salud sobre el programa de afirmación de género",
   "short": "Plazo PNL",
   "_h": {
    "label": "51f41b6b",
    "short": "9d56653b"
   }
  },
  "2027-01-01|Budget in force": {
   "label": "Entra en vigor la Ley de Presupuestos 2027",
   "short": "Presupuesto vigente",
   "_h": {
    "label": "f121de9f",
    "short": "33a89474"
   }
  },
  "2027-01-04|Imacec": {
   "label": "Imacec de noviembre (esperado; el 1 de enero es feriado)",
   "short": "Imacec",
   "_h": {
    "label": "482d1a0b",
    "short": "b410d2df"
   }
  },
  "2027-01-08|CPI": {
   "label": "IPC de diciembre (patrón del INE, cerca del día 8; esperado)",
   "short": "IPC",
   "_h": {
    "label": "da82196c",
    "short": "38250a5d"
   }
  },
  "2027-02-03|3 Feb": {
   "label": "Se hace efectiva la renuncia de la presidenta del Banco Central, Rosanna Costa",
   "short": "3 feb",
   "_h": {
    "label": "87ec2e7a",
    "short": "07821927"
   }
  },
  "2027-03-11|100 days": {
   "label": "Primer aniversario del gobierno y meta de empleo de 100 días del Presidente",
   "short": "100 días",
   "_h": {
    "label": "256d4561",
    "short": "0fbb3ec7"
   }
  },
  "2027-04-07|Cap expires": {
   "label": "Vence el tope al precio de los combustibles de la Ley 21.857",
   "short": "Vence el tope",
   "_h": {
    "label": "6bfec0fe",
    "short": "c4ecd627"
   }
  }
 },
 "policyChecks": {
  "T07": {
   "ideas": [
    "Eliminar el umbral del artículo 203",
    "Fondo Sala Cuna financiado con una cotización empleadora de 0,30% compensada con menores cotizaciones al seguro de cesantía",
    "Tope de 20% al copago de las familias (prometido, en un proyecto posterior)",
    "Cobertura para trabajadoras de casa particular desde el segundo año"
   ],
   "entrepreneurs": [
    "Tomás Rau (Trabajo)",
    "ChileMujeres (propuesta del 0,30%)",
    "Sen. Yasna Provoste (financiamiento alternativo)"
   ],
   "bills": [
    "Boletín 14.782-13: la Cámara lo aprobó el 18 de noviembre (132–0–12; financiamiento 114–1–29); tercer trámite en el Senado el 24 y 25 de noviembre"
   ],
   "evidence": "Existen varias revisiones sistemáticas",
   "applicability": "Alta",
   "evidenceNote": "Los metaanálisis encuentran que una mayor oferta de cuidado infantil aumenta el empleo de las madres; existen estudios primarios chilenos sobre la obligación del art. 203. Diseño del copago: estudios primarios, sin síntesis.",
   "_h": {
    "ideas": "c276b502",
    "entrepreneurs": "59c8d3a3",
    "bills": "3fe4dba9",
    "evidence": "1dbb13db",
    "applicability": "be0a061d",
    "evidenceNote": "b9ee4cd1"
   }
  },
  "T08": {
   "ideas": [
    "Trayectoria de austeridad del gobierno (balance estructural de −1,8%)",
    "Indicaciones de restitución",
    "Acuerdo amplio de sostenibilidad fiscal (CFA)"
   ],
   "entrepreneurs": [
    "Jorge Quiroz",
    "CFA (Paula Benavides)"
   ],
   "bills": [
    "Ley de Presupuestos 2027"
   ],
   "evidence": "Existen varias revisiones sistemáticas",
   "applicability": "Media",
   "evidenceNote": "Metaanálisis sobre reglas fiscales y déficits. Qué recortes hacen menos daño: no se encontró síntesis.",
   "_h": {
    "ideas": "e4c66336",
    "entrepreneurs": "628cf440",
    "bills": "805e7269",
    "evidence": "1dbb13db",
    "applicability": "09be5f96",
    "evidenceNote": "b4f658c9"
   }
  },
  "T09": {
   "ideas": [
    "Restituir la Ley Ricarte Soto (en parte hecho)",
    "Aumentar el per cápita de atención primaria sin fusionar programas",
    "Proteger la inmunización y la salud mental"
   ],
   "entrepreneurs": [
    "Sen. Juan Luis Castro",
    "Gremios de la salud"
   ],
   "bills": [
    "Presupuesto de Salud (partida); atención primaria rechazada"
   ],
   "evidence": "Existen varias revisiones sistemáticas",
   "applicability": "Media–alta",
   "evidenceNote": "Revisiones sobre el fortalecimiento de la atención primaria y la cobertura de inmunización. Recortes a la cobertura de alto costo: no se encontró síntesis.",
   "_h": {
    "ideas": "8bba258e",
    "entrepreneurs": "1e57d2c7",
    "bills": "f3c62c64",
    "evidence": "1dbb13db",
    "applicability": "49714653",
    "evidenceNote": "fc6d9ae8"
   }
  },
  "T14": {
   "ideas": [
    "Restituir Yo Elijo Mi PC (CLP 35.000 millones, adoptado en el protocolo del Senado)",
    "Rediseño del programa para 2028",
    "Reemplazo del CAE por un crédito contingente al ingreso (mesa de trabajo)",
    "Dotación de los SLEP"
   ],
   "entrepreneurs": [
    "Sen. Yasna Provoste (presidenta, cuarta subcomisión mixta)",
    "Colegio de Profesores",
    "Jorge Quiroz"
   ],
   "bills": [
    "Partida de Educación: protocolo del Senado el 19 de noviembre; tercer trámite el 23 de noviembre"
   ],
   "evidence": "Existen varias revisiones sistemáticas",
   "applicability": "Media",
   "evidenceNote": "Los programas que solo entregan equipos muestran efectos pequeños en el aprendizaje; el software ligado a la pedagogía da mejores resultados. Dotación de los SLEP: no se encontró evidencia.",
   "_h": {
    "ideas": "13c3bb13",
    "entrepreneurs": "d231d08d",
    "bills": "7226b3f1",
    "evidence": "1dbb13db",
    "applicability": "09be5f96",
    "evidenceNote": "05f9a07e"
   }
  },
  "T02": {
   "ideas": [
    "Mantener el modelo territorial de Calles sin Violencia",
    "Adoptar el Plan FOCO"
   ],
   "entrepreneurs": [
    "Carolina Tohá",
    "Pilar Giannini"
   ],
   "bills": [
    "Presupuesto de Seguridad (partida)"
   ],
   "evidence": "Existen varias revisiones sistemáticas",
   "applicability": "Media",
   "evidenceNote": "Las revisiones Campbell sobre patrullaje en puntos críticos y disuasión focalizada muestran reducciones del delito. Ninguno de los dos planes tiene una evaluación de impacto publicada; una publicada antes del 30 de noviembre podría distinguir entre ellos.",
   "_h": {
    "ideas": "346213ba",
    "entrepreneurs": "cf511824",
    "bills": "4f2492e2",
    "evidence": "1dbb13db",
    "applicability": "09be5f96",
    "evidenceNote": "cb681c9c"
   }
  },
  "T04": {
   "ideas": [
    "Reformar el sistema de aplicación de la Ley 19.856",
    "Revocar las rebajas",
    "Eliminar los indultos",
    "Excluir los delitos sexuales contra menores y los crímenes de lesa humanidad"
   ],
   "entrepreneurs": [
    "Fernando Rabat"
   ],
   "bills": [
    "Anunciado, no ingresado"
   ],
   "evidence": "No se encontró evidencia",
   "applicability": "Baja–media",
   "evidenceNote": "No hay síntesis sobre regímenes administrativos de rebaja de condena; existen revisiones sobre tratamiento de ofensores sexuales y reincidencia. No hay una alternativa basada en evidencia en esta ventana.",
   "_h": {
    "ideas": "c5b49dd7",
    "entrepreneurs": "e0c055de",
    "bills": "fb993b41",
    "evidence": "6070b897",
    "applicability": "49c1cb9d",
    "evidenceNote": "b29df2f8"
   }
  },
  "T05": {
   "ideas": [
    "Límites de duración y de derivados",
    "Compensación",
    "Paso más rápido a fondos generacionales"
   ],
   "entrepreneurs": [
    "Ninguno califica"
   ],
   "bills": [
    "Ninguno"
   ],
   "evidence": "Estudios primarios, sin síntesis",
   "applicability": "Media",
   "evidenceNote": "Estudios primarios sobre fondos por defecto y de ciclo de vida; no hay síntesis sobre límites al riesgo de derivados; no se encontró evidencia sobre compensación. Esta ventana carece de una alternativa viable.",
   "_h": {
    "ideas": "b7185aab",
    "entrepreneurs": "c8f24204",
    "bills": "304ff7fb",
    "evidence": "16088521",
    "applicability": "09be5f96",
    "evidenceNote": "1c5791b9"
   }
  },
  "T06": {
   "ideas": [
    "Subsidios a la contratación (“Chile Despega con Más Pega”, unos 33.000 otorgados de 100.000)",
    "Proyecto de contrato por horas (aprobado en general en la Comisión de Trabajo del Senado)",
    "Programa Empleo 360 desde enero de 2027",
    "Pacto tripartito “Trabajo 3x3” de la Sofofa: capacitación, reconversión, flexibilidad",
    "Permisos más rápidos para obras públicas e inversión",
    "Sala Cuna Universal como medida de empleo femenino"
   ],
   "entrepreneurs": [
    "José Antonio Kast (prueba de los 100 días)",
    "Gustavo Rosende (subsecretario del Trabajo)",
    "Rosario Navarro (Sofofa)",
    "Susana Jiménez (CPC)",
    "Claudio Orrego (gobernador de la RM, crítico)"
   ],
   "bills": [
    "Proyecto de contrato por horas: aprobado en general por la Comisión de Trabajo del Senado (Pauta, 25 de noviembre); boletín por verificar"
   ],
   "evidence": "Existen varias revisiones sistemáticas",
   "applicability": "Media",
   "evidenceNote": "Los metaanálisis de programas activos del mercado laboral encuentran que los subsidios a la contratación y la capacitación aumentan más el empleo a dos o tres años que en el primer año; los efectos dependen de la focalización. No se encontró síntesis sobre contratos por horas.",
   "_h": {
    "ideas": "728ed453",
    "entrepreneurs": "5cd15c71",
    "bills": "de41f956",
    "evidence": "1dbb13db",
    "applicability": "09be5f96",
    "evidenceNote": "eb7c550a"
   }
  },
  "T12": {
   "ideas": [
    "Impuesto específico a los vapeadores, con tasas inferiores a las de los cigarrillos"
   ],
   "entrepreneurs": [
    "Jorge Quiroz",
    "Especialistas de la U. de Chile"
   ],
   "bills": [
    "Ninguno ingresado"
   ],
   "evidence": "Existen varias revisiones sistemáticas",
   "applicability": "Media",
   "evidenceNote": "IARC Handbook vol. 14: evidencia suficiente de que los impuestos al tabaco previenen el inicio y la adopción del consumo entre jóvenes. Detonante: que Hacienda ingrese el proyecto.",
   "_h": {
    "ideas": "1bcb42fe",
    "entrepreneurs": "214d594c",
    "bills": "3955ce19",
    "evidence": "1dbb13db",
    "applicability": "09be5f96",
    "evidenceNote": "11267802"
   }
  },
  "T21": {
   "ideas": [
    "Congelar los precios hasta el 7 de abril de 2027 (adoptado)",
    "Ampliar la devolución del impuesto al diésel según tamaño de empresa (adoptado)",
    "Transferencias focalizadas en lugar de apoyo general a los precios (economistas)",
    "Extender las devoluciones a pescadores, agricultores y transporte escolar (declarado inadmisible; mesas de trabajo)"
   ],
   "entrepreneurs": [
    "Jorge Quiroz (Hacienda)",
    "Confederaciones de camioneros (Fuerza del Norte, Centro-Sur)",
    "Sens. Vodanovic y Huenchumilla (críticos)"
   ],
   "bills": [
    "Ley 21.857, publicada el 17 de noviembre de 2026 (Cámara 125–3, Senado 33 a favor)"
   ],
   "evidence": "Existen revisiones sobre subsidios a los combustibles; no se encontraron sobre fondos de estabilización de precios",
   "applicability": "Media",
   "evidenceNote": "Estudios comparados entre países sobre subsidios a la energía encuentran que el apoyo general al precio de los combustibles es regresivo y costoso en comparación con las transferencias focalizadas. No se encontró síntesis sobre fondos de estabilización de precios como el Mepco.",
   "_h": {
    "ideas": "311c6f3a",
    "entrepreneurs": "e3bcc27f",
    "bills": "3ca06df6",
    "evidence": "ad082dc9",
    "applicability": "09be5f96",
    "evidenceNote": "aa7c8802"
   }
  },
  "T01": {
   "ideas": [
    "Proyectos con discusión inmediata: registro de ADN y procedimiento penal, obstrucción del transporte (“Antibarricadas 2.0”), ocultamiento del rostro en eventos masivos, protección de las policías",
    "Legítima defensa privilegiada y controles de identidad (suma urgencia)",
    "Reglas para el Uso de la Fuerza de policías y Fuerzas Armadas (ley anterior, W5)",
    "Controles contra la corrupción penitenciaria tras la Operación Alcatraz"
   ],
   "entrepreneurs": [
    "Presidente José Antonio Kast",
    "Ministro de la Segpres José García Ruminot",
    "Sen. Andrés Longton (RN)",
    "Sen. Vlado Mirosevic (PL), presidente de la comisión, crítico",
    "Carolina Tohá (exministra del Interior), crítica"
   ],
   "bills": [
    "Nueve proyectos de seguridad del ACOT con urgencias desde el 2 de diciembre (cuatro con discusión inmediata); números de boletín por verificar en senado.cl"
   ],
   "evidence": "Evidencia mixta",
   "applicability": "Media",
   "evidenceNote": "Por verificar: las evaluaciones de aumentos de penas para delitos contra el orden público suelen encontrar efectos disuasivos pequeños; la evidencia sobre bases de datos de ADN sugiere algunas mejoras en las tasas de esclarecimiento. Esta semana no se revisó ninguna síntesis.",
   "_h": {
    "ideas": "725d3970",
    "entrepreneurs": "6f6468d0",
    "bills": "5d11041b",
    "evidence": "419d8b6d",
    "applicability": "09be5f96",
    "evidenceNote": "69ec909f"
   }
  }
 },
 "topics": {
  "T01": {
   "name": "Crimen organizado y Reglas para el Uso de la Fuerza (RUF)",
   "short": "Reglas de Uso de la Fuerza",
   "statusLabel": "Ventana del problema: tema paraguas esta semana (se propone dividirlo en T28–T30); proyectos de seguridad con urgencia",
   "type": "Ventana del problema",
   "coupling": "Doctrinario",
   "opened": "Política, antes del período",
   "timing": "Sesiones de la Comisión de Constitución del Senado la semana del 14 de diciembre (tres por semana según su presidente; tabla no publicada); meta del Presidente para la agenda de seguridad al 25 de diciembre (declarada)",
   "problem": "La delincuencia es el principal problema en las encuestas (CEP, 57%), con atención sostenida.",
   "politics": "Urgencias en nueve proyectos (2 de diciembre); la comisión, presidida por el senador Mirosevic (PL), ha despachado cuatro proyectos y sesiona tres veces por semana según su presidente. El gobierno no tiene mayoría en ella. Arrau (9 de diciembre): siete proyectos con discusión inmediata pendientes.",
   "policy": "Ocho reglas graduadas, desde la presencia policial hasta la fuerza letal. Un proyecto del gobierno anterior, adoptado por el actual.",
   "frames": "“La seguridad como condición previa” frente a proporcionalidad y derechos humanos. Convergencia parcial.",
   "changed": "La ventana sigue señalada con problema 2 y política 2 (se mantiene como tema paraguas según la decisión del 10 de diciembre). Problema: según Cadem, 61% cree que la delincuencia aumentó; los sospechosos del caso Bellavista fueron detenidos en Argentina y su traslado a Chile se fijó para el 10 de diciembre, y las autoridades citan una baja de los homicidios. Política: siguen vigentes las urgencias del 2 de diciembre; según Arrau, Araya (PPD) y Longton (RN), la Comisión de Constitución del Senado no ha movido los proyectos, su presidente niega obstruirlos, y según Cadem 56% cree que los proyectos del Ejecutivo aportan poco. Cárceles (T28), protección policial (T29) y delitos contra el orden público (T30) se proponen como temas, y el proyecto de retención migratoria pasa a T03.",
   "entrepreneurs": [
    "Martín Arrau (ministro de Seguridad)",
    "Senador Cristián Vial"
   ],
   "_h": {
    "name": "bcb59a35",
    "short": "f98c534c",
    "statusLabel": "7df12cd9",
    "type": "d165eac8",
    "coupling": "4ada5ccd",
    "opened": "866b2fef",
    "timing": "0bbbe367",
    "problem": "5fc9b40d",
    "politics": "7bfd972f",
    "policy": "409dca80",
    "frames": "0048163f",
    "changed": "540c7e69",
    "entrepreneurs": "4aa13298"
   }
  },
  "T02": {
   "name": "Calles sin Violencia reemplazado por el Plan FOCO",
   "short": "Calles sin Violencia → FOCO",
   "statusLabel": "En observación: solo política",
   "opened": "Política, W4",
   "timing": "No se conoce un hito con fecha",
   "problem": "Nivel 2 en W4–W5 y luego 1, a medida que la atención se diluyó. Impulsora del problema: Carolina Tohá, quien considera el programa central para revertir el alza de los homicidios.",
   "politics": "El presupuesto 2027 reemplaza Calles sin Violencia por FOCO. Barrio Prioritario se recorta 43,4%; la Subsecretaría de Prevención del Delito recibe +2,9%.",
   "policy": "Compiten dos alternativas con nombre. La subsecretaria Pilar Giannini afirma que FOCO tiene un mejor diseño y medición; no se ha publicado una evaluación de ninguno de los dos.",
   "frames": "“Eliminación” frente a “reformulación”. Sin convergencia.",
   "changed": "Política 2→1 por la regla de arrastre (sin ítems sobre el Plan FOCO desde W4); los proyectos de seguridad de esta semana se codifican en T01.",
   "closing": "La atención se diluyó (W6)",
   "reopen": "Un alza de los homicidios o una evaluación de cualquiera de los dos planes",
   "entrepreneurs": [
    "Pilar Giannini (subsecretaria)"
   ],
   "_h": {
    "name": "3338d3f2",
    "short": "2e0e239a",
    "statusLabel": "8b8da75d",
    "opened": "6a020951",
    "timing": "f49076a5",
    "problem": "7a0bc098",
    "politics": "e95709e1",
    "policy": "277332eb",
    "frames": "5df8708d",
    "changed": "6a088c09",
    "closing": "c770d1e5",
    "reopen": "7123ec30",
    "entrepreneurs": "3de49ccf"
   }
  },
  "T03": {
   "name": "Migración: expulsiones y detención",
   "short": "Expulsiones de migrantes",
   "statusLabel": "Cerrada (ley despachada el 20 de octubre)",
   "type": "Ventana política",
   "coupling": "Doctrinario",
   "opened": "Política, W7",
   "timing": "Comisión de Constitución del Senado sobre el proyecto de retención migratoria (semana del 14 de diciembre; sin sesión anunciada); próximo vuelo de expulsión de la FACh (sin fecha)",
   "problem": "La preocupación por la inmigración bajó a 13% (CEP). 1.468 expulsiones desde marzo (fuente secundaria).",
   "politics": "Ley despachada el 20 de octubre (Senado 37–0–1): ingreso a domicilios con orden judicial y prohibición de reingreso ampliada de 3 a 5 años. Los diputados rechazaron la detención de 60 días; el Presidente los emplazó públicamente.",
   "policy": "Proyecto aprobado. Hay pendiente un proyecto aparte para tipificar como delito el ingreso irregular (etapa no verificada).",
   "frames": "Control y fiscalización frente a derechos. No evaluado en detalle.",
   "changed": "Problema sin cambios en 1; el revisor fijó política en 1, desde 2 (13 de diciembre): Arrau (9 de diciembre) menciona el proyecto de retención migratoria (amplía el límite de cinco días antes de la expulsión) entre los siete proyectos que la Comisión de Constitución del Senado no ha movido.",
   "closing": "Decisión tomada; acción fallida (detención de 60 días)",
   "reopen": "Que se reactive la reforma de la detención o el delito de ingreso irregular",
   "_h": {
    "name": "f6062c4c",
    "short": "b1a013a5",
    "statusLabel": "025b1ed9",
    "type": "e42f2128",
    "coupling": "4ada5ccd",
    "opened": "67020498",
    "timing": "daa9f819",
    "problem": "8bb8aee7",
    "politics": "540e3dcd",
    "policy": "c7e2c413",
    "frames": "60cc483d",
    "changed": "902a8fe5",
    "closing": "0601d5f6",
    "reopen": "8149a3fe"
   }
  },
  "T04": {
   "name": "Rebajas administrativas de condena (“caso Rabat”)",
   "short": "Rebajas de condena",
   "statusLabel": "Cerrada (acción fallida: acusación rechazada el 30 de noviembre)",
   "type": "Ventana del problema",
   "coupling": "Consecuente",
   "opened": "Problema, W7",
   "timing": "Acusación del PNL contra jueces, cerca de mediados de diciembre (anunciada por su presidente); proyecto de derogación (Boletín 18.881-25) en la Comisión de Constitución del Senado, sin fecha",
   "problem": "Evento focalizador: 56 rebajas para condenados por delitos sexuales contra menores, además de rebajas para crímenes de lesa humanidad y para 115 extranjeros condenados por drogas. Cadem (27 de octubre): 94% rechaza las rebajas; 77% desaprueba el manejo del ministro.",
   "politics": "75–69–9 (30 de noviembre). Criteria: 64% apoya la destitución (72% el 15 de noviembre); Pulso Ciudadano: 60,8% respaldaba la acusación.",
   "policy": "El ministro promueve una solución concreta y tiene acceso a las instancias de decisión. No se ha ingresado un proyecto.",
   "frames": "“Error ilegítimo” frente a “cumplimiento de la ley”. Convergencia parcial en contra de las rebajas.",
   "changed": "Ventana cerrada: la Cámara rechazó la acusación por 75–69–9 el 30 de noviembre (la decidieron nueve abstenciones: tres UDI, tres PDG, dos RN y una de Demócratas). Política se mantiene en 1 (el revisor bajó la verificación de coalición a 1 porque la votación fue en contra de la medida); problema 3→2 (revisor, 4 de diciembre: la cobertura de esta semana no alcanzaba para 3). Después, la UDI sacó al diputado Naranjo de su bancada, el PDG se dividió y diputados oficialistas pidieron la salida del ministro.",
   "closing": "Acción fallida: la Cámara rechazó la acusación contra el ministro de Justicia por 75–69–9 el 30 de noviembre, con 77 votos necesarios (D491)",
   "reopen": "La salida de Rabat del gabinete, el avance en el Senado del proyecto que deroga las rebajas de condena o la acusación del PNL contra jueces (anunciada para mediados de diciembre)",
   "entrepreneurs": [
    "Fernando Rabat (ministro de Justicia)"
   ],
   "_h": {
    "name": "e7196e69",
    "short": "e9a62412",
    "statusLabel": "987b5d0d",
    "type": "d165eac8",
    "coupling": "8e63781c",
    "opened": "2f3e6216",
    "timing": "2414c1e2",
    "problem": "843a081b",
    "politics": "415924ae",
    "policy": "1caa06e6",
    "frames": "fefd00cc",
    "changed": "94108e58",
    "closing": "cde5e3ea",
    "reopen": "b67a6d74",
    "entrepreneurs": "3d225f12"
   }
  },
  "T05": {
   "name": "Pérdidas de los fondos de pensiones D y E",
   "short": "Pérdidas de fondos de pensiones",
   "statusLabel": "Cerrada (la atención se diluyó)",
   "type": "Ventana del problema",
   "coupling": "Consecuente",
   "opened": "Problema, W7",
   "timing": "Impredecible",
   "problem": "La superintendenta informó a la Comisión de Trabajo de la Cámara (26 de octubre) pérdidas por derivados de unos US$10.100 millones al 30 de septiembre, que bajaron a unos US$7.000 millones al 20 de octubre. Fondo E −7,56% y Fondo D −4,73% en lo que va del año. La atención se diluye tras el repunte de octubre.",
   "politics": "Se abrió un proceso sancionatorio contra 7 AFP (20 de octubre) y se realizó una sesión de comisión. No hay proyecto del Ejecutivo.",
   "policy": "Se mencionan compensaciones y límites de duración, pero ningún actor cumple la definición de emprendedor.",
   "frames": "Duración excesiva de la cartera (regulador) frente a falla sistémica de la capitalización individual. Sin convergencia.",
   "changed": "Problema 1→0 por la regla de arrastre. La glosa de auditoría de derivados de los fondos de pensiones está entre las que el Ejecutivo pidió al Tribunal Constitucional eliminar (codificada en T08).",
   "closing": "La atención se diluyó a medida que el Fondo E se recuperaba",
   "reopen": "Nuevas pérdidas, resultados de las sanciones o el avance del proyecto de compensación",
   "brokers": [
    "Joaquín Cortez (superintendente de Pensiones)"
   ],
   "_h": {
    "name": "902dda4e",
    "short": "400cf52b",
    "statusLabel": "89a418be",
    "type": "d165eac8",
    "coupling": "8e63781c",
    "opened": "2f3e6216",
    "timing": "40fd4e4f",
    "problem": "4cc8f36b",
    "politics": "2a4279f5",
    "policy": "0cb99a4b",
    "frames": "86968794",
    "changed": "e1e48660",
    "closing": "586398c6",
    "reopen": "d533000c",
    "brokers": "ba7766b8"
   }
  },
  "T06": {
   "name": "Recuperación del empleo",
   "short": "Recuperación del empleo",
   "statusLabel": "Ventana del problema (abierta)",
   "type": "Ventana del problema",
   "coupling": "Consecuente",
   "opened": "Problema, antes del período",
   "timing": "Paquete de unas diez medidas del Ministerio del Trabajo, a ingresar cerca del 21 de diciembre (“la próxima semana o la subsiguiente”, 6 de diciembre); desempleo INE septiembre–noviembre, cerca del 30 de diciembre (esperado; podría pasar a enero)",
   "problem": "Desempleo de 9,8% (julio–septiembre, INE), el más alto desde 2021; más de 1 millón de desocupados; mujeres 10,5%. Empleo manufacturero −8,1%. Cadem: 71% está preocupado por la inestabilidad laboral.",
   "politics": "Meta de 100 días al 11 de marzo; la Comisión de Trabajo del Senado aprobó 3–0 el proyecto de contrato por horas (2 de diciembre); Hacienda rechazó el IFE para desempleados de larga duración propuesto por el FA; Criteria: 68% duda de la promesa de los 100 días.",
   "policy": "No hay un proyecto específico de creación de empleo.",
   "frames": "Debilidad del mercado laboral. Con convergencia.",
   "changed": "La ventana sigue abierta con problema 3 y política 2. Rau dijo el 6 de diciembre que unas diez medidas de contratación y flexibilidad se ingresarían “la próxima semana” (Pauta) o dentro de dos semanas (CNN Chile) y mantuvo la meta de 6,5%; el ministro de Hacienda rechazó la propuesta de retiro de ahorros del PDG el 10 de diciembre. No hubo un indicador ni un hecho nuevo esta semana: el nivel del problema se apoya en la evidencia de W12 (INE 10,0%, la autoinmolación frente a La Moneda) y baja en W14 si no aparece uno nuevo.",
   "entrepreneurs": [
    "Tomás Rau (ministro del Trabajo)"
   ],
   "_h": {
    "name": "0b23f1aa",
    "short": "0b23f1aa",
    "statusLabel": "fb9e6bc3",
    "type": "d165eac8",
    "coupling": "8e63781c",
    "opened": "a05948b1",
    "timing": "73cd2136",
    "problem": "b1e0caea",
    "politics": "96da561f",
    "policy": "c587bd93",
    "frames": "3d86120e",
    "changed": "155b2b3d",
    "entrepreneurs": "d5041b77"
   }
  },
  "T07": {
   "name": "Sala Cuna Universal (Boletín 14.782-13)",
   "short": "Sala Cuna Universal",
   "statusLabel": "Cerrada (decisión tomada: ley de Sala Cuna despachada el 25 de noviembre)",
   "type": "Ventana política",
   "coupling": "Doctrinario (marco de empleo)",
   "opened": "Política, antes del período",
   "timing": "Tope al copago votado junto con el reajuste en la Comisión de Hacienda de la Cámara, 14 de diciembre (programado); aún no se registra la promulgación",
   "problem": "El ministro presenta el desempleo femenino sobre 10% y el umbral de 20 trabajadoras (art. 203) como una barrera para la contratación.",
   "politics": "Senado 27–13–1 (25 de noviembre), votaciones separadas 28–17, 29–13 y 24–14. Financiamiento: 0,30% compensado con 0,15% de las cuentas individuales de cesantía y 0,15% del fondo solidario. Se prometió un tope de 20% al copago antes de fin de año.",
   "policy": "Proyecto con un subsidio al copago (50% para el 40% más vulnerable y 30% para el tramo 41–60%; fuente regional).",
   "frames": "Empleo femenino frente a “negocio” (crítica de la oposición al copago).",
   "changed": "Política 3→2: el tope al copago (aporte público +20%) prometido con la ley se incluyó en el proyecto de reajuste del sector público (1 de diciembre). Problema se mantiene en 2 (arrastre).",
   "closing": "Decisión tomada: el Senado aprobó Sala Cuna Universal por 27–13–1 el 25 de noviembre y la envió a promulgación (D370, D371)",
   "reopen": "Retrasos en la promulgación o la implementación, o cambios al tope del copago en el proyecto de reajuste",
   "entrepreneurs": [
    "Tomás Rau (ministro del Trabajo)",
    "Fundación ChileMujeres"
   ],
   "_h": {
    "name": "9d1bf74d",
    "short": "5167f026",
    "statusLabel": "72f97a18",
    "type": "e42f2128",
    "coupling": "c7bb2321",
    "opened": "866b2fef",
    "timing": "b7192ef5",
    "problem": "f822677e",
    "politics": "b76f5f36",
    "policy": "7c2e05db",
    "frames": "0b41244a",
    "changed": "12875d65",
    "closing": "c61a2ab6",
    "reopen": "b55199e5",
    "entrepreneurs": "1459d4d7"
   }
  },
  "T08": {
   "name": "Presupuesto 2027 y consolidación fiscal",
   "short": "Presupuesto 2027 y trayectoria fiscal",
   "statusLabel": "Cerrada (decisión tomada: Presupuesto 2027 despachado el 25 de noviembre)",
   "type": "Ventana política",
   "coupling": "Doctrinario",
   "opened": "Política, W4",
   "timing": "Fallo del Tribunal Constitucional sobre los tres requerimientos del Presupuesto (audiencias el 9 y 10 de diciembre; sin fecha de fallo); Ley de Presupuestos 2027 vigente desde el 1 de enero de 2027 (programado)",
   "problem": "El Senado rechazó la partida de Agricultura en dos empates 14–14 (20 de noviembre); la Cámara rechazó cuatro ministerios (Culturas, Agricultura, Mujer, Interior) y otras partidas en tercer trámite (23 de noviembre).",
   "politics": "La comisión mixta restituyó todas las partidas (24 de noviembre; Indap +CLP 10.000 millones, Sence CLP 131.000 millones, sitios de memoria CLP 1.879 millones). Cámara 113–9–9 y Senado 44–4 el 25 de noviembre. Autorización de endeudamiento de hasta US$25.000 millones. La oposición se dividió frente al acuerdo.",
   "policy": "Trayectoria de austeridad del gobierno (balance estructural de −1,8% del PIB); indicaciones de restitución; el CFA llama a un acuerdo de sostenibilidad fiscal.",
   "frames": "Responsabilidad fiscal frente a protección del gasto social. Sin convergencia.",
   "changed": "El tema sigue cerrado (decisión tomada el 25 de noviembre). Política fijada en 1 tras la revisión (13 de diciembre): el revisor rechazó contar en este tema la revisión del Tribunal Constitucional de tres requerimientos del Presupuesto (glosa de fondos espejo regionales, asignación del INDH, unas 20 glosas), porque se refieren a materias distintas que podrían ser temas propios; no se encontró el resultado.",
   "closing": "Decisión tomada: el Congreso despachó el Presupuesto 2027 el 25 de noviembre (Cámara 113–9–9, Senado 44–4; D350)",
   "reopen": "El fallo del Tribunal Constitucional sobre las 25 glosas o un recorte del gasto a mitad de año",
   "entrepreneurs": [
    "Jorge Quiroz (ministro de Hacienda)"
   ],
   "_h": {
    "name": "2c442ed6",
    "short": "ddaeaab6",
    "statusLabel": "12a2598a",
    "type": "e42f2128",
    "coupling": "4ada5ccd",
    "opened": "6a020951",
    "timing": "a95aeda4",
    "problem": "3ae410c6",
    "politics": "592f752c",
    "policy": "50809ea0",
    "frames": "5223cf46",
    "changed": "e149fda3",
    "closing": "66c91458",
    "reopen": "b08cb002",
    "entrepreneurs": "3e1c0439"
   }
  },
  "T09": {
   "name": "Presupuesto de Salud: Ricarte Soto, inmunización, atención primaria",
   "short": "Recortes al presupuesto de Salud",
   "statusLabel": "Cerrada (decisión tomada en ambas cámaras)",
   "type": "Ventana política",
   "coupling": "Doctrinario, con contramovilización en el problema",
   "opened": "Política, W4",
   "timing": "Ley de Presupuestos 2027 vigente desde el 1 de enero de 2027 (programado)",
   "problem": "El senador Juan Luis Castro y los gremios de la salud se oponen al recorte de $28.000 millones a la Ricarte Soto y a los recortes en vacunas, atención primaria, salud mental, salud dental y cuidados paliativos.",
   "politics": "Una indicación del Ejecutivo suplementó la Ricarte Soto. Salud se aprobó 13–11 en la comisión mixta; el programa de atención primaria fue rechazado.",
   "policy": "Restituir la Ricarte Soto (en parte hecho); aumentar el per cápita de atención primaria sin fusionar programas; proteger la inmunización y la salud mental.",
   "frames": "Eficiencia frente a protección de la cobertura garantizada. Sin convergencia.",
   "changed": "Problema 1→0 por la regla de arrastre; política se mantiene en 2 (arrastre).",
   "closing": "Decisión tomada: ambas cámaras aprobaron la partida de Salud con la Ricarte Soto restituida (Senado 38–1, 18 de noviembre)",
   "reopen": "Un recorte en la comisión mixta o en la implementación",
   "brokers": [
    "Sen. Juan Luis Castro",
    "Gremios de la salud"
   ],
   "_h": {
    "name": "656c3897",
    "short": "8b5e8b79",
    "statusLabel": "b7b5f2bc",
    "type": "e42f2128",
    "coupling": "c075cfdd",
    "opened": "6a020951",
    "timing": "227783bc",
    "problem": "edaff6aa",
    "politics": "759d6366",
    "policy": "c15c2f8c",
    "frames": "f5e2aaba",
    "changed": "da20bd38",
    "closing": "5b52b223",
    "reopen": "e3f504b8",
    "brokers": "1e57d2c7"
   }
  },
  "T10": {
   "name": "Listas de espera quirúrgicas",
   "short": "Listas de espera quirúrgicas",
   "statusLabel": "Sin ventana",
   "timing": "Impredecible",
   "problem": "Registro de base (Minsal, primer trimestre de 2026): 458.109 cirugías pendientes para 398.496 personas, aunque la espera mediana bajó 40 días. Sin datos nuevos en el período.",
   "politics": "No se encontró una acción nueva del gobierno en el período.",
   "policy": "No se encontró un emprendedor en el período.",
   "changed": "Se aplicó la regla de arrastre: sin ítems en la corriente por tres semanas o más, el nivel baja un escalón (ver las señales).",
   "_h": {
    "name": "75dc9df9",
    "short": "75dc9df9",
    "statusLabel": "35005952",
    "timing": "40fd4e4f",
    "problem": "929f2a4b",
    "politics": "9dbde68c",
    "policy": "67082c86",
    "changed": "14be1a98"
   }
  },
  "T11": {
   "name": "Salud mental en la atención primaria",
   "short": "Salud mental (atención primaria)",
   "statusLabel": "En observación: solo política",
   "timing": "Ley de Presupuestos 2027 vigente desde el 1 de enero de 2027 (programado)",
   "problem": "Planteado solo dentro del debate del presupuesto de Salud.",
   "politics": "Partida presupuestaria en discusión.",
   "policy": "Ideas mencionadas, sin emprendedor.",
   "changed": "Política 1→0 por la regla de arrastre.",
   "_h": {
    "name": "ab6f6c50",
    "short": "c68a5e00",
    "statusLabel": "8b8da75d",
    "timing": "227783bc",
    "problem": "5ddd5911",
    "politics": "2f95de1a",
    "policy": "998d912c",
    "changed": "b3a56951"
   }
  },
  "T12": {
   "name": "Impuesto específico a los vapeadores",
   "short": "Impuesto a los vapeadores",
   "statusLabel": "Sin ventana (proyecto no ingresado)",
   "opened": "Primero las políticas (junio)",
   "timing": "Impredecible (sin proyecto)",
   "problem": "Sin señal del problema en Chile en el período. (Se excluyeron noticias sobre el impuesto a los vapeadores en Colombia.)",
   "politics": "La condición previa de Hacienda, la ley de Reconstrucción, se cumplió con la Ley 21.850 el 17 de octubre, pero no se encontró un proyecto.",
   "policy": "El 16 de junio Hacienda, junto con Salud, dijo que prepara un impuesto específico con tasas algo inferiores a las de los cigarrillos; hoy los vapeadores pagan solo el 19% de IVA. Especialistas de la U. de Chile lo respaldan.",
   "frames": "Salud de los jóvenes frente a recaudación.",
   "changed": "Se aplicó la regla de arrastre: sin ítems en la corriente por tres semanas o más, el nivel baja un escalón (ver las señales).",
   "entrepreneurs": [
    "Jorge Quiroz (ministro de Hacienda)",
    "Especialistas de la U. de Chile"
   ],
   "_h": {
    "name": "c82e470b",
    "short": "855f0601",
    "statusLabel": "796e53d3",
    "opened": "6a2c53a8",
    "timing": "ba978780",
    "problem": "a22ff56a",
    "politics": "d1d75bd3",
    "policy": "85770229",
    "frames": "888c86b9",
    "changed": "14be1a98",
    "entrepreneurs": "58b9daf9"
   }
  },
  "T13": {
   "name": "Contrabando de tabaco y Aduanas",
   "short": "Contrabando de tabaco",
   "statusLabel": "Cerrada (Ley 21.850, 17 de octubre)",
   "type": "Ventana política",
   "coupling": "Doctrinario",
   "opened": "Antecedente",
   "timing": "No se conoce un hito con fecha",
   "problem": "El gobierno estima en unos US$505 millones la recaudación perdida por contrabando.",
   "politics": "Ley 21.850 publicada el 17 de octubre; está pendiente un recorte de 15,1% al presupuesto de Aduanas.",
   "policy": "Artículo 10 del proyecto de Reconstrucción: penas más duras, querellas obligatorias de Aduanas, incautación de vehículos (si se mantuvo en la ley final: por verificar). Un proyecto del senador Miguel Becker propone hasta 20 años (estado no verificado).",
   "frames": "Financiamiento del crimen organizado frente a recaudación.",
   "changed": "Política 1→0 por la regla de arrastre.",
   "closing": "Decisión tomada",
   "reopen": "Recorte al presupuesto de Aduanas",
   "_h": {
    "name": "5e0f742b",
    "short": "ce1b00fe",
    "statusLabel": "a9bc742a",
    "type": "e42f2128",
    "coupling": "4ada5ccd",
    "opened": "bafc0abd",
    "timing": "f49076a5",
    "problem": "468253b5",
    "politics": "4a398315",
    "policy": "6a4ede21",
    "frames": "f9b3606f",
    "changed": "b3a56951",
    "closing": "eb79de8c",
    "reopen": "3ae0b498"
   }
  },
  "T14": {
   "name": "Presupuesto de Educación (SLEP, Yo Elijo Mi PC, Junji/Junaeb)",
   "short": "Presupuesto de Educación",
   "statusLabel": "Cerrada (decisión tomada: partida de Educación en el Presupuesto 2027)",
   "type": "Ventana política",
   "coupling": "Doctrinario",
   "opened": "Política, W4",
   "timing": "Salud, Obras Públicas, Vivienda y los gobiernos regionales presentan planes de infraestructura en diciembre según el protocolo presupuestario (sin fecha)",
   "problem": "Retroalimentación de programas sobre los recortes de horas docentes en los SLEP y el fin de Yo Elijo Mi PC. Ximena Rubilar pidió explicaciones al Presidente.",
   "politics": "Senado: +CLP 47.927 millones para Educación (25–2); la Cámara mantuvo Yo Elijo Mi PC; la comisión mixta, hasta 40.000 horas para los SLEP. El TC rechazó el requerimiento de la oposición contra el proyecto que posterga los SLEP.",
   "policy": "Restituir Yo Elijo Mi PC, los liceos bicentenario, la evaluación de aprendizajes y la dotación de los SLEP. El conjunto de emprendedores es reducido.",
   "frames": "Eficiencia frente a continuidad de los programas.",
   "changed": "Se mantiene en 1/2 (arrastre, como lo fijó el revisor en W11). Provoste describió el protocolo de Educación en Mesa Central (29 de noviembre).",
   "closing": "Decisión tomada: la partida de Educación se aprobó dentro del Presupuesto 2027 el 25 de noviembre, con Yo Elijo Mi PC restituido y hasta 40.000 horas para los SLEP (D358, D360, D350)",
   "reopen": "Recortes de dotación en los SLEP al inicio del año escolar, un nuevo paro docente o la ley de postergación de los SLEP",
   "entrepreneurs": [
    "Parlamentarios de oposición de la comisión mixta"
   ],
   "_h": {
    "name": "930b547d",
    "short": "1205bc22",
    "statusLabel": "5f3908b2",
    "type": "e42f2128",
    "coupling": "4ada5ccd",
    "opened": "6a020951",
    "timing": "c24cbf5b",
    "problem": "d0bbcd0d",
    "politics": "53b48142",
    "policy": "07d1d6ae",
    "frames": "b3e46aab",
    "changed": "777b8f50",
    "closing": "eec044a7",
    "reopen": "0fbd1992",
    "entrepreneurs": "708452ba"
   }
  },
  "T15": {
   "name": "Deuda estudiantil CAE/FES",
   "short": "Deuda estudiantil CAE/FES",
   "statusLabel": "Sin ventana",
   "opened": "Primero las políticas (2025)",
   "timing": "Impredecible",
   "problem": "Sin una señal nueva del problema en el período.",
   "politics": "El proyecto del gobierno anterior está en el Senado desde agosto de 2025 y se estancó en enero de 2026. El presidente de la Comisión de Educación del Senado, Gustavo Sanhueza (UDI), ha planteado dudas. Sin urgencia en el período.",
   "policy": "Proyecto en el Congreso.",
   "changed": "Se aplicó la regla de arrastre: sin ítems en la corriente por tres semanas o más, el nivel baja un escalón (ver las señales).",
   "_h": {
    "name": "78761d97",
    "short": "78761d97",
    "statusLabel": "35005952",
    "opened": "9bb46221",
    "timing": "40fd4e4f",
    "problem": "b20fa622",
    "politics": "2cb82972",
    "policy": "92d22ec3",
    "changed": "14be1a98"
   }
  },
  "T16": {
   "name": "Peajes y tarifas eléctricas",
   "short": "Peajes y electricidad",
   "statusLabel": "En observación: solo política",
   "opened": "Política, W6",
   "timing": "No se conoce un hito con fecha (la sexta convocatoria del subsidio eléctrico se abrió el 7 de diciembre; resultados sin fecha)",
   "problem": "Preocupación por el costo de la vida; sin un indicador nuevo específico.",
   "politics": "Anuncio en W6: rebaja de 10–25% en los peajes de Autopista Central desde enero de 2027 a cambio de extender la concesión 20 meses; precios de la electricidad más bajos en 2027. Criteria: 44% se opone al mecanismo de la concesión frente a 41% a favor.",
   "policy": "Adoptado por el gobierno.",
   "frames": "Alivio para los hogares frente a regalo a las concesionarias.",
   "changed": "Problema 1→0 por la regla de arrastre (último ítem del problema en W10); política se mantiene en 1.",
   "closing": "Decisión tomada",
   "reopen": "Que los peajes se vuelvan una condición para poner fin al paro de camioneros",
   "_h": {
    "name": "c5d6058e",
    "short": "6e3f95e2",
    "statusLabel": "8b8da75d",
    "opened": "6802062b",
    "timing": "072001b3",
    "problem": "20c1f1fd",
    "politics": "5f370178",
    "policy": "c2fa7662",
    "frames": "769c9e31",
    "changed": "a99d4eee",
    "closing": "eb79de8c",
    "reopen": "45c506d7"
   }
  },
  "T17": {
   "name": "Financiamiento regional y Ley Cholito",
   "short": "Financiamiento regional",
   "statusLabel": "Cerrada (acuerdo del 4 de noviembre; no se señaló ventana)",
   "opened": "Política, W4",
   "timing": "No se conoce un hito con fecha",
   "problem": "La partida de la Ley Cholito (tenencia responsable de mascotas) se recortó 86% (de $3.634 millones a $514 millones).",
   "politics": "El ministro de Hacienda celebró un acuerdo con los gobernadores regionales el 4 de noviembre.",
   "policy": "Acuerdo alcanzado.",
   "changed": "Política se mantiene en 2 (arrastre). El gobernador de Santiago dijo que el ministro de Vivienda no se ha reunido con él en ocho meses (4 de diciembre).",
   "closing": "Decisión tomada (pendiente en Sala)",
   "reopen": "Un revés en la Sala",
   "entrepreneurs": [
    "Gobernadores regionales"
   ],
   "_h": {
    "name": "9ce57e7c",
    "short": "f70ee4a1",
    "statusLabel": "11576019",
    "opened": "6a020951",
    "timing": "f49076a5",
    "problem": "c96cdd99",
    "politics": "9549d7f8",
    "policy": "6efa23f5",
    "changed": "bdfd3d29",
    "closing": "1187c814",
    "reopen": "fde8df99",
    "entrepreneurs": "73758a4b"
   }
  },
  "T18": {
   "name": "Gestión de la emergencia por temporales",
   "short": "Respuesta a los temporales",
   "statusLabel": "Sin ventana",
   "timing": "Alerta preventiva en Atacama y Coquimbo hasta el 31 de enero de 2027; temporada de incendios desde diciembre",
   "problem": "Criteria (25 de octubre): el gobierno fue la institución peor evaluada por su respuesta a los temporales.",
   "politics": "Sin un paso formal.",
   "policy": "Sin ideas en circulación.",
   "changed": "Problema se mantiene en 2 (arrastre). Descargas ácidas de Los Bronces mantuvieron detenidas seis de las ocho plantas de Aguas Andinas durante una semana; alertas por calor y tormentas el 3 y 4 de diciembre.",
   "_h": {
    "name": "02336a3a",
    "short": "4f3dfcd5",
    "statusLabel": "35005952",
    "timing": "d8258e9b",
    "problem": "3854ea86",
    "politics": "16c6e0e9",
    "policy": "0d59f5c3",
    "changed": "4f2c4823"
   }
  },
  "T19": {
   "name": "“Coalición de las Américas”",
   "short": "Coalición de las Américas",
   "statusLabel": "Sin ventana",
   "timing": "Impredecible",
   "problem": "Sin señal del problema.",
   "politics": "Solo una declaración presidencial.",
   "policy": "Idea mencionada.",
   "changed": "Política 1→2: la OEA aprobó la iniciativa de Chile sobre el TIAR por 14–2–1 el 20 de noviembre; los cancilleres deben reunirse dentro de 75 días.",
   "_h": {
    "name": "1bb051c6",
    "short": "029675ac",
    "statusLabel": "35005952",
    "timing": "40fd4e4f",
    "problem": "17315d2b",
    "politics": "2b4ab8f6",
    "policy": "b529ae8d",
    "changed": "ea3d8f2e"
   }
  },
  "T20": {
   "name": "Focalización de los beneficios sociales",
   "short": "Focalización de beneficios sociales",
   "statusLabel": "No se encontró señal",
   "problem": "No se encontró señal en esta ejecución (no se verificó que no exista).",
   "_h": {
    "name": "cfb6b5f0",
    "short": "c7cb7a63",
    "statusLabel": "2dcba1fe",
    "problem": "88824c73"
   }
  },
  "T21": {
   "name": "Precio de los combustibles",
   "short": "Precio de los combustibles",
   "statusLabel": "Cerrada (decisión tomada: Ley 21.857)",
   "type": "Ventana del problema",
   "coupling": "Consecuente",
   "opened": "Problema, W9",
   "timing": "Informe semanal de precios de ENAP cada miércoles (el próximo el 16 de diciembre, esperado); el tope al precio de los combustibles de la Ley 21.857 vence el 7 de abril de 2027",
   "problem": "Un paro nacional de camioneros (9–12 de noviembre), al que se sumaron buses interurbanos y No+TAG, bloqueó carreteras por el precio del diésel tras seis alzas consecutivas. Al 15 de noviembre, 97% había oído del paro y cerca de 80% lo apoyaba (Cadem, Criteria); 86% lo consideraba justificado.",
   "politics": "La Ley 21.857 (publicada el 17 de noviembre) fija la bencina en su precio del 5 de noviembre y el diésel en ese precio menos $100 hasta el 7 de abril de 2027, amplía la devolución del impuesto al diésel para camioneros (90/65/50% según tamaño) y duplica al 70% la devolución de peajes para buses. Aprobada por 125–3 y 33 votos a favor; costo de CLP 820.587 millones (Dipres). Quiroz prometió mesas de trabajo para pescadores y zonas extremas.",
   "policy": "Proyecto del Ejecutivo para modificar el Mepco; Hacienda evalúa ahorros fiscales para moderar las alzas. Los bonos para taxistas, transporte escolar y pescadores artesanales se extendieron en septiembre.",
   "frames": "“Urgencia social” (Presidente) frente a “el combustible sigue siendo barato para la región” (ministro Mas).",
   "changed": "Política 2→1 por la regla de arrastre (último ítem político en W10). Problema se mantiene en 1: la CCS estima US$2.170 millones de gasto adicional en combustibles desde el alza de precios de marzo (solo titular).",
   "closing": "Decisión tomada: la Ley 21.857 se aprobó el 16 de noviembre y se publicó el 17 de noviembre; los precios bajaron el 19 de noviembre",
   "reopen": "Que los precios vuelvan a subir antes de que el tope venza el 7 de abril de 2027, o un nuevo paro",
   "entrepreneurs": [
    "Presidente José Antonio Kast",
    "Jorge Quiroz (ministro de Hacienda)"
   ],
   "precedents": {
    "2026-11-14|Unholster, DataDriven newsletter": {
     "text": "32 paros de camioneros en 36 años, más los paros anunciados. En 24 de los 29 con fecha conocida, el precio del diésel venía subiendo.",
     "_h": {
      "text": "b6961d4e"
     }
    },
    "2020-08-27|El Desconcierto": {
     "text": "2008: un paro por el impuesto al diésel terminó con el gobierno comprometiéndose a devolver el 80% del impuesto específico ese año y el 100% desde 2009.",
     "_h": {
      "text": "6a63a88d"
     }
    },
    "2022-11-29|CNN Chile": {
     "text": "2022: un paro de una semana terminó con un acuerdo sobre la estabilización del precio de los combustibles, las tarifas de transporte y la seguridad.",
     "_h": {
      "text": "64a047d6"
     }
    }
   },
   "_h": {
    "name": "a381e5b9",
    "short": "a381e5b9",
    "statusLabel": "34c286e2",
    "type": "d165eac8",
    "coupling": "8e63781c",
    "opened": "393e71d4",
    "timing": "a20a1bf8",
    "problem": "08e35409",
    "politics": "88a66812",
    "policy": "fa438b49",
    "frames": "55a86f61",
    "changed": "6a78c4ed",
    "closing": "f94d711b",
    "reopen": "e7540db3",
    "entrepreneurs": "78ed0804"
   }
  },
  "T22": {
   "name": "Desaceleración económica y recesión técnica",
   "short": "Crecimiento y recesión",
   "statusLabel": "En observación: solo problema",
   "timing": "Reunión de política monetaria del Banco Central el martes 15 de diciembre e IPoM el miércoles 16 de diciembre (programado); Imacec de noviembre cerca del 4 de enero de 2027 e IPC de diciembre cerca del 8 de enero de 2027 (esperado)",
   "problem": "PIB del tercer trimestre −1,1% anual y −1,8% trimestral (Banco Central, 18 de noviembre); minería −14,7%, inversión −6,7%, consumo de los hogares +0,7%. Enero–septiembre −0,5%; los economistas esperan un 2026 negativo. El segundo trimestre se corrigió a 0,0%, por lo que no hay dos caídas consecutivas.",
   "politics": "Sin plan ni proyecto de crecimiento. El ministro de Economía prometió “redoblar esfuerzos” en los proyectos de inversión; el PPD anunció una interpelación a Quiroz. 60% espera que la economía empeore (Criteria, 15 de noviembre).",
   "changed": "El revisor fijó el problema en 2, desde 3 (13 de diciembre): el IPC de noviembre, 4,8% en doce meses (7 de diciembre), sobre lo esperado, se suma al Imacec de octubre (−1,7%) y a un desempleo de 10%; economistas de cuatro instituciones hablan de estanflación o casi estanflación y se inclinan por una mantención de la tasa (Apablaza no descarta un alza de 25 puntos). Política se mantiene en 1: la nota de 3,0 al año en Cadem y las críticas de la CPC y Clapes, sin medidas de crecimiento.",
   "_h": {
    "name": "4ad368ec",
    "short": "da640d17",
    "statusLabel": "4621322d",
    "timing": "0fc352de",
    "problem": "9b81b6b2",
    "politics": "037fc2cf",
    "changed": "9a12e1d5"
   }
  },
  "T23": {
   "name": "Protección de la infancia: listas de espera y financiamiento de Mejor Niñez",
   "short": "Protección de la infancia",
   "statusLabel": "Sin ventana",
   "problem": "Informe anual de la Defensoría de la Niñez: más de 41.000 niños y niñas esperan cupos de protección, y recortes en 102 de 197 ítems presupuestarios (CIPER, 12 de noviembre).",
   "politics": "No se encontró respuesta del gobierno (nivel 0).",
   "changed": "Problema 1→0 por la regla de arrastre.",
   "_h": {
    "name": "a3015f06",
    "short": "ad2a1ad8",
    "statusLabel": "35005952",
    "problem": "d082f934",
    "politics": "70b47fa1",
    "changed": "da3baa27"
   }
  },
  "T24": {
   "name": "Ministerio de Ciencia: crisis interna y presupuesto de ciencia",
   "short": "Ministerio de Ciencia",
   "statusLabel": "En observación: solo política",
   "timing": "Respuesta de la Contraloría sobre el memorándum con OpenAI (sin fecha)",
   "problem": "La partida de Ciencia del Presupuesto 2027 fue rechazada en la comisión mixta; el Consejo de Rectores (CRUCh) calcula para 2027 un recorte real de 10% respecto de 2026, lo que pone en riesgo Fondequip, Fondef, FIU, InES y las becas de posgrado (El Mercurio, 2 de noviembre). La Academia de Ciencias advierte que recuperar las capacidades perdidas podría tomar décadas. La cobertura de esta semana trata del conflicto interno, no de los recortes.",
   "politics": "El conflicto entre la ministra Lincolao y el subsecretario Rossi terminó con la renuncia de Rossi (19 de noviembre), después de que el ministro del Interior, Alvarado, respaldara a la ministra; Kast lo calificó como una disputa menor. Hacienda rechazó el incentivo tributario a la IA propuesto por la ministra. El memorándum con OpenAI (16 de noviembre) fue llevado a la Contraloría.",
   "frames": "Mala gestión y un equipo dividido (gobierno y prensa) frente a un recorte presupuestario que daña a la ciencia (comunidad científica, CRUCh). Sin convergencia.",
   "changed": "Política se mantiene en 2 (arrastre). The Clinic informa sobre el giro “ciudadano” de la ministra (solo titular); el plazo de la Contraloría sobre el memorándum con OpenAI (cerca del 4 de diciembre) pasó sin que se conozca un pronunciamiento.",
   "_h": {
    "name": "499fef07",
    "short": "cbd6ffea",
    "statusLabel": "8b8da75d",
    "timing": "63d924e2",
    "problem": "6845ab27",
    "politics": "1c8c8285",
    "frames": "573d598b",
    "changed": "76ac69ca"
   }
  },
  "T25": {
   "name": "Financiamiento público de la atención de afirmación de género para menores de edad",
   "short": "Atención de género para menores",
   "statusLabel": "En observación: solo política",
   "timing": "Plazo de Kaiser al 31 de diciembre para la decisión del ministro de Salud (declarado)",
   "problem": "No se encontró evidencia en la corriente del problema: el tema entró por una indicación presupuestaria, no por un hecho, un indicador o un informe.",
   "politics": "La indicación presupuestaria del gobierno (ingresada el 14 de noviembre) para prohibir el financiamiento público de hormonas cruzadas y de algunas cirugías en menores de 18 años cayó en dos empates 21–21 en el Senado (18 de noviembre). Diputados libertarios amenazaron con una acusación contra el ministro de Salud, Chomalí; los republicanos sumaron presión.",
   "frames": "Protección de los menores de edad (gobierno, republicanos, libertarios) frente a continuidad de la atención y derechos (oposición). Sin convergencia.",
   "changed": "Política se mantiene en 2: Kaiser (PNL) reiteró, tras reunirse con Kast el 7 de diciembre, que el ministro de Salud debe decidir sobre el programa antes del 31 de diciembre.",
   "entrepreneurs": [
    "Diputados del Partido Nacional Libertario"
   ],
   "_h": {
    "name": "3fde44c3",
    "short": "ea21fe18",
    "statusLabel": "8b8da75d",
    "timing": "3a1a9baf",
    "problem": "b8cd5fff",
    "politics": "162bd0d9",
    "frames": "1e17a482",
    "changed": "a41cd339",
    "entrepreneurs": "440b23d1"
   }
  },
  "T26": {
   "name": "Reforma de las licencias médicas",
   "short": "Licencias médicas",
   "statusLabel": "En observación: solo problema",
   "timing": "Sin votación programada",
   "problem": "Un estudio de la CNEP concluye que los trabajadores públicos toman el doble de licencias que los del sector privado y que dos días sin pago reducirían las licencias cortas en 52% (DF, 26 de noviembre); el gasto de las isapres en subsidios por licencias bajó 22% en el primer semestre de 2026 (El Dínamo).",
   "politics": "El proyecto (dos días sin pago para todas las licencias, fin de la excepción del sector público) enfrenta la presión de los gremios del sector público y de la salud; el editorial de La Tercera (20 de noviembre) pide mantener su núcleo. No se encontró un paso del gobierno esta semana.",
   "frames": "Abuso y costo fiscal (prensa económica, CNEP) frente a salud y derechos de los trabajadores (gremios). Sin convergencia.",
   "changed": "Problema se mantiene en 2 y política en 1 (arrastre; sin ítems esta semana).",
   "entrepreneurs": [
    "CNEP",
    "Equipo editorial de La Tercera"
   ],
   "_h": {
    "name": "31c5da0d",
    "short": "8d329bdb",
    "statusLabel": "4621322d",
    "timing": "d5213dc5",
    "problem": "8da988e4",
    "politics": "62fbef67",
    "frames": "f043e7e2",
    "changed": "0e215980",
    "entrepreneurs": "b74ca400"
   }
  },
  "T27": {
   "name": "Reajuste del sector público y no renovaciones de contrata",
   "short": "Reajuste del sector público",
   "statusLabel": "En observación: solo política (proyecto de reajuste con discusión inmediata)",
   "timing": "La Comisión de Hacienda de la Cámara vota las disposiciones pendientes el lunes 14 de diciembre desde las 08:30 y luego sesiona la Sala a las 17:00 (programado); despacho en el Senado en diciembre para que el bono se pague este mes (esperado)",
   "problem": "La ANEF contabiliza 1.550 despidos verificados de funcionarios a contrata en más de 40 servicios al 4 de diciembre (Educación 249, Trabajo 225); el Ministerio de Educación desvinculó a 145.",
   "politics": "Acuerdo firmado por la Mesa del Sector Público, encabezada por la CUT; la ANEF hace campaña contra los despidos de contrata; la comisión lo aprobó en general por unanimidad.",
   "frames": "Contención fiscal y un reajuste acordado (gobierno, Mesa del Sector Público) frente a despidos arbitrarios (ANEF, PC, FA). Sin convergencia sobre los despidos.",
   "changed": "Política se mantiene en 3 y problema en 1. El IPC de noviembre, de 4,8%, supera el umbral de 4,6% de la cláusula, por lo que el exceso (unos 0,2 puntos) se suma al tramo de septiembre de 2027; la ANEF contabiliza más de 2.000 no renovaciones de contrata (9 de diciembre), frente a 1.550 el 4 de diciembre.",
   "entrepreneurs": [
    "Ministro de Hacienda, Jorge Quiroz",
    "Ministro del Trabajo, Tomás Rau",
    "ANEF",
    "CUT / Mesa del Sector Público"
   ],
   "_h": {
    "name": "557de4b5",
    "short": "92cc834b",
    "statusLabel": "bdcc04c6",
    "timing": "4e27a425",
    "problem": "8dbf04f1",
    "politics": "21aecedd",
    "frames": "a6b0f230",
    "changed": "5f72548a",
    "entrepreneurs": "2157c553"
   }
  },
  "T28": {
   "name": "Cárceles y Gendarmería: control de la corrupción y ley orgánica de Gendarmería",
   "short": "Cárceles y Gendarmería",
   "statusLabel": "En observación: corriente del problema (Operación Alcatraz); ley orgánica anunciada",
   "timing": "Ley orgánica de Gendarmería a ingresar “en las próximas semanas” (sin fecha); traspaso al Ministerio de Seguridad de la Ley 21.810 en curso; no se conoce un paso con fecha",
   "problem": "Operación Alcatraz (3 de diciembre): 50 detenidos, 33 de ellos funcionarios de Gendarmería, una red en Colina 2 que habría movido más de $3.900 millones desde 2023; denuncias de torturas; redes anteriores (Apocalipsis, diciembre de 2025); 106 funcionarios desvinculados en 2025 y 42 en 2026.",
   "politics": "Arrau anunció un aumento de 20% del presupuesto de Gendarmería y una ley orgánica constitucional (unos 30 cuerpos legales) “en las próximas semanas”; Gajardo afirma que el traspaso a Seguridad es lento y que el proyecto de Reinserción no se ha ingresado.",
   "frames": "Sacar a los funcionarios corruptos (gobierno) frente a una reforma institucional lenta y un traspaso inconcluso (exministro cercano a la oposición).",
   "changed": "Propuesto en W13 según la decisión del 10 de diciembre: cárceles y Gendarmería se separan de T01 (el revisor señaló el 4 de diciembre que la Operación Alcatraz corresponde a una corriente aparte). Problema 2, política 1.",
   "entrepreneurs": [
    "Ministro de Seguridad, Martín Arrau",
    "Director de Gendarmería, Rubén Pérez",
    "Exministro de Justicia Jaime Gajardo (crítico)"
   ],
   "_h": {
    "name": "e8109ccb",
    "short": "778fdae7",
    "statusLabel": "cc73ff59",
    "timing": "8ffb143b",
    "problem": "cf5b8c41",
    "politics": "fe2863af",
    "frames": "93863cbc",
    "changed": "4cb16623",
    "entrepreneurs": "2c380bb9"
   }
  },
  "T29": {
   "name": "Uso de la fuerza policial y protección legal de las policías (RUF, legítima defensa privilegiada, protección policial)",
   "short": "Uso de la fuerza y protección policial",
   "statusLabel": "En observación: política (proyectos con urgencia que no avanzan)",
   "timing": "Sesiones de la Comisión de Constitución del Senado la semana del 14 de diciembre (tres por semana según su presidente; tabla no publicada); meta del Presidente para la agenda de seguridad al 25 de diciembre (declarada)",
   "problem": "Arrastre desde W12: un carabinero asesinado en un control en Lampa (1 de diciembre). El encuadre de las Reglas para el Uso de la Fuerza no apareció en ninguna fuente de W13 (el revisor señaló el 4 de diciembre que no era un tema relevante).",
   "politics": "Proyectos con discusión inmediata desde el 2 de diciembre: legítima defensa privilegiada para policías y militares fuera de servicio (17 semanas en el Senado según Arrau) y penas más altas por agresiones a policías; la comisión no los ha movido.",
   "frames": "Proteger a las policías y ampliar la legítima defensa (gobierno, RN) frente a preocupaciones por los derechos y la propia agenda de la comisión (Mirosevic, PC).",
   "changed": "Propuesto en W13 según la decisión del 10 de diciembre: los proyectos con urgencia centrados en las policías y las RUF se separan de T01. Problema 1 (arrastre), política 2.",
   "entrepreneurs": [
    "Presidente José Antonio Kast",
    "Ministro de Seguridad, Martín Arrau",
    "Sen. Andrés Longton (RN)",
    "Sen. Vlado Mirosevic (presidente de la comisión)"
   ],
   "_h": {
    "name": "90ba849f",
    "short": "37b91d9e",
    "statusLabel": "5e8c62b0",
    "timing": "0bbbe367",
    "problem": "87060ffe",
    "politics": "8395b0dc",
    "frames": "fc592ed9",
    "changed": "50d94c78",
    "entrepreneurs": "f26e37f6"
   }
  },
  "T30": {
   "name": "Delitos contra el orden público: Antibarricadas 2.0 y Antiencapuchados",
   "short": "Delitos contra el orden público",
   "statusLabel": "En observación: política (proyectos con urgencia que no avanzan)",
   "timing": "Sesiones de la Comisión de Constitución del Senado la semana del 14 de diciembre (tabla no publicada); meta del Presidente para la agenda de seguridad al 25 de diciembre (declarada)",
   "problem": "Sin evidencia en la corriente del problema esta semana.",
   "politics": "Antiencapuchados (sanciona ocultar la identidad en eventos masivos; 23 semanas en espera según Arrau) y Antibarricadas 2.0 (obstrucción del transporte) tienen discusión inmediata desde el 2 de diciembre; la comisión no los ha movido.",
   "frames": "Orden público y costo de las interrupciones (gobierno) frente a la versión del presidente de la comisión, según la cual esta sesiona tres veces por semana y ha despachado cuatro proyectos.",
   "changed": "Propuesto en W13 según la decisión del 10 de diciembre: los proyectos de orden público con urgencia se separan de T01. Problema 0, política 2.",
   "entrepreneurs": [
    "Presidente José Antonio Kast",
    "Ministro de Seguridad, Martín Arrau",
    "Sen. Vlado Mirosevic (presidente de la comisión)"
   ],
   "_h": {
    "name": "7b996fa9",
    "short": "7dc8264c",
    "statusLabel": "5e8c62b0",
    "timing": "d6c32749",
    "problem": "2b9f5bb9",
    "politics": "7c562ce9",
    "frames": "3268da69",
    "changed": "89b656c2",
    "entrepreneurs": "1f7c96ba"
   }
  }
 },
 "report": {
  "week": "W13",
  "weekStart": "2026-12-06",
  "intro": "El INE situó el IPC de noviembre en 0,6% en el mes y 4,8% en doce meses (lunes 7 de diciembre), sobre el alza mensual de 0,4% que esperaba la encuesta del Banco Central; el proyecto de reajuste del sector público suma al tramo de septiembre de 2027 cualquier exceso sobre 4,6%. El viernes 4 de diciembre el Presidente Kast removió al ministro de Vivienda, Iván Poduje, después de que este cuestionara las cifras de ejecución de la Dirección de Presupuestos, y el miércoles 9 de diciembre nombró a Guillermo Rolando en Vivienda y ascendió a Gonzalo Arenas a ministro de la Segegob y vocero, el tercer cambio de gabinete en nueve meses. Cadem (6 de diciembre) registró una aprobación de 29% y una desaprobación de 68%, y Criteria, 22% y 70%. El 9 de diciembre el ministro de Seguridad, Martín Arrau, dijo que la Comisión de Constitución del Senado, presidida por el senador Vlado Mirosevic, no había movido siete proyectos con discusión inmediata; Mirosevic responde que la comisión sesiona tres veces por semana y ha despachado cuatro proyectos, y según Cadem 56% cree que los proyectos del Ejecutivo aportan poco, frente a 37% que culpa a la demora del Parlamento. La Operación Alcatraz llegó a su audiencia de formalización el 9 de diciembre con 50 detenidos, 33 de ellos funcionarios de Gendarmería, y los sospechosos del homicidio en Bellavista fueron detenidos en Argentina el 8 de diciembre, con su traslado a Chile fijado para el 10 de diciembre. La ANEF contabilizó más de 2.000 no renovaciones de funcionarios a contrata el 9 de diciembre, y la Comisión de Hacienda de la Cámara vota las disposiciones pendientes del proyecto de reajuste el lunes 14 de diciembre. El ministro del Trabajo, Tomás Rau, dijo el 6 de diciembre que unas diez medidas de contratación se ingresarían “la próxima semana” (Pauta) o esta semana o la siguiente (CNN Chile), y el ministro de Hacienda rechazó una propuesta del PDG de retiro de ahorros (10 de diciembre). Seguridad (T01) sigue señalada como ventana potencial con problema 2 y política 2, como tema paraguas esta semana; cárceles y Gendarmería (T28), uso de la fuerza y protección policial (T29) y delitos contra el orden público (T30) se proponen como temas para que el revisor los apruebe, y la ventana del empleo (T06) sigue abierta con problema 3 y política 2.",
  "topics": {
   "T01": "Ventana potencial, mantenida como tema paraguas según la decisión del 10 de diciembre. Problema se mantiene en 2: según Cadem (6 de diciembre), 61% cree que la delincuencia aumentó y 73% que es más violenta; los sospechosos del caso Bellavista fueron detenidos en Argentina el 8 de diciembre, con su traslado a Chile fijado para el 10 de diciembre (cargo: robo con homicidio), y Longton (RN) y Arrau citan una baja de los homicidios. Política se mantiene en 2: siguen vigentes las urgencias del 2 de diciembre; Arrau (9 de diciembre), Araya (PPD, 6 de diciembre) y Longton (RN, 6 de diciembre) afirman que la Comisión de Constitución del Senado no está moviendo los proyectos, Mirosevic niega obstruirlos, y según Cadem 56% cree que los proyectos del Ejecutivo aportan poco. Próximo: las sesiones de la comisión la semana del 14 de diciembre y la meta del Presidente al 25 de diciembre.",
   "T28": "Tema nuevo, problema 2 y política 1. La Operación Alcatraz (3 de diciembre) llegó a su audiencia de formalización el 9 de diciembre con 50 detenidos, 33 de ellos funcionarios de Gendarmería (29 en servicio activo), por asociación criminal, tráfico de drogas, cohecho, lavado de activos y “apremios y torturas”; Emol contabiliza 106 funcionarios desvinculados por corrupción en 2025 y 42 en 2026, y Gajardo afirma que el traspaso de Gendarmería al Ministerio de Seguridad es lento. Arrau anunció un aumento presupuestario de 20% y una ley orgánica que se ingresaría “en las próximas semanas”. Próximo: el resultado judicial y el proyecto.",
   "T29": "Tema nuevo, problema 1 (arrastre desde el asesinato en Lampa del 1 de diciembre) y política 2. Los proyectos que extienden la legítima defensa privilegiada a policías y militares fuera de servicio y que aumentan las penas por agresiones a policías tienen discusión inmediata desde el 2 de diciembre; Arrau menciona el primero entre los que la comisión no ha movido (17 semanas).",
   "T30": "Tema nuevo, política 2. Antiencapuchados (23 semanas en espera según Arrau) y Antibarricadas 2.0 tienen discusión inmediata desde el 2 de diciembre y la comisión no los ha movido.",
   "T03": "Problema sin cambios en 1; el revisor fijó política en 1, desde 2. Arrau mencionó el proyecto de retención migratoria, que amplía el límite de cinco días de detención antes de la expulsión, entre los siete proyectos pendientes en la Comisión de Constitución del Senado.",
   "T06": "Ventana abierta, problema 3 y política 2, ambos por arrastre. Rau dijo el 6 de diciembre que unas diez medidas (contrato de aprendizaje hasta los 30 años, contrato de prueba, cláusulas de multifuncionalidad, una posible extensión de los subsidios a la contratación) se ingresarían “la próxima semana” (Pauta) o dentro de dos semanas (CNN Chile); el ministro de Hacienda rechazó la propuesta del PDG de retiro de ahorros (10 de diciembre). No apareció una nueva cifra de desempleo ni un hecho nuevo; la próxima cifra del INE se espera cerca del 30 de diciembre.",
   "T22": "El revisor fijó la corriente del problema en 2, desde 3; política se mantiene en 1. El IPC de noviembre fue de 4,8% en doce meses, el más alto desde marzo de 2025; economistas de la UC, la UDP, la U. de los Andes y Clapes UC discutieron sobre estanflación, y tres de los cuatro se inclinan por una mantención de la tasa en la reunión del Banco Central (Apablaza no descarta un alza de 25 puntos). Próximo: la reunión del 15 de diciembre y el IPoM del 16 de diciembre.",
   "T27": "Política se mantiene en 3 y problema en 1. El IPC de noviembre, de 4,8%, supera el umbral de 4,6% del proyecto de reajuste, lo que suma unos 0,2 puntos al tramo de septiembre de 2027; la ANEF contabilizó más de 2.000 no renovaciones de contrata (9 de diciembre). La Comisión de Hacienda vota las disposiciones pendientes el lunes 14 de diciembre y luego sesiona la Sala a las 17:00.",
   "T08": "Tema cerrado; política fijada en 1 tras la revisión. El pleno del Tribunal Constitucional tenía previsto revisar tres requerimientos sobre el Presupuesto 2027 el 9 y 10 de diciembre (fondos regionales, la asignación de $16.971 millones al INDH y unas 20 glosas impugnadas por el Ejecutivo). El revisor no los contó en el tema del Presupuesto, ya que cada uno se refiere a una materia distinta; no se encontró el resultado.",
   "T21": "Política 2→1 por la regla de arrastre (último ítem político en W10); problema se mantiene en 1. La CCS estima US$2.170 millones de gasto adicional en combustibles desde el alza de precios de marzo.",
   "T16": "Problema 1→0 por la regla de arrastre (último ítem del problema en W10); política se mantiene en 1.",
   "_h": {
    "T01": "87095cdb",
    "T28": "1e5b7efa",
    "T29": "233b9bf2",
    "T30": "27c24996",
    "T03": "045b1c04",
    "T06": "a3818e61",
    "T22": "c625a8f5",
    "T27": "98db7906",
    "T08": "094cc2b9",
    "T21": "ba4abc40",
    "T16": "a99d4eee"
   }
  },
  "comingUp": {
   "2026-12-13|Cross-cutting|Politics": {
    "when": "dom 13 dic",
    "event": "Encuestas semanales Cadem Plaza Pública y Criteria (patrón dominical)",
    "couldMove": "Una aprobación de 30% o más aliviaría la restricción de aprobación sobre la política de T01 y T06; una nueva caída de Criteria bajo 22% la confirmaría.",
    "_h": {
     "when": "b0032f1b",
     "event": "3d83b640",
     "couldMove": "1ed043ea"
    }
   },
   "2026-12-14|T27|Politics": {
    "when": "lun 14 dic",
    "event": "La Comisión de Hacienda de la Cámara vota las disposiciones pendientes del proyecto de reajuste del sector público (08:30); Sala a las 17:00",
    "couldMove": "La aprobación en Sala mantiene la política de T27 en 3; un cambio al tope del copago de Sala Cuna o a la revisión de los despidos podría sumar ítems en T07 o en el problema de T27.",
    "_h": {
     "when": "04513442",
     "event": "1ed5e39e",
     "couldMove": "618dc555"
    }
   },
   "2026-12-14|T01|Politics": {
    "when": "semana del lun 14 dic",
    "event": "Sesiones de la Comisión de Constitución del Senado sobre los proyectos de seguridad (tres por semana según su presidente; tabla no publicada)",
    "couldMove": "Una votación de la comisión sobre retención migratoria (T03), legítima defensa privilegiada (T29) o Antiencapuchados (T30) subiría a 3 el nivel político de ese tema; sin votación antes del 25 de diciembre, bajaría la política de T01.",
    "_h": {
     "when": "77f87e91",
     "event": "92bd596e",
     "couldMove": "4100ed2f"
    }
   },
   "2026-12-15|T04|Politics": {
    "when": "aprox. mar 15–dom 20 dic",
    "event": "Acusación constitucional del PNL contra jueces (anunciada para mediados de diciembre)",
    "couldMove": "Una acusación presentada sumaría un ítem de coalición o votación en T04; sin ella, la política de T04 se mantiene en 1.",
    "_h": {
     "when": "188184d7",
     "event": "5f6bc2f0",
     "couldMove": "38748c17"
    }
   },
   "2026-12-15|T22|Politics": {
    "when": "mar 15 dic",
    "event": "Reunión de Política Monetaria del Banco Central (TPM 4,5%)",
    "couldMove": "Un alza de 25 puntos sumaría un paso independiente del gobierno a la política de T22; una mantención la deja en 1. Una inflación de 4,8% mantiene el problema de T22 en 3.",
    "_h": {
     "when": "b9905a45",
     "event": "e3bf125e",
     "couldMove": "3c90547d"
    }
   },
   "2026-12-16|T22|Problem": {
    "when": "mié 16 dic",
    "event": "Informe de Política Monetaria (IPoM) de diciembre del Banco Central: proyecciones de crecimiento e inflación para 2026 y 2027",
    "couldMove": "Una proyección de crecimiento para 2026 bajo cero confirmaría el problema de T22 en 3; un alza de la proyección para 2027 lo bajaría.",
    "_h": {
     "when": "841640ba",
     "event": "fcaee0d2",
     "couldMove": "f7cf403f"
    }
   },
   "2026-12-16|T21|Problem": {
    "when": "mié 16 dic",
    "event": "Informe semanal de precios de combustibles de ENAP (patrón de los miércoles)",
    "couldMove": "Un alza de más de $20 por litro daría a T21 nuevos ítems del problema; una baja lo mantiene en 1.",
    "_h": {
     "when": "841640ba",
     "event": "7580f71e",
     "couldMove": "11fc0a3b"
    }
   },
   "2026-12-21|T06|Politics": {
    "when": "hacia el lun 21 dic",
    "event": "El Ministerio del Trabajo ingresa su paquete de unas diez medidas (“la próxima semana o la subsiguiente”, dicho el 6 de diciembre)",
    "couldMove": "Un ingreso con urgencia subiría la política de T06 a 3; un retraso hasta después de las fiestas la mantendría en 2.",
    "_h": {
     "when": "ed088898",
     "event": "5e89b447",
     "couldMove": "5f030797"
    }
   },
   "2026-12-25|T01|Politics": {
    "when": "vie 25 dic",
    "event": "Meta del Presidente para la agenda de seguridad (declarada); fecha fijada por Kast el 2 de diciembre",
    "couldMove": "Proyectos despachados a esta fecha acercarían a una decisión los temas respectivos; sin despachos, la política de T01, T29 y T30 bajaría en uno.",
    "_h": {
     "when": "f4d94bb9",
     "event": "399fce29",
     "couldMove": "934b20c7"
    }
   },
   "2026-12-27|Cross-cutting|Politics": {
    "when": "fines de dic",
    "event": "La comisión Nueva Arquitectura del Estado termina su plazo de 120 días; la fusión Interior–Segegob espera su informe",
    "couldMove": "Una recomendación de fusionar ministerios sumaría un ítem de intención del gobierno; sin ella, pierde peso la evidencia de hechos dentro del gobierno.",
    "_h": {
     "when": "0dfce7a9",
     "event": "d3bf336a",
     "couldMove": "d62b914f"
    }
   },
   "2026-12-30|T06|Problem": {
    "when": "mié 30 dic",
    "event": "Desempleo INE de septiembre–noviembre (patrón de fin de mes; podría pasar a enero)",
    "couldMove": "Una tasa sobre 10,0% mantendría el problema de T06 en 3; una baja de 0,5 puntos o más lo bajaría a 2.",
    "_h": {
     "when": "374ed652",
     "event": "9f66ff75",
     "couldMove": "db5c8040"
    }
   },
   "2026-12-31|T25|Politics": {
    "when": "jue 31 dic",
    "event": "Plazo del PNL al ministro de Salud sobre el programa de afirmación de género (declarado por Kaiser)",
    "couldMove": "Una decisión de terminar el programa subiría la política de T25 a 3; sin decisión, se mantiene en 2.",
    "_h": {
     "when": "9ba08ab4",
     "event": "cb9e1e13",
     "couldMove": "f86f697d"
    }
   },
   "2027-01-01|T08|Politics": {
    "when": "vie 1 ene",
    "event": "Entra en vigor la Ley de Presupuestos 2027; el fallo del Tribunal Constitucional sobre los tres requerimientos está pendiente (sin fecha)",
    "couldMove": "Un fallo que elimine las 25 glosas impugnadas por el Ejecutivo sumaría un paso formal a la política de T08; uno que las mantenga la baja.",
    "_h": {
     "when": "c19ffd2a",
     "event": "b24d327a",
     "couldMove": "0ecc4d83"
    }
   },
   "2027-01-04|T22|Problem": {
    "when": "lun 4 ene",
    "event": "Imacec de noviembre (el 1 de enero es feriado)",
    "couldMove": "Una quinta caída mensual mantendría el problema de T22 en 3; un alza lo bajaría a 2.",
    "_h": {
     "when": "2c0ce00c",
     "event": "339f046e",
     "couldMove": "16166115"
    }
   },
   "2027-01-08|T22|Problem": {
    "when": "vie 8 ene",
    "event": "IPC de diciembre (patrón del INE, cerca del día 8)",
    "couldMove": "Una inflación sobre 5% mantendría el problema de T22 en 3.",
    "_h": {
     "when": "620c5e19",
     "event": "7c1379c1",
     "couldMove": "52792bf5"
    }
   }
  },
  "_h": {
   "intro": "9525012d"
  }
 },
 "_h": {
  "levels": "38894da6"
 }
};
