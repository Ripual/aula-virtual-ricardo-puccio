window.PROGRAM_DATA = {
  "intro": {
    "options": [
      [
        "Consultar reportes de resultados, flujos y bancos antes de autorizar los pagos.",
        true,
        "La combinación revela rentabilidad, disponibilidad y vencimientos."
      ],
      [
        "Aprobar todos los pagos porque el estado de resultados muestra utilidad.",
        false,
        "La utilidad no asegura dinero suficiente en el banco."
      ],
      [
        "Examinar únicamente el valor total de los activos de la empresa.",
        false,
        "Los activos pueden ser inventarios, facturas o equipos no líquidos."
      ],
      [
        "Revisar solamente las ventas facturadas sin fecha de cobranza.",
        false,
        "La facturación a crédito no es efectivo disponible."
      ]
    ]
  },
  "concepts": [
    {
      "id": "c1",
      "number": "01",
      "slide": "03",
      "title": "Estados financieros y lectura integrada",
      "short": "Balance, resultados y flujos responden preguntas distintas.",
      "body": "El balance presenta activos, pasivos y patrimonio en una fecha; el estado de resultados informa ingresos y gastos de un período, y el flujo de efectivo explica entradas y salidas de dinero.",
      "meaning": "El balance presenta activos, pasivos y patrimonio en una fecha; el estado de resultados informa ingresos y gastos de un período, y el flujo de efectivo explica entradas y salidas de dinero.",
      "example": "Una empresa con utilidad contable puede necesitar crédito porque su cobranza aún no ingresó al banco.",
      "error": "No se puede deducir la caja disponible a partir de la utilidad neta.",
      "question": "¿Cuál es la mejor forma de evaluar si una empresa rentable puede pagar mañana?",
      "options": [
        [
          "Revisar conjuntamente caja, vencimientos, flujos y resultados del período.",
          true,
          "La rentabilidad no determina por sí sola la capacidad de pagar mañana."
        ],
        [
          "Tomar la utilidad neta como equivalente al saldo bancario disponible.",
          false,
          "La utilidad registra resultados y no necesariamente dinero cobrado."
        ],
        [
          "Usar únicamente el valor total de activos del estado de situación.",
          false,
          "Los activos no siempre son inmediatamente realizables para pagar."
        ],
        [
          "Revisar exclusivamente las ventas sin verificar cobros ni obligaciones.",
          false,
          "Las ventas pueden encontrarse pendientes de cobranza."
        ]
      ],
      "correctFeedback": "La rentabilidad no determina por sí sola la capacidad de pagar mañana.",
      "apply": "Una empresa con utilidad contable puede necesitar crédito porque su cobranza aún no ingresó al banco.",
      "limit": "No se puede deducir la caja disponible a partir de la utilidad neta.",
      "route": [
        "Identifica qué reporte y período corresponden a la pregunta.",
        "Relaciona cifras, vencimientos y riesgo de falta de efectivo.",
        "Sustenta la alternativa con información verificable del caso."
      ],
      "video": "video-risk",
      "videoLabel": "Balance y liquidez"
    },
    {
      "id": "c2",
      "number": "02",
      "slide": "04",
      "title": "Balance general: activo, pasivo y patrimonio",
      "short": "Comprueba el equilibrio y clasifica recursos y obligaciones.",
      "body": "La ecuación Activo = Pasivo + Patrimonio permite leer la estructura financiera. Los activos corrientes incluyen caja, cuentas por cobrar e inventarios; los pasivos corrientes representan obligaciones cercanas.",
      "meaning": "La ecuación Activo = Pasivo + Patrimonio permite leer la estructura financiera. Los activos corrientes incluyen caja, cuentas por cobrar e inventarios; los pasivos corrientes representan obligaciones cercanas.",
      "example": "Una cuenta por cobrar incrementa el activo, pero solo se transforma en caja cuando se cobra.",
      "error": "Un activo corriente no equivale automáticamente a efectivo en caja y bancos.",
      "question": "¿Qué evidencia debe revisarse cuando aumentan las cuentas por cobrar?",
      "options": [
        [
          "Evaluar vencimientos de cobranza y su conversión probable en efectivo.",
          true,
          "Un crecimiento de cuentas por cobrar sin recaudo puede comprometer liquidez."
        ],
        [
          "Suponer que el incremento del activo equivale a más depósitos bancarios.",
          false,
          "Una cuenta por cobrar no es una entrada realizada de efectivo."
        ],
        [
          "Autorizar pagos adicionales sin verificar calendario de cobranzas.",
          false,
          "Los pagos deben relacionarse con la disponibilidad prevista."
        ],
        [
          "Tomar todo el activo fijo como fuente de fondos para gastos diarios.",
          false,
          "Un inmueble productivo no es liquidez disponible."
        ]
      ],
      "correctFeedback": "Un crecimiento de cuentas por cobrar sin recaudo puede comprometer liquidez.",
      "apply": "Una cuenta por cobrar incrementa el activo, pero solo se transforma en caja cuando se cobra.",
      "limit": "Un activo corriente no equivale automáticamente a efectivo en caja y bancos.",
      "route": [
        "Identifica qué reporte y período corresponden a la pregunta.",
        "Relaciona cifras, vencimientos y riesgo de falta de efectivo.",
        "Sustenta la alternativa con información verificable del caso."
      ]
    },
    {
      "id": "c3",
      "number": "03",
      "slide": "08",
      "title": "Estado de resultados y utilidades",
      "short": "Del ingreso por ventas al resultado neto de la empresa.",
      "body": "El caso registra ventas de S/ 1,200,000, costo de ventas de S/ 850,000 y utilidad bruta de S/ 350,000. Tras gastos operativos, la utilidad operativa es S/ 73,000; la utilidad neta es S/ 36,409.",
      "meaning": "El caso registra ventas de S/ 1,200,000, costo de ventas de S/ 850,000 y utilidad bruta de S/ 350,000. Tras gastos operativos, la utilidad operativa es S/ 73,000; la utilidad neta es S/ 36,409.",
      "example": "La empresa conserva apenas S/ 36,409 de utilidad neta sobre sus ventas de S/ 1,200,000.",
      "error": "Los ingresos no son beneficio: deben descontarse costos, gastos y demás conceptos.",
      "question": "¿Qué representa la utilidad bruta de S/ 350,000?",
      "options": [
        [
          "Ventas menos costo de ventas, antes de gastos operativos y financieros.",
          true,
          "Es el primer nivel de resultado del ejercicio."
        ],
        [
          "Saldo final del banco después de cobrar todas las ventas del período.",
          false,
          "Utilidad bruta es una magnitud contable, no saldo bancario."
        ],
        [
          "Dinero que queda tras pagos operativos, tributarios y financieros.",
          false,
          "Esa descripción confunde márgenes y movimientos de efectivo."
        ],
        [
          "Patrimonio disponible para distribuir antes de registrar inventarios.",
          false,
          "Patrimonio, utilidad y efectivo son magnitudes distintas."
        ]
      ],
      "correctFeedback": "Es el primer nivel de resultado del ejercicio.",
      "apply": "La empresa conserva apenas S/ 36,409 de utilidad neta sobre sus ventas de S/ 1,200,000.",
      "limit": "Los ingresos no son beneficio: deben descontarse costos, gastos y demás conceptos.",
      "route": [
        "Identifica qué reporte y período corresponden a la pregunta.",
        "Relaciona cifras, vencimientos y riesgo de falta de efectivo.",
        "Sustenta la alternativa con información verificable del caso."
      ],
      "video": "video-oac",
      "videoLabel": "Resultados y márgenes"
    },
    {
      "id": "c4",
      "number": "04",
      "slide": "09",
      "title": "Márgenes de rentabilidad y sensibilidad",
      "short": "Calcula margen bruto, operativo y neto.",
      "body": "Los márgenes relacionan utilidades con ventas: bruto 29,17 %, operativo 6,08 % y neto 3,03 %. Aumentar gastos de administración S/ 15,000 reduce el margen operativo a 4,83 %, mientras que bajar costos S/ 20,000 lo aumenta a 7,75 %.",
      "meaning": "Los márgenes relacionan utilidades con ventas: bruto 29,17 %, operativo 6,08 % y neto 3,03 %. Aumentar gastos de administración S/ 15,000 reduce el margen operativo a 4,83 %, mientras que bajar costos S/ 20,000 lo aumenta a 7,75 %.",
      "example": "Si las ventas permanecen iguales, una mayor carga administrativa reduce la utilidad operativa.",
      "error": "Mejorar un margen no asegura que aumente de inmediato el efectivo bancario.",
      "question": "¿Qué sugiere una caída del margen operativo cuando el bruto se mantiene?",
      "options": [
        [
          "Analizar los gastos comerciales y administrativos que reducen el resultado.",
          true,
          "Una diferencia entre margen bruto y operativo apunta a gastos de operación."
        ],
        [
          "Interpretar que el costo de ventas necesariamente se duplicó ese mes.",
          false,
          "Un margen bruto constante no respalda esa afirmación."
        ],
        [
          "Concluir que todas las ventas se cobrarán en un plazo más corto.",
          false,
          "Los márgenes contables no revelan por sí solos fecha de cobro."
        ],
        [
          "Atribuir toda la reducción de margen a las compras de activo fijo.",
          false,
          "El CAPEX no necesariamente se lleva íntegramente como gasto operativo."
        ]
      ],
      "correctFeedback": "Una diferencia entre margen bruto y operativo apunta a gastos de operación.",
      "apply": "Si las ventas permanecen iguales, una mayor carga administrativa reduce la utilidad operativa.",
      "limit": "Mejorar un margen no asegura que aumente de inmediato el efectivo bancario.",
      "route": [
        "Identifica qué reporte y período corresponden a la pregunta.",
        "Relaciona cifras, vencimientos y riesgo de falta de efectivo.",
        "Sustenta la alternativa con información verificable del caso."
      ]
    },
    {
      "id": "c5",
      "number": "05",
      "slide": "11",
      "title": "Flujos de efectivo y flujo libre",
      "short": "Diferencia operación, inversión y financiación.",
      "body": "Los flujos se agrupan en operación, inversión y financiación. El flujo de efectivo libre se obtiene restando los gastos de capital (CAPEX) del flujo operativo; un financiamiento puede elevar la caja sin volver rentable la operación.",
      "meaning": "Los flujos se agrupan en operación, inversión y financiación. El flujo de efectivo libre se obtiene restando los gastos de capital (CAPEX) del flujo operativo; un financiamiento puede elevar la caja sin volver rentable la operación.",
      "example": "Si la operación genera S/ 33,000 y el CAPEX exige S/ 40,000, el flujo libre resulta −S/ 7,000.",
      "error": "No confundas un préstamo recibido con efectivo generado por la actividad ordinaria.",
      "question": "¿Qué indica un flujo operativo de S/ 33,000 con CAPEX de S/ 40,000?",
      "options": [
        [
          "Que el flujo libre asciende a −S/ 7,000 y debe evaluarse su financiamiento.",
          true,
          "Los gastos de capital superan el efectivo operativo en S/ 7,000."
        ],
        [
          "Que la utilidad neta necesariamente se reduce en exactamente S/ 7,000.",
          false,
          "El flujo libre no equivale a variación directa de la utilidad neta."
        ],
        [
          "Que el flujo de financiación de la empresa es automáticamente S/ 73,000.",
          false,
          "La financiación proviene de transacciones de préstamos o capital."
        ],
        [
          "Que el saldo de cierre del banco debe ser igual al CAPEX.",
          false,
          "La caja final depende del saldo inicial y otros movimientos."
        ]
      ],
      "correctFeedback": "Los gastos de capital superan el efectivo operativo en S/ 7,000.",
      "apply": "Si la operación genera S/ 33,000 y el CAPEX exige S/ 40,000, el flujo libre resulta −S/ 7,000.",
      "limit": "No confundas un préstamo recibido con efectivo generado por la actividad ordinaria.",
      "route": [
        "Identifica qué reporte y período corresponden a la pregunta.",
        "Relaciona cifras, vencimientos y riesgo de falta de efectivo.",
        "Sustenta la alternativa con información verificable del caso."
      ],
      "video": "video-crono",
      "videoLabel": "Utilidad y efectivo"
    },
    {
      "id": "c6",
      "number": "06",
      "slide": "14",
      "title": "Estados de cuenta y control de tesorería",
      "short": "Conciliación, programación de pagos y alertas.",
      "body": "Los estados bancarios permiten contrastar saldo inicial, cobros y pagos con registros internos. La planificación diaria compara saldos disponibles, movimientos pendientes y obligaciones próximas para advertir faltantes a tiempo.",
      "meaning": "Los estados bancarios permiten contrastar saldo inicial, cobros y pagos con registros internos. La planificación diaria compara saldos disponibles, movimientos pendientes y obligaciones próximas para advertir faltantes a tiempo.",
      "example": "Un banco muestra S/ 61,500 mientras que el libro proyecta S/ 58,500; deben investigarse S/ 3,000 de diferencia.",
      "error": "No debe darse por conciliado un saldo sin explicar las partidas pendientes.",
      "question": "¿Cómo debe responder tesorería ante un saldo bancario distinto al libro?",
      "options": [
        [
          "Conciliar movimientos, identificar diferencias y actualizar fondos disponibles.",
          true,
          "La conciliación sustenta el saldo de caja confiable para decidir pagos."
        ],
        [
          "Reemplazar de inmediato los libros por el saldo observado sin indagar.",
          false,
          "El banco y el registro requieren rastrear movimientos y partidas pendientes."
        ],
        [
          "Ignorar la diferencia porque una utilidad neta positiva garantiza el pago.",
          false,
          "Rentabilidad y conciliación bancaria cumplen funciones distintas."
        ],
        [
          "Autorizar todos los pagos de la semana sin comprobar sus vencimientos.",
          false,
          "La programación depende del saldo conciliado y los cobros esperados."
        ]
      ],
      "correctFeedback": "La conciliación sustenta el saldo de caja confiable para decidir pagos.",
      "apply": "Un banco muestra S/ 61,500 mientras que el libro proyecta S/ 58,500; deben investigarse S/ 3,000 de diferencia.",
      "limit": "No debe darse por conciliado un saldo sin explicar las partidas pendientes.",
      "route": [
        "Identifica qué reporte y período corresponden a la pregunta.",
        "Relaciona cifras, vencimientos y riesgo de falta de efectivo.",
        "Sustenta la alternativa con información verificable del caso."
      ]
    }
  ],
  "quiz": [
    {
      "q": "¿Qué relación expresa la ecuación contable del estado de situación financiera?",
      "o": [
        [
          "Activo = Pasivo + Patrimonio.",
          true,
          "Los activos se financian con obligaciones y patrimonio."
        ],
        [
          "Activo = Ventas + Utilidad neta.",
          false,
          "Las ventas corresponden al período, no a la ecuación del balance."
        ],
        [
          "Patrimonio = Ingresos + Efectivo.",
          false,
          "Los ingresos no sustituyen pasivos ni patrimonio."
        ],
        [
          "Pasivo = Cobros − Pagos operativos.",
          false,
          "El pasivo representa obligaciones y no caja neta."
        ]
      ],
      "correct": "Los activos se financian con obligaciones y patrimonio. Permite comprobar la consistencia de las partidas del balance.",
      "wrong": "Relaciona el dato observado con el estado financiero y el vencimiento correspondiente.",
      "apply": "Permite comprobar la consistencia de las partidas del balance.",
      "limit": "No implica que todo activo esté disponible como efectivo.",
      "route": [
        "Identifica los tres grandes componentes del balance.",
        "Verifica la ecuación de financiamiento de los activos.",
        "Selecciona la igualdad contable correcta."
      ]
    },
    {
      "q": "La empresa incrementa las cuentas por cobrar, sin registrar nuevos cobros. ¿Qué conclusión corresponde?",
      "o": [
        [
          "Aumenta el activo, pero no necesariamente el dinero disponible.",
          true,
          "Las cuentas pendientes no se transforman en caja hasta cobrarse."
        ],
        [
          "Aumenta de inmediato el saldo de bancos por el mismo importe.",
          false,
          "No se ha informado ningún nuevo cobro bancario."
        ],
        [
          "Disminuye automáticamente el pasivo corriente a su vencimiento.",
          false,
          "Las cuentas por cobrar no extinguen deudas sin pago."
        ],
        [
          "La empresa puede disponer sin restricciones de todas sus ventas.",
          false,
          "Una venta a crédito no está disponible en el banco."
        ]
      ],
      "correct": "Las cuentas pendientes no se transforman en caja hasta cobrarse. Distingue recursos contables de liquidez inmediata.",
      "wrong": "Relaciona el dato observado con el estado financiero y el vencimiento correspondiente.",
      "apply": "Distingue recursos contables de liquidez inmediata.",
      "limit": "Se deben revisar las fechas y calidad de las cobranzas.",
      "route": [
        "Identifica qué cuenta aumentó.",
        "Distingue cobro de derecho a cobrar.",
        "Evalúa la disponibilidad inmediata."
      ]
    },
    {
      "q": "Con ventas de S/ 1,200,000 y costo de ventas de S/ 850,000, ¿cuál es la utilidad bruta?",
      "o": [
        [
          "S/ 350,000, antes de gastos comerciales y administrativos.",
          true,
          "La diferencia entre ventas y costo es S/ 350,000."
        ],
        [
          "S/ 73,000, después de descontar todos los gastos operativos.",
          false,
          "Esa cifra corresponde a la utilidad operativa del caso."
        ],
        [
          "S/ 36,409, una vez considerados los demás conceptos finales.",
          false,
          "Esa cifra corresponde a utilidad neta, no a utilidad bruta."
        ],
        [
          "S/ 850,000, equivalente al costo absorbido por las operaciones.",
          false,
          "El costo de ventas no es la utilidad bruta."
        ]
      ],
      "correct": "La diferencia entre ventas y costo es S/ 350,000. Relaciona la utilidad bruta con el margen correspondiente.",
      "wrong": "Relaciona el dato observado con el estado financiero y el vencimiento correspondiente.",
      "apply": "Relaciona la utilidad bruta con el margen correspondiente.",
      "limit": "La utilidad bruta no representa efectivo necesariamente cobrado.",
      "route": [
        "Identifica ventas y costo de ventas.",
        "Resta el costo de las ventas.",
        "Interpreta qué otros gastos aún faltan."
      ]
    },
    {
      "q": "¿Cómo debe interpretarse el margen operativo de 6,08 % del caso?",
      "o": [
        [
          "Se generan aproximadamente S/ 6,08 de utilidad operativa por cada S/ 100 vendidos.",
          true,
          "El margen relaciona S/ 73,000 con S/ 1,200,000 de ventas."
        ],
        [
          "La caja aumenta necesariamente S/ 6,08 por cada S/ 100 facturados.",
          false,
          "El margen no asegura un ingreso bancario simultáneo."
        ],
        [
          "El costo de ventas equivale únicamente al 6,08 % de los ingresos.",
          false,
          "Ese porcentaje es margen operativo y no costo de ventas."
        ],
        [
          "El patrimonio se incrementa inmediatamente el 6,08 % al cobrar.",
          false,
          "La lectura confunde resultado operativo con variación patrimonial."
        ]
      ],
      "correct": "El margen relaciona S/ 73,000 con S/ 1,200,000 de ventas. Mide la rentabilidad de la operación antes de otras partidas.",
      "wrong": "Relaciona el dato observado con el estado financiero y el vencimiento correspondiente.",
      "apply": "Mide la rentabilidad de la operación antes de otras partidas.",
      "limit": "No informa el saldo de bancos sin revisar el flujo.",
      "route": [
        "Relaciona la utilidad operativa con ventas.",
        "Expresa la proporción por cada S/ 100.",
        "Separa rentabilidad contable de efectivo."
      ]
    },
    {
      "q": "Si los gastos administrativos aumentan S/ 15,000 y las ventas no cambian, ¿qué ocurre?",
      "o": [
        [
          "La utilidad operativa baja a S/ 58,000 y el margen a 4,83 %.",
          true,
          "El gasto reduce la utilidad operativa desde S/ 73,000."
        ],
        [
          "La utilidad operativa sube a S/ 88,000 por absorción de costos.",
          false,
          "Un gasto mayor, sin otros cambios, reduce la utilidad."
        ],
        [
          "Las ventas disminuyen automáticamente a S/ 1,185,000.",
          false,
          "Se mantiene la hipótesis de ventas constantes."
        ],
        [
          "El flujo de inversión aumenta necesariamente S/ 15,000.",
          false,
          "Gastos administrativos no son por definición CAPEX."
        ]
      ],
      "correct": "El gasto reduce la utilidad operativa desde S/ 73,000. Interpreta el efecto del gasto en un escenario de sensibilidad.",
      "wrong": "Relaciona el dato observado con el estado financiero y el vencimiento correspondiente.",
      "apply": "Interpreta el efecto del gasto en un escenario de sensibilidad.",
      "limit": "No presupone por sí solo una salida bancaria del mismo período.",
      "route": [
        "Conserva ventas y otros gastos originales.",
        "Aumenta únicamente la partida administrativa.",
        "Calcula utilidad y margen operativo nuevos."
      ]
    },
    {
      "q": "¿En qué tres actividades se presenta el estado de flujos de efectivo?",
      "o": [
        [
          "Operación, inversión y financiación.",
          true,
          "Las tres actividades explican el origen y uso del efectivo."
        ],
        [
          "Ventas, costos y utilidad neta.",
          false,
          "Estas partidas pertenecen al estado de resultados."
        ],
        [
          "Activos corrientes, pasivos y patrimonio.",
          false,
          "Estos elementos integran el balance general."
        ],
        [
          "Ingresos financieros, CAPEX y reservas.",
          false,
          "Mezcla partidas de distinta naturaleza y reportes."
        ]
      ],
      "correct": "Las tres actividades explican el origen y uso del efectivo. Separar actividades permite distinguir la caja ordinaria de préstamos y compra de activos.",
      "wrong": "Relaciona el dato observado con el estado financiero y el vencimiento correspondiente.",
      "apply": "Separar actividades permite distinguir la caja ordinaria de préstamos y compra de activos.",
      "limit": "Un préstamo puede mejorar la caja sin fortalecer el flujo operativo.",
      "route": [
        "Identifica entradas y salidas reales de dinero.",
        "Clasifica cada movimiento según su naturaleza.",
        "Evalúa por separado las tres actividades."
      ]
    },
    {
      "q": "Si el flujo operativo es S/ 33,000 y el CAPEX es S/ 40,000, ¿cuál es el flujo libre?",
      "o": [
        [
          "−S/ 7,000, porque la inversión supera el flujo operativo.",
          true,
          "FCF = 33,000 − 40,000 = −7,000."
        ],
        [
          "S/ 73,000, al sumar operación e inversiones de capital.",
          false,
          "El CAPEX se resta para obtener el flujo libre."
        ],
        [
          "S/ 40,000, por el total de inversiones del período.",
          false,
          "CAPEX es una salida de inversión, no FCF."
        ],
        [
          "S/ 33,000, al usar solo el flujo de las operaciones.",
          false,
          "Es necesario descontar la inversión de capital."
        ]
      ],
      "correct": "FCF = 33,000 − 40,000 = −7,000. El flujo libre permite evaluar fondos disponibles tras CAPEX.",
      "wrong": "Relaciona el dato observado con el estado financiero y el vencimiento correspondiente.",
      "apply": "El flujo libre permite evaluar fondos disponibles tras CAPEX.",
      "limit": "No representa por sí solo el saldo final del banco.",
      "route": [
        "Identifica FCF = flujo operativo − CAPEX.",
        "Sustituye los dos valores del caso.",
        "Explica el signo negativo del resultado."
      ]
    },
    {
      "q": "Un saldo bancario supera en S/ 3,000 el saldo registrado. ¿Cuál es el procedimiento adecuado?",
      "o": [
        [
          "Identificar los movimientos pendientes y conciliar ambos registros.",
          true,
          "Una diferencia requiere explicar partidas y fechas antes de aprobar pagos."
        ],
        [
          "Modificar el libro para igualarlo sin contrastar movimientos.",
          false,
          "El ajuste sin evidencia no explica el origen de la diferencia."
        ],
        [
          "Reconocer directamente los S/ 3,000 como utilidad financiera adicional.",
          false,
          "La diferencia de saldos no acredita un ingreso contable."
        ],
        [
          "Autorizar los pagos atrasados usando el saldo bancario sin investigar.",
          false,
          "La disponibilidad real exige saldo conciliado y compromisos previstos."
        ]
      ],
      "correct": "Una diferencia requiere explicar partidas y fechas antes de aprobar pagos. Una conciliación fiable mejora la programación de pagos.",
      "wrong": "Relaciona el dato observado con el estado financiero y el vencimiento correspondiente.",
      "apply": "Una conciliación fiable mejora la programación de pagos.",
      "limit": "Una diferencia pendiente puede alterar la disponibilidad real.",
      "route": [
        "Confronta banco y control interno.",
        "Investiga ingresos, pagos o partidas en tránsito.",
        "Explica la diferencia y recién proyecta pagos."
      ]
    }
  ],
  "simulator": {
    "caseText": "La gerencia recibe estados financieros de una empresa comercial: ventas por S/ 1,200,000, utilidad bruta de S/ 350,000, utilidad operativa S/ 73,000 y utilidad neta S/ 36,409. Debe comprobar la liquidez, el flujo libre y la programación de pagos.",
    "facts": [
      "Ventas S/ 1,200,000; costo de ventas S/ 850,000.",
      "Utilidad bruta S/ 350,000; utilidad operativa S/ 73,000; neta S/ 36,409.",
      "Márgenes: bruto 29,17 %, operativo 6,08 % y neto 3,03 %.",
      "En el escenario práctico, se examinarán movimientos de caja, bancos, CAPEX y vencimientos."
    ],
    "fields": [],
    "claims": [],
    "editorSections": [],
    "scenarios": []
  },
  "teams": {},
  "resources": [
    {
      "id": "video-main",
      "type": "VIDEO PRINCIPAL",
      "title": "Gestión de Tesorería",
      "desc": "Visión integrada de los reportes financieros y las decisiones de caja.",
      "thumb": "assets/thumbs/video-principal.jpg",
      "action": "▶ Ver video"
    },
    {
      "id": "video-risk",
      "type": "MICROVIDEO",
      "title": "¿Una empresa con muchos activos siempre tiene liquidez?",
      "desc": "Balance general, recursos disponibles y compromisos.",
      "thumb": "assets/thumbs/video-riesgo.jpg",
      "action": "▶ Ver microvideo"
    },
    {
      "id": "video-oac",
      "type": "MICROVIDEO",
      "title": "De S/ 1,200,000 en ventas a S/ 36,409 de utilidad",
      "desc": "Estado de resultados, rentabilidad y márgenes.",
      "thumb": "assets/thumbs/video-oac.jpg",
      "action": "▶ Ver microvideo"
    },
    {
      "id": "video-crono",
      "type": "MICROVIDEO",
      "title": "¿Por qué una empresa rentable puede quedarse sin dinero?",
      "desc": "Flujos operativos, CAPEX y disponibilidad de efectivo.",
      "thumb": "assets/thumbs/video-crono.jpg",
      "action": "▶ Ver microvideo"
    },
    {
      "id": "audio",
      "type": "PODCAST",
      "title": "Por qué quiebran las empresas rentables",
      "desc": "Podcast completo y cuatro extractos integrados.",
      "thumb": "assets/thumbs/audio.jpg",
      "action": "🎧 Escuchar"
    },
    {
      "id": "infographic",
      "type": "INFOGRAFÍA",
      "title": "Reportes financieros para tesorería",
      "desc": "Relación entre balance, rentabilidad, flujos y decisiones.",
      "thumb": "assets/thumbs/infografia.jpg",
      "action": "Ampliar"
    },
    {
      "id": "ppt",
      "type": "PRESENTACIÓN",
      "title": "Sesión 4 · Reportes y Flujo de Caja",
      "desc": "19 diapositivas originales de la sesión.",
      "thumb": "assets/thumbs/ppt.jpg",
      "action": "Ver PPT"
    },
    {
      "id": "pdf",
      "type": "LECTURA",
      "title": "Artículo de la sesión 4",
      "desc": "Artículo de lectura y aplicación de 8 páginas.",
      "thumb": "assets/thumbs/pdf.jpg",
      "action": "Ver artículo"
    },
    {
      "id": "excel",
      "type": "EXCEL",
      "title": "Laboratorio financiero · Cinco hojas",
      "desc": "Balance, resultados, flujos, control bancario y tablero ejecutivo.",
      "thumb": "assets/thumbs/excel.jpg",
      "action": "↓ Descargar Excel"
    }
  ],
  "glossary": {
    "Liquidez": "Capacidad de atender obligaciones a corto plazo con recursos disponibles.",
    "Balance general": "Estado de situación financiera que presenta activos, pasivos y patrimonio en una fecha.",
    "Estado de resultados": "Reporte de ingresos, costos, gastos y utilidades de un período.",
    "Flujo de efectivo": "Entradas y salidas de dinero clasificadas por operación, inversión y financiación.",
    "Flujo libre (FCF)": "Flujo operativo menos gastos de capital (CAPEX)."
  }
};
window.FINANCIAL_GLOSSARY = {
  "Liquidez": {
    "name": "Liquidez",
    "meaning": "Capacidad de atender obligaciones a corto plazo con recursos disponibles.",
    "case": "La caja disponible puede ser inferior al beneficio contable.",
    "decision": "Verifica saldos bancarios y vencimientos antes de pagar.",
    "risk": "El exceso de confianza en las utilidades puede generar mora."
  },
  "Balance general": {
    "name": "Balance general",
    "meaning": "Estado de situación financiera que presenta activos, pasivos y patrimonio en una fecha.",
    "case": "Caja, cuentas por cobrar, inventario, deuda y patrimonio.",
    "decision": "Contrasta recursos líquidos y pasivos exigibles.",
    "risk": "Un activo elevado no siempre es dinero disponible."
  },
  "Estado de resultados": {
    "name": "Estado de resultados",
    "meaning": "Reporte de ingresos, costos, gastos y utilidades de un período.",
    "case": "Ventas S/ 1,200,000 y utilidad neta de S/ 36,409.",
    "decision": "Interpreta márgenes y el origen del resultado.",
    "risk": "No permite deducir por sí mismo el saldo bancario."
  },
  "Flujo de efectivo": {
    "name": "Flujo de efectivo",
    "meaning": "Entradas y salidas de dinero clasificadas por operación, inversión y financiación.",
    "case": "La cobranza y el pago real afectan el movimiento de caja.",
    "decision": "Distingue si la operación produce efectivo sostenible.",
    "risk": "Un préstamo puede ocultar escasez de flujo operativo."
  },
  "Flujo libre (FCF)": {
    "name": "Flujo libre (FCF)",
    "meaning": "Flujo operativo menos gastos de capital (CAPEX).",
    "case": "S/ 33,000 de flujo operativo menos S/ 40,000 de CAPEX = −S/ 7,000.",
    "decision": "Evalúa fondos tras inversión y posibles necesidades de financiación.",
    "risk": "Confundir FCF con utilidad conduce a conclusiones incorrectas."
  }
};
