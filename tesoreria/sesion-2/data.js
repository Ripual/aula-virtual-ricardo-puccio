window.PROGRAM_DATA = {
  "intro": {
    "options": [
      [
        "Identificar el régimen de interés, la periodicidad de la tasa y los pagos efectivamente pactados antes de comparar.",
        true,
        "Sin método de interés, periodicidad y calendario, dos porcentajes no son plenamente comparables."
      ],
      [
        "Comparar únicamente el porcentaje anunciado, porque las tasas son equivalentes si ambas se expresan en números.",
        false,
        "El porcentaje sin unidades ni régimen de capitalización no permite una comparación defendible."
      ],
      [
        "Elegir siempre la tasa nominal menor, porque la capitalización no modifica el costo final de una operación.",
        false,
        "Una tasa nominal puede tener distintos efectos según su frecuencia de capitalización."
      ],
      [
        "Sumar el principal y los intereses estimados, suponiendo cuotas mensuales aunque no se indiquen vencimientos.",
        false,
        "Un cuadro de acumulación no autoriza suponer cuotas, pagos o fechas no proporcionadas."
      ]
    ]
  },
  "concepts": [
    {
      "id": "c1",
      "number": "01",
      "slide": "03",
      "title": "Tasas activas y pasivas",
      "short": "Antes de interpretar una tasa, identifica quién presta y quién capta recursos.",
      "body": "La tasa activa corresponde a recursos otorgados por una entidad; la pasiva a fondos que capta y remunera. El margen bruto entre ambas no representa automáticamente la utilidad neta de la institución.",
      "meaning": "La tasa activa corresponde a recursos otorgados por una entidad; la pasiva a fondos que capta y remunera. El margen bruto entre ambas no representa automáticamente la utilidad neta de la institución.",
      "example": "Una entidad ofrece interés a depositantes y cobra interés a prestatarios: hay dos tasas desde su perspectiva.",
      "error": "Distingue método, período y significado financiero antes de operar.",
      "question": "¿Cuál interpretación distingue correctamente las tasas desde la perspectiva de un banco?",
      "options": [
        [
          "La entidad cobra tasa activa por préstamos y reconoce tasa pasiva cuando remunera depósitos captados.",
          true,
          "Activo significa colocación; pasivo corresponde a captación desde la perspectiva de la entidad."
        ],
        [
          "La entidad cobra tasa pasiva por préstamos y reconoce tasa activa cuando remunera depósitos captados.",
          false,
          "Intercambia las denominaciones de las operaciones de colocación y captación."
        ],
        [
          "La entidad utiliza la tasa activa solo en ahorros y reserva la tasa pasiva para créditos otorgados.",
          false,
          "Reduce los significados a productos inversos y no respeta la perspectiva bancaria."
        ],
        [
          "La entidad considera activas ambas tasas cuando los recursos captados se destinan luego a préstamos.",
          false,
          "Confunde el origen y el uso de los recursos: la clasificación es por naturaleza de operación."
        ]
      ],
      "correctFeedback": "Activo significa colocación; pasivo corresponde a captación desde la perspectiva de la entidad.",
      "apply": "Una entidad ofrece interés a depositantes y cobra interés a prestatarios: hay dos tasas desde su perspectiva.",
      "limit": "Las cifras adicionales del simulador son didácticas; no equivalen a una cotización contractual.",
      "route": [
        "Identifica capital, tasa y período con sus unidades.",
        "Selecciona el régimen de interés o capitalización que se está aplicando.",
        "Interpreta el resultado como interés, saldo o cuota, sin confundir esos conceptos."
      ]
    },
    {
      "id": "c2",
      "number": "02",
      "slide": "05",
      "title": "Interés simple",
      "short": "El interés se calcula siempre sobre el principal inicial, no sobre intereses acumulados.",
      "body": "En interés simple: I=P×i×n; S=P+I. Para S/ 5,000, 3 % mensual, seis meses: interés mensual S/150, interés total S/900 y monto final S/5,900. No hay cuotas pagadas en esa tabla.",
      "meaning": "En interés simple: I=P×i×n; S=P+I. Para S/ 5,000, 3 % mensual, seis meses: interés mensual S/150, interés total S/900 y monto final S/5,900. No hay cuotas pagadas en esa tabla.",
      "example": "Si el plazo pasa de seis a nueve meses con todo lo demás igual, el interés aumenta de manera proporcional.",
      "error": "Distingue método, período y significado financiero antes de operar.",
      "question": "¿Qué explica que el interés mensual del ejemplo simple sea constante?",
      "options": [
        [
          "Cada período se aplica el tres por ciento al principal original, sin capitalizar intereses anteriores.",
          true,
          "Se mantienen S/5,000 como base; por eso el interés de cada mes es S/150."
        ],
        [
          "Cada período se aplica el tres por ciento al saldo acumulado, incluidos los intereses del mes anterior.",
          false,
          "Describe capitalización: los intereses variarían cuando aumenta el saldo."
        ],
        [
          "Cada período se reparte el interés anual total entre meses, aunque cambie el principal de referencia.",
          false,
          "Introduce un total anual no informado y un procedimiento ajeno al ejercicio."
        ],
        [
          "Cada período se descuenta una cuota del saldo pendiente, manteniendo inalterada la base de cálculo.",
          false,
          "Introduce amortizaciones y pagos que la tabla simple de la PPT no presenta."
        ]
      ],
      "correctFeedback": "Se mantienen S/5,000 como base; por eso el interés de cada mes es S/150.",
      "apply": "Si el plazo pasa de seis a nueve meses con todo lo demás igual, el interés aumenta de manera proporcional.",
      "limit": "Las cifras adicionales del simulador son didácticas; no equivalen a una cotización contractual.",
      "route": [
        "Identifica capital, tasa y período con sus unidades.",
        "Selecciona el régimen de interés o capitalización que se está aplicando.",
        "Interpreta el resultado como interés, saldo o cuota, sin confundir esos conceptos."
      ],
      "video": "video-risk",
      "videoLabel": "Interés simple y compuesto"
    },
    {
      "id": "c3",
      "number": "03",
      "slide": "06",
      "title": "Interés compuesto",
      "short": "Los intereses capitalizados pasan a formar parte de la base del siguiente período.",
      "body": "En interés compuesto: S=P(1+i)^n; I=S−P. Con S/ 5,000, 3 % mensual, seis meses: monto S/ 5,970.26 e interés S/ 970.26. La diferencia con simple es S/ 70.26 por capitalización.",
      "meaning": "En interés compuesto: S=P(1+i)^n; I=S−P. Con S/ 5,000, 3 % mensual, seis meses: monto S/ 5,970.26 e interés S/ 970.26. La diferencia con simple es S/ 70.26 por capitalización.",
      "example": "En el segundo mes el interés es S/154.50, porque se calcula el 3 % sobre S/5,150.",
      "error": "Distingue método, período y significado financiero antes de operar.",
      "question": "¿Por qué el interés del segundo mes es superior al primero?",
      "options": [
        [
          "Porque el segundo mes calcula intereses sobre S/ 5,150, saldo que ya incluye el rendimiento del primero.",
          true,
          "El saldo previo es S/5,150 y su 3 % genera S/154.50 sin pagos intermedios."
        ],
        [
          "Porque el segundo mes calcula intereses sobre S/ 5,000, pero modifica automáticamente la tasa anunciada.",
          false,
          "La tasa no cambió: lo que cambia es la base de cálculo."
        ],
        [
          "Porque el segundo mes calcula intereses sobre S/ 5,150, descontando una cuota pagada al inicio del período.",
          false,
          "El ejemplo no registra cuotas de amortización ni descuentos de principal."
        ],
        [
          "Porque el segundo mes calcula intereses sobre S/ 5,000 y añade una comisión fija de capitalización.",
          false,
          "La PPT no presenta comisiones; la diferencia nace de capitalizar los intereses."
        ]
      ],
      "correctFeedback": "El saldo previo es S/5,150 y su 3 % genera S/154.50 sin pagos intermedios.",
      "apply": "En el segundo mes el interés es S/154.50, porque se calcula el 3 % sobre S/5,150.",
      "limit": "Las cifras adicionales del simulador son didácticas; no equivalen a una cotización contractual.",
      "route": [
        "Identifica capital, tasa y período con sus unidades.",
        "Selecciona el régimen de interés o capitalización que se está aplicando.",
        "Interpreta el resultado como interés, saldo o cuota, sin confundir esos conceptos."
      ]
    },
    {
      "id": "c4",
      "number": "04",
      "slide": "07",
      "title": "Tasa nominal y efectiva",
      "short": "La frecuencia de capitalización determina el efecto anual de la tasa nominal.",
      "body": "Si j es TNA y m capitalizaciones por año, la tasa periódica es j/m; TEA=(1+j/m)^m−1. Con 6 % nominal anual, capitalización mensual, TEA ≈ 6.1678 %.",
      "meaning": "Si j es TNA y m capitalizaciones por año, la tasa periódica es j/m; TEA=(1+j/m)^m−1. Con 6 % nominal anual, capitalización mensual, TEA ≈ 6.1678 %.",
      "example": "Una tasa nominal del 6 % no equivale automáticamente a una TEA del 6 % cuando existe capitalización mensual.",
      "error": "Distingue método, período y significado financiero antes de operar.",
      "question": "¿Qué interpretación corresponde al ejemplo de 6 % nominal anual con capitalización mensual?",
      "options": [
        [
          "La tasa periódica es 0.5 % mensual y el efecto anual de capitalizarla asciende a aproximadamente 6.17 %.",
          true,
          "TNA/12 produce 0.5 % por mes y la capitalización arroja TEA ≈ 6.1678 %."
        ],
        [
          "La tasa periódica es 6 % mensual y el efecto anual permanece en 6 % porque el enunciado es nominal.",
          false,
          "Confunde porcentaje anual con tasa de cada mes; aumenta indebidamente el resultado."
        ],
        [
          "La tasa periódica es 0.5 % mensual y el efecto anual se calcula sumando doce cuotas de amortización.",
          false,
          "Las cuotas no forman parte del cálculo de TEA del depósito planteado."
        ],
        [
          "La tasa periódica es 6 % trimestral y el efecto anual equivale a dividir el capital entre doce períodos.",
          false,
          "La periodicidad indicada es mensual, no trimestral, y el capital no se reparte así."
        ]
      ],
      "correctFeedback": "TNA/12 produce 0.5 % por mes y la capitalización arroja TEA ≈ 6.1678 %.",
      "apply": "Una tasa nominal del 6 % no equivale automáticamente a una TEA del 6 % cuando existe capitalización mensual.",
      "limit": "Las cifras adicionales del simulador son didácticas; no equivalen a una cotización contractual.",
      "route": [
        "Identifica capital, tasa y período con sus unidades.",
        "Selecciona el régimen de interés o capitalización que se está aplicando.",
        "Interpreta el resultado como interés, saldo o cuota, sin confundir esos conceptos."
      ],
      "video": "video-oac",
      "videoLabel": "Tasa nominal y efectiva"
    },
    {
      "id": "c5",
      "number": "05",
      "slide": "07",
      "title": "Año comercial y conversiones",
      "short": "La tasa efectiva a días se calcula mediante equivalencias con base 360.",
      "body": "En esta sesión se utiliza año comercial de 360 días y meses comerciales de 30 días. Para una TEA dada: i(d)=(1+TEA)^(d/360)−1. La conversión efectiva no consiste en dividir siempre la TEA entre 12.",
      "meaning": "En esta sesión se utiliza año comercial de 360 días y meses comerciales de 30 días. Para una TEA dada: i(d)=(1+TEA)^(d/360)−1. La conversión efectiva no consiste en dividir siempre la TEA entre 12.",
      "example": "Con la TEA obtenida del 6 % nominal, la tasa equivalente a 30 días resulta 0.5 %, manteniendo la convención del ejercicio.",
      "error": "Distingue método, período y significado financiero antes de operar.",
      "question": "¿Cómo corresponde obtener una tasa efectiva para 45 días si la TEA es conocida?",
      "options": [
        [
          "Se eleva uno más la TEA a la potencia cuarenta y cinco entre trescientos sesenta y luego se resta uno.",
          true,
          "Usa equivalencia efectiva: (1+TEA)^(45/360)−1."
        ],
        [
          "Se multiplica la TEA por cuarenta y cinco y se divide entre trescientos sesenta, sin considerar capitalización.",
          false,
          "Esa aproximación lineal no da equivalencia efectiva exacta cuando hay capitalización."
        ],
        [
          "Se divide la TEA entre cuarenta y cinco y luego se multiplica por trescientos sesenta, conservando unidades.",
          false,
          "Invierte numerador y denominador y genera una tasa distinta de la buscada."
        ],
        [
          "Se aplica directamente la TEA completa por cuarenta y cinco días y se añade al capital sin equivalencias.",
          false,
          "Aplica una tasa anual completa a un período de días sin convertirla."
        ]
      ],
      "correctFeedback": "Usa equivalencia efectiva: (1+TEA)^(45/360)−1.",
      "apply": "Con la TEA obtenida del 6 % nominal, la tasa equivalente a 30 días resulta 0.5 %, manteniendo la convención del ejercicio.",
      "limit": "Las cifras adicionales del simulador son didácticas; no equivalen a una cotización contractual.",
      "route": [
        "Identifica capital, tasa y período con sus unidades.",
        "Selecciona el régimen de interés o capitalización que se está aplicando.",
        "Interpreta el resultado como interés, saldo o cuota, sin confundir esos conceptos."
      ]
    },
    {
      "id": "c6",
      "number": "06",
      "slide": "08",
      "title": "Cronograma de pagos",
      "short": "Un cuadro de acumulación no muestra cuotas ni amortización del principal.",
      "body": "La PPT presenta evolución de saldos e intereses, no un cronograma completo de pagos. Un cronograma necesita cuotas, interés, amortización, saldos y fechas. El sistema francés se abordará en laboratorio solo como extensión formativa.",
      "meaning": "La PPT presenta evolución de saldos e intereses, no un cronograma completo de pagos. Un cronograma necesita cuotas, interés, amortización, saldos y fechas. El sistema francés se abordará en laboratorio solo como extensión formativa.",
      "example": "Una deuda cuyo saldo crece por capitalización no es lo mismo que una deuda cuyo saldo disminuye por pago de cuotas.",
      "error": "Distingue método, período y significado financiero antes de operar.",
      "question": "¿Cuál dato permitiría pasar de la tabla de acumulación a un cronograma de cuotas?",
      "options": [
        [
          "Incorporar el calendario de vencimientos, el método de amortización y el detalle de cada cuota programada.",
          true,
          "Para hablar de amortización se necesita conocer cuándo y cómo se paga capital e interés."
        ],
        [
          "Incorporar solamente el monto final acumulado y repetirlo como cuota para todos los períodos del plazo.",
          false,
          "Repetir el saldo acumulado como cuota no identifica amortizaciones ni vencimientos."
        ],
        [
          "Incorporar únicamente los intereses por período y asumir que los pagos ya ocurrieron en cada registro.",
          false,
          "Los intereses registrados no son necesariamente pagos efectivos."
        ],
        [
          "Incorporar exclusivamente la tasa nominal anunciada y suponer que el principal disminuye automáticamente.",
          false,
          "La tasa por sí sola no define cuotas, fechas, método ni amortización."
        ]
      ],
      "correctFeedback": "Para hablar de amortización se necesita conocer cuándo y cómo se paga capital e interés.",
      "apply": "Una deuda cuyo saldo crece por capitalización no es lo mismo que una deuda cuyo saldo disminuye por pago de cuotas.",
      "limit": "Las cifras adicionales del simulador son didácticas; no equivalen a una cotización contractual.",
      "route": [
        "Identifica capital, tasa y período con sus unidades.",
        "Selecciona el régimen de interés o capitalización que se está aplicando.",
        "Interpreta el resultado como interés, saldo o cuota, sin confundir esos conceptos."
      ],
      "video": "video-crono",
      "videoLabel": "Interpretación de cronogramas"
    }
  ],
  "simulator": {
    "caseText": "Una empresa compara alternativas de interés simple y compuesto y una tasa nominal capitalizable mensualmente. Utiliza los importes de la PPT, modifica escenarios y distingue una tabla de acumulación de un cronograma real de cuotas.",
    "facts": [
      "PPT: S/ 5,000 al 3 % mensual durante seis meses, con tablas separadas de interés simple y compuesto.",
      "PPT: depósito de S/ 10,000 con TNA del 6 % y capitalización mensual por un año.",
      "Convención de la sesión: 360 días anuales y 30 por mes comercial.",
      "La PPT no define ni cuotas ni un sistema de amortización; cualquier cronograma francés se añade como ejercicio complementario."
    ],
    "fields": [
      {
        "key": "cobros",
        "label": "Cobros previstos",
        "correct": "Verificar facturas pendientes y fechas probables de ingreso",
        "options": [
          "Verificar facturas pendientes y fechas probables de ingreso",
          "Registrar ventas como efectivo recibido en la fecha de emisión",
          "Mantener el presupuesto sin actualizar retrasos comunicados",
          "Incluir como cobradas las facturas aún en seguimiento"
        ],
        "explain": "Los cobros deben proyectarse de acuerdo con fechas probables y evidencia de pago."
      },
      {
        "key": "pagos",
        "label": "Pagos exigibles",
        "correct": "Ordenar vencimientos según compromisos y fondos disponibles",
        "options": [
          "Ordenar vencimientos según compromisos y fondos disponibles",
          "Liquidar obligaciones por orden alfabético de proveedores",
          "Adelantar todos los pagos sin verificar disponibilidad real",
          "Excluir las obligaciones pactadas hasta que se debiten"
        ],
        "explain": "Las obligaciones exigibles condicionan la caja y requieren priorización sustentada."
      },
      {
        "key": "saldos",
        "label": "Saldos bancarios",
        "correct": "Conciliar movimientos y descontar fondos comprometidos",
        "options": [
          "Conciliar movimientos y descontar fondos comprometidos",
          "Usar el saldo completo sin revisar autorizaciones pendientes",
          "Considerar libres los fondos reservados para obligaciones",
          "Tratar depósitos futuros como saldos ya disponibles"
        ],
        "explain": "El saldo contable o bancario no coincide necesariamente con efectivo libre."
      },
      {
        "key": "financiamiento",
        "label": "Déficit previsto",
        "correct": "Comparar condiciones y plazos antes de usar una línea",
        "options": [
          "Comparar condiciones y plazos antes de usar una línea",
          "Solicitar fondos sin evaluar costos ni vencimientos pactados",
          "Suponer que todo financiamiento corrige la causa del faltante",
          "Aceptar el primer crédito sin revisar pagos ya comprometidos"
        ],
        "explain": "Una línea puede cubrir brechas temporales, pero exige evaluación de condiciones."
      },
      {
        "key": "control",
        "label": "Reporte diario",
        "correct": "Actualizar proyección con movimientos confirmados y alertas",
        "options": [
          "Actualizar proyección con movimientos confirmados y alertas",
          "Conservar el reporte de ayer aunque cambien fechas de pago",
          "Tomar decisiones sin conciliar información entre áreas",
          "Omitir riesgos financieros cuando los saldos parecen altos"
        ],
        "explain": "El control diario permite reaccionar ante cambios y verificar decisiones."
      }
    ],
    "claims": [
      {
        "label": "La venta se registró hoy; el cliente informó que abonará el próximo jueves.",
        "correct": "Revisar y ajustar antes de decidir",
        "explain": "El cobro debe reconocerse en la fecha probable de disponibilidad, no en la venta."
      },
      {
        "label": "El banco informó fondos recibidos y la conciliación bancaria los confirmó.",
        "correct": "Mantener en la proyección",
        "explain": "Un ingreso confirmado puede incluirse si está disponible para las operaciones."
      },
      {
        "label": "Se observó saldo positivo, pero faltan identificar los pagos ya autorizados.",
        "correct": "Revisar y ajustar antes de decidir",
        "explain": "Aún no es posible declarar ese saldo completamente libre."
      },
      {
        "label": "Se actualizó el calendario con los vencimientos contractuales informados.",
        "correct": "Mantener en la proyección",
        "explain": "Una actualización respaldada en vencimientos mejora la previsión de pagos."
      },
      {
        "label": "El proveedor ofrece descuento, sin datos de liquidez ni condiciones completas.",
        "correct": "Revisar y ajustar antes de decidir",
        "explain": "Sin condiciones y saldo libre no se puede asegurar que convenga adelantar el pago."
      }
    ],
    "editorSections": [
      {
        "heading": "1. Diagnóstico de disponibilidad",
        "paragraph": "Registrar saldos bancarios conciliados; identificar reservas y obligaciones ya comprometidas. Distinguir saldo visible de efectivo libre antes de proponer pagos."
      },
      {
        "heading": "2. Previsión de cobros",
        "paragraph": "Listar facturas pendientes, responsables, fechas previstas y confirmaciones. Ajustar la previsión cuando se comuniquen posibles retrasos."
      },
      {
        "heading": "3. Calendario de pagos",
        "paragraph": "Ordenar obligaciones exigibles según fecha, prioridad, contratos y disponibilidad. Valorar descuentos anticipados únicamente después de revisar el efecto sobre la caja."
      },
      {
        "heading": "4. Flujo de caja de corto plazo",
        "paragraph": "Contrastar saldo de inicio, cobros previstos y pagos programados, estimar cierres diarios y señalar cuándo aparece una necesidad temporal de efectivo."
      },
      {
        "heading": "5. Opciones y riesgos",
        "paragraph": "Comparar plazos y condiciones de líneas de crédito, préstamos y otras alternativas pertinentes. Identificar riesgo cambiario, de tasas y de crédito según la operación."
      },
      {
        "heading": "6. Seguimiento y control",
        "paragraph": "Registrar decisiones, responsables, fechas y alertas. Conciliar los movimientos, actualizar el reporte y comprobar los efectos reales de las medidas tomadas."
      }
    ],
    "scenarios": [
      {
        "label": "Reprogramar un cobro comunicado como tardío",
        "good": true,
        "why": "Mantiene fechas realistas y permite anticipar una brecha de caja.",
        "result": "El calendario identifica el posible déficit antes del vencimiento; requiere confirmar al cliente."
      },
      {
        "label": "Mantener el ingreso en la fecha antigua sin validarlo",
        "good": false,
        "why": "Oculta un retraso probable y puede aparentar liquidez inexistente.",
        "result": "Aumenta el riesgo de autorizar pagos sin dinero disponible."
      },
      {
        "label": "Adelantar todos los pagos para asegurar descuentos",
        "good": false,
        "why": "Los descuentos pueden no compensar el consumo de efectivo exigible.",
        "result": "Podría aparecer un déficit por desatender otros vencimientos."
      },
      {
        "label": "Tomar financiamiento sin evaluar costos y plazos",
        "good": false,
        "why": "Una solución sin condiciones verificadas añade obligaciones.",
        "result": "Puede trasladar la tensión de caja a períodos posteriores."
      }
    ]
  },
  "teams": {},
  "quiz": [
    {
      "q": "Una entidad paga intereses por depósitos y cobra por créditos. ¿Qué tasas corresponden?",
      "o": [
        [
          "La entidad cobra tasa activa por préstamos y reconoce tasa pasiva cuando remunera depósitos captados.",
          true,
          "Activo significa colocación; pasivo corresponde a captación desde la perspectiva de la entidad."
        ],
        [
          "La entidad cobra tasa pasiva por préstamos y reconoce tasa activa cuando remunera depósitos captados.",
          false,
          "Intercambia las denominaciones de las operaciones de colocación y captación."
        ],
        [
          "La entidad utiliza la tasa activa solo en ahorros y reserva la tasa pasiva para créditos otorgados.",
          false,
          "Reduce los significados a productos inversos y no respeta la perspectiva bancaria."
        ],
        [
          "La entidad considera activas ambas tasas cuando los recursos captados se destinan luego a préstamos.",
          false,
          "Confunde el origen y el uso de los recursos: la clasificación es por naturaleza de operación."
        ]
      ],
      "correct": "Activo significa colocación; pasivo corresponde a captación desde la perspectiva de la entidad.",
      "wrong": "Comprueba el régimen y el significado del resultado antes de decidir.",
      "apply": "Interpreta la tasa, el plazo y la base de cálculo, separando interés acumulado de pago efectivamente pactado.",
      "limit": "Esta simulación omite comisiones, seguros y condiciones contractuales reales; el sistema francés es una ampliación.",
      "route": [
        "Identifica los valores y las unidades que ofrece el caso.",
        "Selecciona la fórmula consistente con el régimen de intereses.",
        "Comprueba el valor y explica qué representa el resultado."
      ]
    },
    {
      "q": "Para S/ 5,000 al 3 % simple mensual por seis meses, ¿cuál es el interés total?",
      "o": [
        [
          "S/ 900.00, calculado sobre el mismo principal en cada uno de los seis períodos mensuales.",
          true,
          "I=5000×0.03×6=S/900; no confundas interés con monto final."
        ],
        [
          "S/ 970.26, porque los intereses anteriores forman parte de la base de los siguientes períodos.",
          false,
          "S/970.26 corresponde al interés compuesto, no al simple."
        ],
        [
          "S/ 150.00, porque el interés del primer mes representa por sí solo el total del semestre.",
          false,
          "S/150 es un interés mensual, no el acumulado de seis meses."
        ],
        [
          "S/ 5,900.00, porque el monto final del ejercicio equivale al interés acumulado de seis meses.",
          false,
          "S/5900 incluye el principal y por tanto no representa solo el interés."
        ]
      ],
      "correct": "I=5000×0.03×6=S/900; no confundas interés con monto final.",
      "wrong": "Comprueba el régimen y el significado del resultado antes de decidir.",
      "apply": "Interpreta la tasa, el plazo y la base de cálculo, separando interés acumulado de pago efectivamente pactado.",
      "limit": "Esta simulación omite comisiones, seguros y condiciones contractuales reales; el sistema francés es una ampliación.",
      "route": [
        "Identifica los valores y las unidades que ofrece el caso.",
        "Selecciona la fórmula consistente con el régimen de intereses.",
        "Comprueba el valor y explica qué representa el resultado."
      ]
    },
    {
      "q": "El interés compuesto al 3 % mensual durante seis meses, para S/ 5,000, asciende a:",
      "o": [
        [
          "S/ 970.26, porque cada período incorpora los intereses al saldo que sigue generando rendimientos.",
          true,
          "Interés=5000((1.03)^6−1)=970.26; monto=5970.26."
        ],
        [
          "S/ 900.00, porque se mantiene constante el principal de S/ 5,000 durante los seis meses.",
          false,
          "Es el resultado de interés simple bajo la misma tasa."
        ],
        [
          "S/ 5,970.26, porque el total al final del semestre representa únicamente el interés acumulado.",
          false,
          "Confunde monto final (capital+interés) con interés."
        ],
        [
          "S/ 150.00, porque la cuota mensual representa el único interés aplicable a todo el período.",
          false,
          "Representa solo el primer interés, no la capitalización semestral."
        ]
      ],
      "correct": "Interés=5000((1.03)^6−1)=970.26; monto=5970.26.",
      "wrong": "Comprueba el régimen y el significado del resultado antes de decidir.",
      "apply": "Interpreta la tasa, el plazo y la base de cálculo, separando interés acumulado de pago efectivamente pactado.",
      "limit": "Esta simulación omite comisiones, seguros y condiciones contractuales reales; el sistema francés es una ampliación.",
      "route": [
        "Identifica los valores y las unidades que ofrece el caso.",
        "Selecciona la fórmula consistente con el régimen de intereses.",
        "Comprueba el valor y explica qué representa el resultado."
      ]
    },
    {
      "q": "Si la tasa y el plazo no cambian, ¿por qué difieren S/ 5,900 y S/ 5,970.26?",
      "o": [
        [
          "Porque el segundo mes calcula intereses sobre S/ 5,150, saldo que ya incluye el rendimiento del primero.",
          true,
          "El saldo previo es S/5,150 y su 3 % genera S/154.50 sin pagos intermedios."
        ],
        [
          "Porque el segundo mes calcula intereses sobre S/ 5,000, pero modifica automáticamente la tasa anunciada.",
          false,
          "La tasa no cambió: lo que cambia es la base de cálculo."
        ],
        [
          "Porque el segundo mes calcula intereses sobre S/ 5,150, descontando una cuota pagada al inicio del período.",
          false,
          "El ejemplo no registra cuotas de amortización ni descuentos de principal."
        ],
        [
          "Porque el segundo mes calcula intereses sobre S/ 5,000 y añade una comisión fija de capitalización.",
          false,
          "La PPT no presenta comisiones; la diferencia nace de capitalizar los intereses."
        ]
      ],
      "correct": "El saldo previo es S/5,150 y su 3 % genera S/154.50 sin pagos intermedios.",
      "wrong": "Comprueba el régimen y el significado del resultado antes de decidir.",
      "apply": "Interpreta la tasa, el plazo y la base de cálculo, separando interés acumulado de pago efectivamente pactado.",
      "limit": "Esta simulación omite comisiones, seguros y condiciones contractuales reales; el sistema francés es una ampliación.",
      "route": [
        "Identifica los valores y las unidades que ofrece el caso.",
        "Selecciona la fórmula consistente con el régimen de intereses.",
        "Comprueba el valor y explica qué representa el resultado."
      ]
    },
    {
      "q": "Una TNA de 6 % con capitalización mensual equivale a una TEA aproximada de:",
      "o": [
        [
          "6.1678 %, al capitalizar doce veces una tasa periódica nominal de 0.5 % mensual.",
          true,
          "(1+0.06/12)^12−1=6.1678 %."
        ],
        [
          "6.0000 %, al mantener la tasa nominal anual sin aplicar capitalización a los meses.",
          false,
          "Ese sería el nominal, no la tasa efectiva capitalizada."
        ],
        [
          "0.5000 %, al utilizar únicamente la tasa del primer período como tasa efectiva del año.",
          false,
          "Es la tasa mensual, no su equivalente anual."
        ],
        [
          "72.0000 %, al aplicar la tasa nominal anual a cada uno de los doce meses.",
          false,
          "Multiplica incorrectamente una tasa anual por doce."
        ]
      ],
      "correct": "(1+0.06/12)^12−1=6.1678 %.",
      "wrong": "Comprueba el régimen y el significado del resultado antes de decidir.",
      "apply": "Interpreta la tasa, el plazo y la base de cálculo, separando interés acumulado de pago efectivamente pactado.",
      "limit": "Esta simulación omite comisiones, seguros y condiciones contractuales reales; el sistema francés es una ampliación.",
      "route": [
        "Identifica los valores y las unidades que ofrece el caso.",
        "Selecciona la fórmula consistente con el régimen de intereses.",
        "Comprueba el valor y explica qué representa el resultado."
      ]
    },
    {
      "q": "Para el ejercicio, ¿cuántos días se emplean como año comercial?",
      "o": [
        [
          "360 días, con meses comerciales de 30 días cuando se utilizan períodos mensuales convencionales.",
          true,
          "La convención indicada del curso es 30×12=360."
        ],
        [
          "365 días, aplicando meses fijos de 30 días aunque el año no cierre en doce períodos iguales.",
          false,
          "Es una base civil distinta de la seleccionada."
        ],
        [
          "366 días, ajustando todos los meses del ejercicio a plazos de treinta días comerciales.",
          false,
          "Un año bisiesto no es la base comercial del curso."
        ],
        [
          "300 días, considerando diez meses de treinta días para los ejercicios de capitalización anual.",
          false,
          "El ejercicio anual comprende doce meses comerciales."
        ]
      ],
      "correct": "La convención indicada del curso es 30×12=360.",
      "wrong": "Comprueba el régimen y el significado del resultado antes de decidir.",
      "apply": "Interpreta la tasa, el plazo y la base de cálculo, separando interés acumulado de pago efectivamente pactado.",
      "limit": "Esta simulación omite comisiones, seguros y condiciones contractuales reales; el sistema francés es una ampliación.",
      "route": [
        "Identifica los valores y las unidades que ofrece el caso.",
        "Selecciona la fórmula consistente con el régimen de intereses.",
        "Comprueba el valor y explica qué representa el resultado."
      ]
    },
    {
      "q": "¿Qué fórmula convierte una TEA en tasa efectiva para d días comerciales?",
      "o": [
        [
          "i(d) = (1 + TEA)^(d / 360) − 1, respetando la equivalencia efectiva del período.",
          true,
          "La potencia reproduce el efecto compuesto equivalente."
        ],
        [
          "i(d) = TEA × (d / 360), suponiendo que cualquier tasa efectiva se transforma linealmente.",
          false,
          "Es una aproximación lineal, no equivalencia efectiva exacta."
        ],
        [
          "i(d) = (1 + TEA)^(360 / d) − 1, invirtiendo el exponente de equivalencia.",
          false,
          "Invierte el cociente temporal."
        ],
        [
          "i(d) = TEA + (360 / d), mezclando la tasa anual con el número de días.",
          false,
          "Mezcla magnitudes incompatibles."
        ]
      ],
      "correct": "La potencia reproduce el efecto compuesto equivalente.",
      "wrong": "Comprueba el régimen y el significado del resultado antes de decidir.",
      "apply": "Interpreta la tasa, el plazo y la base de cálculo, separando interés acumulado de pago efectivamente pactado.",
      "limit": "Esta simulación omite comisiones, seguros y condiciones contractuales reales; el sistema francés es una ampliación.",
      "route": [
        "Identifica los valores y las unidades que ofrece el caso.",
        "Selecciona la fórmula consistente con el régimen de intereses.",
        "Comprueba el valor y explica qué representa el resultado."
      ]
    },
    {
      "q": "¿Cuál afirmación sobre las tablas de las diapositivas 5 y 6 es correcta?",
      "o": [
        [
          "Incorporar el calendario de vencimientos, el método de amortización y el detalle de cada cuota programada.",
          true,
          "Para hablar de amortización se necesita conocer cuándo y cómo se paga capital e interés."
        ],
        [
          "Incorporar solamente el monto final acumulado y repetirlo como cuota para todos los períodos del plazo.",
          false,
          "Repetir el saldo acumulado como cuota no identifica amortizaciones ni vencimientos."
        ],
        [
          "Incorporar únicamente los intereses por período y asumir que los pagos ya ocurrieron en cada registro.",
          false,
          "Los intereses registrados no son necesariamente pagos efectivos."
        ],
        [
          "Incorporar exclusivamente la tasa nominal anunciada y suponer que el principal disminuye automáticamente.",
          false,
          "La tasa por sí sola no define cuotas, fechas, método ni amortización."
        ]
      ],
      "correct": "Para hablar de amortización se necesita conocer cuándo y cómo se paga capital e interés.",
      "wrong": "Comprueba el régimen y el significado del resultado antes de decidir.",
      "apply": "Interpreta la tasa, el plazo y la base de cálculo, separando interés acumulado de pago efectivamente pactado.",
      "limit": "Esta simulación omite comisiones, seguros y condiciones contractuales reales; el sistema francés es una ampliación.",
      "route": [
        "Identifica los valores y las unidades que ofrece el caso.",
        "Selecciona la fórmula consistente con el régimen de intereses.",
        "Comprueba el valor y explica qué representa el resultado."
      ]
    },
    {
      "q": "En interés compuesto, ¿qué tasa se emplea para calcular el segundo mes del ejemplo?",
      "o": [
        [
          "3 % sobre S/ 5,150, porque el saldo ya integra los S/ 150 generados durante el primer mes.",
          true,
          "El segundo interés es 154.50; 3 % de 5150."
        ],
        [
          "3 % sobre S/ 5,000, porque el método compuesto siempre mantiene inalterado el saldo inicial.",
          false,
          "Esa base corresponde a interés simple."
        ],
        [
          "6 % sobre S/ 5,000, porque la tasa del segundo mes se duplica automáticamente por capitalización.",
          false,
          "Capitalización no modifica automáticamente la tasa."
        ],
        [
          "3 % sobre S/ 4,850, porque se supone una cuota de S/ 150 pagada al final del primer mes.",
          false,
          "El ejercicio no incluye pagos ni amortizaciones."
        ]
      ],
      "correct": "El segundo interés es 154.50; 3 % de 5150.",
      "wrong": "Comprueba el régimen y el significado del resultado antes de decidir.",
      "apply": "Interpreta la tasa, el plazo y la base de cálculo, separando interés acumulado de pago efectivamente pactado.",
      "limit": "Esta simulación omite comisiones, seguros y condiciones contractuales reales; el sistema francés es una ampliación.",
      "route": [
        "Identifica los valores y las unidades que ofrece el caso.",
        "Selecciona la fórmula consistente con el régimen de intereses.",
        "Comprueba el valor y explica qué representa el resultado."
      ]
    },
    {
      "q": "¿Cuál es la interpretación correcta del margen entre tasas activa y pasiva?",
      "o": [
        [
          "Es una diferencia de intermediación que puede cubrir gastos y riesgos, pero no representa utilidad neta directa.",
          true,
          "El margen no es igual a utilidad neta, pues pueden existir costos y riesgos."
        ],
        [
          "Es una utilidad neta inmediata porque no existen gastos administrativos asociados a las operaciones del banco.",
          false,
          "Desconoce gastos y costos de intermediación."
        ],
        [
          "Es una tasa de interés adicional que el depositante debe pagar cada mes por mantener sus saldos.",
          false,
          "El ahorrista no paga necesariamente ese margen como cargo."
        ],
        [
          "Es una comisión independiente de las tasas pactadas que se aplica automáticamente a todos los préstamos.",
          false,
          "No es una comisión fija ajena a las tasas."
        ]
      ],
      "correct": "El margen no es igual a utilidad neta, pues pueden existir costos y riesgos.",
      "wrong": "Comprueba el régimen y el significado del resultado antes de decidir.",
      "apply": "Interpreta la tasa, el plazo y la base de cálculo, separando interés acumulado de pago efectivamente pactado.",
      "limit": "Esta simulación omite comisiones, seguros y condiciones contractuales reales; el sistema francés es una ampliación.",
      "route": [
        "Identifica los valores y las unidades que ofrece el caso.",
        "Selecciona la fórmula consistente con el régimen de intereses.",
        "Comprueba el valor y explica qué representa el resultado."
      ]
    },
    {
      "q": "Si se desea construir un cronograma de cuotas, ¿cuál información debe solicitarse?",
      "o": [
        [
          "Incorporar el calendario de vencimientos, el método de amortización y el detalle de cada cuota programada.",
          true,
          "Para hablar de amortización se necesita conocer cuándo y cómo se paga capital e interés."
        ],
        [
          "Incorporar solamente el monto final acumulado y repetirlo como cuota para todos los períodos del plazo.",
          false,
          "Repetir el saldo acumulado como cuota no identifica amortizaciones ni vencimientos."
        ],
        [
          "Incorporar únicamente los intereses por período y asumir que los pagos ya ocurrieron en cada registro.",
          false,
          "Los intereses registrados no son necesariamente pagos efectivos."
        ],
        [
          "Incorporar exclusivamente la tasa nominal anunciada y suponer que el principal disminuye automáticamente.",
          false,
          "La tasa por sí sola no define cuotas, fechas, método ni amortización."
        ]
      ],
      "correct": "Para hablar de amortización se necesita conocer cuándo y cómo se paga capital e interés.",
      "wrong": "Comprueba el régimen y el significado del resultado antes de decidir.",
      "apply": "Interpreta la tasa, el plazo y la base de cálculo, separando interés acumulado de pago efectivamente pactado.",
      "limit": "Esta simulación omite comisiones, seguros y condiciones contractuales reales; el sistema francés es una ampliación.",
      "route": [
        "Identifica los valores y las unidades que ofrece el caso.",
        "Selecciona la fórmula consistente con el régimen de intereses.",
        "Comprueba el valor y explica qué representa el resultado."
      ]
    },
    {
      "q": "Una empresa modifica el plazo de seis a nueve meses en interés simple. ¿Qué debe esperar?",
      "o": [
        [
          "Un aumento proporcional del interés acumulado, si se conserva el mismo principal y la tasa periódica.",
          true,
          "I=Pin, por lo que n mayor aumenta I en simple."
        ],
        [
          "Una disminución proporcional del interés acumulado, si se conserva el mismo principal y la tasa periódica.",
          false,
          "El interés no disminuye al aumentar n con P e i constantes."
        ],
        [
          "La misma cantidad de intereses, porque ampliar el plazo no modifica la base mensual del cálculo.",
          false,
          "Mantener el interés por mes no implica mantener el total."
        ],
        [
          "Un aumento automático de la tasa mensual, aunque la entidad no haya cambiado la condición pactada.",
          false,
          "La tasa no aumenta automáticamente por ampliar el plazo."
        ]
      ],
      "correct": "I=Pin, por lo que n mayor aumenta I en simple.",
      "wrong": "Comprueba el régimen y el significado del resultado antes de decidir.",
      "apply": "Interpreta la tasa, el plazo y la base de cálculo, separando interés acumulado de pago efectivamente pactado.",
      "limit": "Esta simulación omite comisiones, seguros y condiciones contractuales reales; el sistema francés es una ampliación.",
      "route": [
        "Identifica los valores y las unidades que ofrece el caso.",
        "Selecciona la fórmula consistente con el régimen de intereses.",
        "Comprueba el valor y explica qué representa el resultado."
      ]
    }
  ],
  "resources": [
    {
      "id": "video-main",
      "title": "Video principal · Tasas y cronogramas",
      "desc": "Recorrido de conceptos y aplicaciones financieras.",
      "type": "VIDEO PRINCIPAL",
      "thumb": "assets/thumbs/video-principal.jpg",
      "action": "Reproducir"
    },
    {
      "id": "video-risk",
      "title": "Microvideo · Interés simple y compuesto",
      "desc": "Por qué el mismo principal produce intereses diferentes.",
      "type": "MICROVIDEO 1",
      "thumb": "assets/thumbs/video-riesgo.jpg",
      "action": "Reproducir"
    },
    {
      "id": "video-oac",
      "title": "Microvideo · Nominal y efectiva",
      "desc": "Conversión de TNA a tasa efectiva anual.",
      "type": "MICROVIDEO 2",
      "thumb": "assets/thumbs/video-oac.jpg",
      "action": "Reproducir"
    },
    {
      "id": "video-crono",
      "title": "Microvideo · Leer cronogramas",
      "desc": "Distingue interés acumulado, cuota y amortización.",
      "type": "MICROVIDEO 3",
      "thumb": "assets/thumbs/video-crono.jpg",
      "action": "Reproducir"
    },
    {
      "id": "audio",
      "title": "Podcast completo · El costo oculto del interés compuesto",
      "desc": "Audio íntegro; fragmentos de estudio repartidos en Conceptos y Laboratorio.",
      "type": "PODCAST",
      "thumb": "assets/thumbs/audio.jpg",
      "action": "Escuchar"
    },
    {
      "id": "infographic",
      "title": "Infografía · Conversión de tasas y análisis",
      "desc": "Comparativo visual de simple, compuesto, nominal, efectivo y lectura de cronogramas.",
      "type": "INFOGRAFÍA",
      "thumb": "assets/thumbs/infografia.jpg",
      "action": "Ampliar"
    },
    {
      "id": "ppt",
      "title": "PPT original · Sesión 2",
      "desc": "Nueve diapositivas originales con visor de la V5 aprobada.",
      "type": "PRESENTACIÓN",
      "thumb": "assets/thumbs/ppt.jpg",
      "action": "Abrir PPT"
    },
    {
      "id": "pdf",
      "title": "Artículo de lectura y aplicación · Sesión 2",
      "desc": "Material complementario de interpretación y cálculos.",
      "type": "ARTÍCULO",
      "thumb": "assets/thumbs/pdf.jpg",
      "action": "Abrir artículo"
    },
    {
      "id": "excel",
      "title": "Excel formulado · Laboratorio de Tasas",
      "desc": "Entradas editables, cálculos y escenarios, tasa nominal/efectiva y cronograma de amortización.",
      "type": "EXCEL",
      "thumb": "assets/thumbs/excel.jpg",
      "action": "Descargar Excel"
    }
  ],
  "glossary": {
    "Liquidez": {
      "name": "Liquidez",
      "meaning": "Disponibilidad de fondos para atender obligaciones en el momento requerido.",
      "case": "Una empresa debe atender pagos con dinero efectivamente disponible.",
      "decision": "Se observa en saldos y vencimientos.",
      "risk": "No debe confundirse con utilidad registrada."
    },
    "Flujo de efectivo": {
      "name": "Flujo de efectivo",
      "meaning": "Movimiento de entradas y salidas de dinero durante un período.",
      "case": "Incluye las fechas en que se esperan ingresos y desembolsos.",
      "decision": "Se utiliza para la previsión operativa.",
      "risk": "Un movimiento previsto puede no haberse ejecutado."
    },
    "Presupuesto de tesorería": {
      "name": "Presupuesto de tesorería",
      "meaning": "Previsión organizada de cobros y pagos para un período.",
      "case": "Ordena la información de una semana empresarial.",
      "decision": "Permite contrastar la previsión con la ejecución.",
      "risk": "Puede requerir ajustes ante nuevas fechas."
    },
    "DSO": {
      "name": "DSO",
      "meaning": "Indicador relacionado con los días promedio de cobro a clientes.",
      "case": "Se calcula a partir de registros comparables de cobranza.",
      "decision": "Ayuda a estudiar el comportamiento de los cobros.",
      "risk": "No prueba cambios sin información verificable."
    },
    "TMS": {
      "name": "TMS",
      "meaning": "Sistema de gestión de tesorería que apoya el control financiero.",
      "case": "Centraliza datos y apoya el seguimiento de operaciones.",
      "decision": "Facilita la información y reportes de tesorería.",
      "risk": "No reemplaza validación de datos ni controles."
    }
  }
};
window.FINANCIAL_GLOSSARY = {
  "Tasa activa": {
    "name": "Tasa activa",
    "meaning": "Tasa asociada a recursos prestados o colocados por una entidad financiera.",
    "case": "Intereses de un préstamo a clientes.",
    "decision": "Se revisa al comparar el costo de financiarse.",
    "risk": "No confundir con tasa pasiva."
  },
  "Tasa pasiva": {
    "name": "Tasa pasiva",
    "meaning": "Tasa asociada a recursos captados y remunerados por una entidad financiera.",
    "case": "Intereses de una cuenta de depósito.",
    "decision": "Se considera al evaluar captaciones.",
    "risk": "No corresponde a crédito otorgado."
  },
  "Interés simple": {
    "name": "Interés simple",
    "meaning": "Interés calculado cada período sobre el capital original.",
    "case": "S/ 5,000 al 3 % mensual por 6 meses: interés S/ 900.",
    "decision": "Identificar principal, tasa y plazo.",
    "risk": "No capitalizar intereses cuando la tasa es simple."
  },
  "Interés compuesto": {
    "name": "Interés compuesto",
    "meaning": "Interés calculado sobre el saldo que incorpora intereses anteriores.",
    "case": "Monto final aproximado S/ 5,970.26.",
    "decision": "Controlar la capitalización.",
    "risk": "No confundir saldo acumulado con cuota pagada."
  },
  "TEA": {
    "name": "TEA",
    "meaning": "Tasa efectiva anual, refleja capitalización durante un año.",
    "case": "TNA 6 % capitalizable cada mes produce TEA ≈ 6.1678 %.",
    "decision": "Comparar tasas en el mismo período.",
    "risk": "No tratar TNA como TEA."
  },
  "TCEA": {
    "name": "Tasa de Costo Efectivo Anual (TCEA)",
    "meaning": "Expresa el costo efectivo anual total de un crédito, considerando intereses y los cargos aplicables, como comisiones, gastos y seguros exigidos por la operación.",
    "case": "Dos préstamos con una misma tasa de interés pueden tener diferentes costos totales cuando incluyen cargos distintos.",
    "decision": "Sirve para comparar el costo global de ofertas crediticias, considerando las condiciones efectivamente aplicables.",
    "risk": "No confundirla con la TEA, que por sí sola no incorpora necesariamente los demás cargos del crédito."
  },
  "Cronograma": {
    "name": "Cronograma",
    "meaning": "Tabla de cuotas y distribución entre interés, amortización y saldo.",
    "case": "En el laboratorio se añade un ejemplo francés complementario.",
    "decision": "Pedir método, número de cuotas, fechas y condiciones.",
    "risk": "No confundir con un cuadro de acumulación de intereses."
  }
};
