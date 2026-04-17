const STORE_DATA = [
    { 
        id: "inositol", 
        name: "Mio-Inositol (Nutricost)", 
        price: 15950, 
        cat: "Salud Metabólica", 
        img: "images/Myo y D-Chiro Inositol-Front.jpg", 
        imgBack: "images/Myo-Y-D-ChiroInositolBack.jpg",
        fullDesc: "Este producto de **Nutricost** es una fórmula diseñada para restaurar el equilibrio metabólico y hormonal, utilizando la proporción específica que el cuerpo mantiene de forma natural. ### ¿Por qué elegir este y no otro? * **Ratio Clínico 40:1:** Contiene la proporción exacta de Myo-Inositol y D-Chiro-Inositol demostrado como la más efectiva. * **Segundo Mensajero de Insulina:** Ayuda a que las células abran sus puertas a la glucosa de manera eficiente. * **Pureza Nutricost:** Fabricado en instalaciones registradas ante la FDA, libre de OGM y gluten.",
        features: ["Ratio 40:1 Natural", "Soporte SOP", "Mensajero Insulina"]
    },
    { 
        id: "curcumin-meriva", 
        name: "Curcumina Meriva (Fitosoma)", 
        price: 34450, 
        cat: "Intervención Clínica", 
        img: "images/Best Doctors, Curcumin PhytosomeFront.jpg", 
        imgBack: "images/Best Doctors, Curcumin PhytosomeBack.jpg",
        fullDesc: "Tecnología Meriva® para una absorción 29 veces superior. Sin piperina irritante y con estabilidad máxima para cruzar la barrera hematoencefálica.",
        features: ["Tecnología Meriva®", "Absorción 29x", "Sin Piperina"]
    },
    { 
        id: "berberine-thorne", 
        name: "Berberina 1200mg (Pura Thorne)", 
        price: 26450, 
        cat: "Control Glucémico", 
        img: "images/Berberine ThorneFront.jpg", 
        imgBack: "images/Berberine ThorneBack.jpg",
        fullDesc: "Estándar de oro con tecnología Berbevis®. Acción dual (HCl + Fitosoma) para estabilidad de glucosa durante todo el día.",
        features: ["Tecnología Berbevis®", "Control Glucémico", "Calidad Thorne"]
    },
    { 
        id: "omega-micro", 
        name: "Omega-3 Triple Strength (r-TG)", 
        price: 26450, 
        cat: "Neuro-Protección", 
        img: "images/Microingredients, Omega 3Front.jpg", 
        imgBack: "images/Microingredients, Omega 3Back.jpg",
        fullDesc: "Dosis de combate de 2,290mg con relación EPA/DHA 1200/900. Especialmente diseñado para salud visual y cognitiva bajo fatiga de pantallas.",
        features: ["Relación 1200/900", "Forma r-TG", "Salud Visual"]
    },
    { 
        id: "lactobif", 
        name: "LactoBif 65 Probiotics", 
        price: 26450, 
        cat: "Salud Digestiva", 
        img: "images/California Gold, LactoBif 65Front.jpg", 
        imgBack: "images/California Gold, LactoBif 65Back.jpg",
        fullDesc: "65 billones de UFC y 20 cepas activas. Sellado en doble lámina para estabilidad total en clima tropical.",
        features: ["65 Billones UFC", "20 Cepas Activas", "Doble Sellado"]
    },
    { 
        id: "theracurmin", 
        name: "Theracurmin HP (Double Strength)", 
        price: 34450, 
        cat: "Soporte Cardiovascular", 
        img: "images/Natural Factor, TheracurminFront.jpg", 
        imgBack: "images/Natural Factor, TheracurminBack.jpg",
        fullDesc: "Tecnología de dispersión coloidal para una absorción 27 veces mayor. Máximo impacto biológico con dosis mínima.",
        features: ["Absorción 27x", "Dispersión Coloidal", "Grado HP"]
    },
    { 
        id: "astaxanthin", 
        name: "Astaxantina Master 12mg", 
        price: 14450, 
        cat: "Antioxidante Maestro", 
        img: "images/Life Extension, AxtansanthinFront.jpg", 
        imgBack: "images/Life Extension, Axtansanthin.Back.jpg",
        fullDesc: "Matriz de fosfolípidos para protección celular 6000x superior a la Vitamina C. Cruza la barrera hemato-retiniana.",
        features: ["Protección 6000x", "Salud Retiniana", "Antioxidante Maestro"]
    },
    { 
        id: "memfood", 
        name: "MEM Food Cognitive Stack", 
        price: 42450, 
        cat: "Salud Cerebral", 
        img: "images/California Gold, MEMFood,Front.jpg", 
        imgBack: "images/California Gold, MEMFood,Back.jpg",
        imgTech: "images/California Gold, MEMFood,Tecnical.jpg",
        fullDesc: "Stack nootrópico con L-Serina (4.2g), Melena de León y PQQ. El hardware biológico para la regeneración neuronal.",
        features: ["4.2g L-Serina", "Melena de León", "Regeneración Neuronal"]
    },
    { 
        id: "creatine", 
        name: "Creatina Creapure® Pure", 
        price: 19950, 
        cat: "Energía/Cognición", 
        img: "images/California Gold Sport; creatine Monohidrate. Front.jpg", 
        imgBack: "images/California Gold Sport; creatine Monohidrate. Back.jpg",
        imgTech: "images/California Gold Sport; creatine Monohidrate. Tecnical.jpg",
        fullDesc: "Sello Creapure® alemán de 99.9% pureza. Energía ATP para el pensamiento de alta demanda y recuperación muscular.",
        features: ["Sello Creapure®", "99.9% Pureza", "Energía ATP"]
    },
    { 
        id: "pqq", 
        name: "BioPQQ® 20mg Mitocondrial", 
        price: 19450, 
        cat: "Salud Mitocondrial", 
        img: "images/Doctors Best, PQQ. Front.jpg", 
        imgBack: "images/Doctors Best, PQQ. Back.jpg",
        fullDesc: "Estimula la biogénesis mitocondrial (nuevos motores celulares). La única patente natural fermentada del mercado.",
        features: ["Biogénesis Mitocondrial", "Patente BioPQQ®", "Energía Celular"]
    },
    { 
        id: "nac", 
        name: "NAC 600mg (Precursor Glutatión)", 
        price: 19950, 
        cat: "Detoxificación", 
        img: "images/NOW, NAC 600mg. Front.jpg", 
        imgBack: "images/NOW, NAC 600mg. Back.jpg",
        fullDesc: "Sinergia con Selenio y Molibdeno para el ciclo del glutatión. Detox hepático y protección pulmonar profunda.",
        features: ["Precursor Glutatión", "Detox Hepático", "Soporte Pulmonar"]
    },
    { 
        id: "ucii", 
        name: "Advanced UC-II Articular", 
        price: 22950, 
        cat: "Regeneración", 
        img: "images/NOW; Advance UC-II. Front.jpg", 
        imgBack: "images/NOW; Advance UC-II. Back.jpg",
        fullDesc: "Colágeno no desnaturalizado que entrena al sistema inmune para detener la degradación del cartílago propio.",
        features: ["Colágeno UC-II", "Entrenamiento Inmune", "Confort Articular"]
    },
    { 
        id: "berberine-lipomicel", 
        name: "Berberine LipoMicel Matrix", 
        price: 26450, 
        cat: "Metabólico", 
        img: "images/Natural Factor, Berberine LipoMicel. Front.jpg", 
        imgBack: "images/Natural Factor, Berberine LipoMicel. Back.jpg",
        fullDesc: "Tecnología micelar para absorción superior sin irritación. Biohacking metabólico accesible y potente.",
        features: ["Tecnología Micelar", "Biohacking Metabólico", "Sin Irritación"]
    },
    { 
        id: "omega-sr", 
        name: "Omega-3 Alaskan (IFOS 5*)", 
        price: 24450, 
        cat: "Salud Cardiovascular", 
        img: "images/Sport Research, Alaskan Omega 3 . Front.jpg", 
        imgBack: "images/Sport Research, Alaskan Omega 3 . Back.jpg",
        imgTech: "images/Sport Research, Alaskan Omega 3 . Tecnical.jpg",
        fullDesc: "El Ferrari del Omega-3. Certificación IFOS 5 estrellas y forma de triglicéridos naturales para 70% más absorción.",
        features: ["Certificado IFOS 5*", "Alaskan Omega-3", "Triglicéridos Naturales"]
    },
    { 
        id: "dk-iodine", 
        name: "Vitamins D3 & K2 (Life Extension)", 
        price: 16450, 
        cat: "Hormonal/Inmune", 
        img: "images/Life Extension, Vit D y K. Front.jpg", 
        imgBack: "images/Life Extension, Vit D y K. Back.jpg",
        fullDesc: "Semáforo del calcio con MK-4 para salud cerebral. Evita la calcificación arterial y fortalece los huesos.",
        features: ["Semáforo del Calcio", "MK-4 Cerebral", "Life Extension"]
    },
    { 
        id: "adrenal-energy", 
        name: "Adrenal Energy Formula (Life Extension)", 
        price: 24450, 
        cat: "Energía/Estrés", 
        img: "images/Life Extension. drenal Energy. Front.jpg", 
        imgBack: "images/Life Extension. drenal Energy. Back.jpg",
        fullDesc: "Modulación biológica del estrés con ratios 8:1 y 25:1. Energía sin estimulantes para el combate diario.",
        features: ["Modulación Estrés", "Sin Estimulantes", "Fórmula 8:1 / 25:1"]
    },
    { 
        id: "nmn-powder", 
        name: "NMN 175mg (California Gold)", 
        price: 15000, 
        cat: "Longevidad Celular", 
        img: "images/Californoa Gold. NMN 175mg. Front.jpg", 
        imgBack: "images/Californoa Gold. NMN 175mg. Back.jpg",
        imgTech: "images/Californoa Gold. NMN 175mg. Tecnical.jpg",
        fullDesc: "Activador de Sirtuinas y precursor de NAD+. Reparación de ADN verificada con reportes iTested de pureza.",
        features: ["Activador Sirtuinas", "Precursor NAD+", "iTested Pureza"]
    },
    { 
        id: "magnesium-chelates", 
        name: "Magnesium Lysinate Glycinate", 
        price: 18450, 
        cat: "Relajación/Recuperación", 
        img: "images/Doctors Best; Magnesio Quelado Glicinato. Front.jpg", 
        imgBack: "images/Doctors Best; Magnesio Quelado Glicinato. Back.jpg",
        fullDesc: "Magnesio 100% quelado Albion™. Reseteo del sistema nervioso y mejora de la calidad del sueño profundo.",
        features: ["Quelación Albion™", "Sueño Profundo", "Reseteo Nervioso"]
    }
];

const PROTOCOLS_DATA = [
    {
        title: "Protocolo Movilidad Total",
        desc: "Sinergia anti-inflamatoria de grado clínico para restaurar cartílago y eliminar dolor.",
        products: ["boswellia", "curcumin-meriva", "ucii"],
        benefit: "El estándar de oro para salud articular."
    },
    {
        title: "Protocolo Cerebro Cuántico",
        desc: "Optimización nootrópico para jornadas de alta demanda intelectual.",
        products: ["memfood", "creatine", "pqq"],
        benefit: "Regeneración neuronal y energía mitocondrial."
    },
    {
        title: "Protocolo Reset Metabólico",
        desc: "Control absoluto de la glucosa y estabilidad hormonal sistémica.",
        products: ["berberine-thorne", "inositol", "magnesium-chelates"],
        benefit: "Efecto 'Ozempic Natural' con regulación endocrina."
    }
];
