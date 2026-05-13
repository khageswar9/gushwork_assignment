// dummy data 

export const siteData = {
  company: {
    name   : 'Mangalam',
    sub    : 'HDPE | PIPES',
    phone  : '+91-XXX-XXX-XXXX',
    email  : 'info@meeraind.com',
    support: 'support@meeraind.com',
    address: '2126, Road No. 2, GIDC Sachin, Surat – 394 230\nGujarat, India',
  },

  nav: {
    links: [
      { label: 'About Us', href: '#' },
    ],
    dropdown: {
      label: 'Products',
      items: [
        { label: 'HDPE Pipes &amp; Coils',   href: '#' },
        { label: 'HDPE Fittings',             href: '#' },
        { label: 'PE-RT Heating Pipes',       href: '#' },
        { label: 'Professional Services',     href: '#' },
      ],
    },
    cta   : { label: 'Contact Us', href: '#contact' },
    mobile: [
      { label: 'About Us',               href: '#' },
      { label: 'HDPE Pipes &amp; Coils', href: '#' },
      { label: 'HDPE Fittings',          href: '#' },
      { label: 'PE-RT Heating Pipes',    href: '#' },
      { label: 'Professional Services',  href: '#' },
    ],
  },

  breadcrumb: ['Products', 'Two For One Twister'],

  certifications: [
    { key: 'bis', label: 'BIS Certified' },
    { key: 'iso', label: 'ISO Certified' },
    { key: 'ce',  label: 'CE Certified'  },
  ],

  hero: {
    title   : 'Premium HDPE Pipes &amp; Coils for Modern Infrastructure',
    features: [
      'Leak-Proof Fusion Joints',
      'Chemical Resistance',
      '50+ Year Service Life',
      'Flexible Installation',
      'Flexible Installation',
    ],
    price     : { label: 'Price Range', value: '&#8377;4,80,000 - 7,90,000' },
    priceChips: [
      { text: 'Shipping: 6-12 days',                          type: 'amber' },
      { text: 'Returns: If returned within 7 days',           type: 'amber' },
      { text: 'Certifications: ISO Certified, BIS Certified', type: 'gray'  },
    ],
    images: [
      'https://picsum.photos/seed/hdpe-m1/800/600',
      'https://picsum.photos/seed/hdpe-m2/800/600',
      'https://picsum.photos/seed/hdpe-m3/800/600',
      'https://picsum.photos/seed/hdpe-m4/800/600',
      'https://picsum.photos/seed/hdpe-m5/800/600',
    ],
    ctas: [
      { label: 'Get Custom Quote',                   variant: 'btn-primary',  href: '#contact' },
      { label: 'View Technical Specs &nbsp;&#8250;', variant: 'btn-outline',  href: '#specs'   },
    ],
  },

  trustedBy: {
    label: 'Trusted by hundreds of companies globally',
    logos: ['EUROFLEX', 'EUROFLEX', 'EUROFLEX', 'EUROFLEX', 'EUROFLEX', 'EUROFLEX'],
  },

  techSpecs: {
    id      : 'specs',
    title   : 'Technical Specifications at a Glance',
    subtitle: 'Comprehensive performance data demonstrating our commitment to quality and engineering excellence.',
    rows    : [
      { param: 'Pipe Diameter Range',      spec: '20 mm to 1000 mm (3/4&quot; to 40&quot;)' },
      { param: 'Pressure Ratings',         spec: 'PN 2.5, PN 4, PN 6, PN 8, PN 10, PN 12.5, PN 16' },
      { param: 'Standard Dimension Ratio', spec: 'SDR 11, SDR 13.6, SDR 17, SDR 21, SDR 17.6, SDR 11' },
      { param: 'Operating Temperature',    spec: '&#8722;40&#8451; to +60&#8451;' },
      { param: 'Service Life',             spec: '50+ Years (at 23&#8451;, PN 10)' },
      { param: 'Material Density',         spec: '0.95 &#8211; 0.96 g/cm&#179;' },
      { param: 'Certification Standards',  spec: 'IS 5904, ISO 4427, ASTM D2239' },
      { param: 'Joint Types',              spec: 'Butt Fusion, Electrofusion, Mechanical' },
      { param: 'Coil Lengths',             spec: 'Up to 500 m (for smaller diameters)' },
      { param: 'Country of Origin',        spec: 'India' },
    ],
  },

  features: {
    title   : 'Built to Last. Engineered to Perform.',
    subtitle: 'From bulk bags to technical threads, Meera delivers precision solutions for every stage of your packaging process.',
    items   : [
      { iconKey: 'bag',  title: 'Superior Chemical Resistance',            desc: "HDPE pipes resist a wide range of chemicals, acids, and alkalis. Unlike metal pipes, they won't corrode, rust, or scale, ensuring pure water quality and extended service life in aggressive environments." },
      { iconKey: 'flex', title: 'Exceptional Flexibility &amp; Durability', desc: "HDPE pipes resist a wide range of chemicals, acids, and alkalis. Unlike metal pipes, they won't corrode, rust, or scale, ensuring pure water quality and extended service life in aggressive environments." },
      { iconKey: 'box',  title: 'Leak-Proof Fusion Welding',               desc: "HDPE pipes resist a wide range of chemicals, acids, and alkalis. Unlike metal pipes, they won't corrode, rust, or scale, ensuring pure water quality and extended service life in aggressive environments." },
      { iconKey: 'gear', title: 'Cost-Effective Long-Term Solution',       desc: "HDPE pipes resist a wide range of chemicals, acids, and alkalis. Unlike metal pipes, they won't corrode, rust, or scale, ensuring pure water quality and extended service life in aggressive environments." },
      { iconKey: 'gear', title: 'Environmentally Sustainable',             desc: "HDPE pipes resist a wide range of chemicals, acids, and alkalis. Unlike metal pipes, they won't corrode, rust, or scale, ensuring pure water quality and extended service life in aggressive environments." },
      { iconKey: 'gear', title: 'Certified Quality Assurance',             desc: "HDPE pipes resist a wide range of chemicals, acids, and alkalis. Unlike metal pipes, they won't corrode, rust, or scale, ensuring pure water quality and extended service life in aggressive environments." },
    ],
  },

  faq: {
    items: [
      { q: 'What is the purpose of a laser cutter for sheet metal?',             a: 'It is designed to cut various types of sheet metal with precision, allowing for intricate designs and shapes that are essential in manufacturing processes.' },
      { q: 'What are the benefits of using aluminium tubing in manufacturing?',  a: 'Aluminium tubing offers an excellent strength-to-weight ratio, corrosion resistance, and versatility. It is widely used in aerospace, automotive, and construction industries.' },
      { q: 'How is aluminium tubing produced?',                                  a: 'Aluminium tubing is manufactured through extrusion, where heated aluminium billets are forced through a die to create continuous tubing of specific cross-sections.' },
      { q: 'What are the common applications of aluminium tubing?',              a: 'Aluminium tubing is used in HVAC systems, structural frameworks, fluid transport, heat exchangers, automotive components, bicycle frames, and various industrial machinery.' },
      { q: 'Can aluminium tubing be customised?',                                a: 'Yes, aluminium tubing can be customised in wall thickness, diameter, length, alloy composition, and surface finish to meet specific project requirements.' },
    ],
    emailCta: {
      title      : 'Want us to email the entire catalogue?',
      subtitle   : 'Enter your email and our experts will share the catalogue with you.',
      placeholder: 'Email address',
      btnLabel   : 'Request Catalogue',
    },
  },

  applications: {
    title   : 'Versatile Applications Across Industries',
    subtitle: 'From technical textiles to packaging materials, our precision-engineered machinery delivers superior performance across diverse applications.',
    items   : [
      { title: 'Fishnet Manufacturing',        desc: 'High-performance twisting solutions for packaging yarn, strapping materials, and reinforcement threads used in modern packaging applications.', img: 'https://picsum.photos/seed/app-fn1/400/500' },
      { title: 'Fishnet Manufacturing',        desc: 'High-performance twisting solutions for packaging yarn, strapping materials, and reinforcement threads used in modern packaging applications.', img: 'https://picsum.photos/seed/app-fn2/400/500' },
      { title: 'Fishnet Manufacturing',        desc: 'High-performance twisting solutions for packaging yarn, strapping materials, and reinforcement threads used in modern packaging applications.', img: 'https://picsum.photos/seed/app-fn3/400/500' },
      { title: 'Fishnet Manufacturing',        desc: 'High-performance twisting solutions for packaging yarn, strapping materials, and reinforcement threads used in modern packaging applications.', img: 'https://picsum.photos/seed/app-fn4/400/500' },
      { title: 'Agriculture &amp; Irrigation', desc: 'Reliable water supply and distribution for irrigation systems and water management projects.',                                               img: 'https://picsum.photos/seed/app-agri/400/500' },
      { title: 'Mining &amp; Industrial',      desc: 'Heavy-duty piping designed to withstand abrasive slurries, high pressures, and chemical exposure.',                                         img: 'https://picsum.photos/seed/app-mine/400/500' },
    ],
  },

  process: {
    title   : 'Advanced HDPE Pipe Manufacturing Process',
    subtitle: 'Our state-of-the-art extrusion technology ensures consistent quality, optimal material properties, and dimensional accuracy in every pipe we manufacture.',
    tabs    : [
      { id: 'raw-material',    label: 'Raw Material',    heading: 'High-Grade Raw Material Selection',  content: 'Vacuum sizing tanks ensure precise outer diameter while internal pressure maintains perfect roundness and wall thickness uniformity.',                points: ['PE100 grade material', 'Optimal molecular weight distribution'], img: 'https://picsum.photos/seed/proc-raw/600/450' },
      { id: 'extrusion',       label: 'Extrusion',       heading: 'Precision Extrusion Process',         content: 'Advanced twin-screw extruders maintain precise temperature control and consistent material flow for uniform wall thickness.',                        points: ['Temperature-controlled zones', 'Consistent melt pressure'],       img: 'https://picsum.photos/seed/proc-ext/600/450' },
      { id: 'cooling',         label: 'Cooling',         heading: 'Controlled Cooling System',           content: 'Pipes pass through a calibrated cooling tank ensuring rapid, uniform cooling to lock in desired dimensions without warping.',                        points: ['Water cooling tanks', 'Vacuum sizing sleeves'],                    img: 'https://picsum.photos/seed/proc-cool/600/450' },
      { id: 'sizing',          label: 'Sizing',          heading: 'Precision Sizing &amp; Calibration',  content: 'Each pipe batch is accurately sized and calibrated against standard dimensional ratios and international classifications.',                          points: ['Hydrostatic pressure testing', 'SDR verification'],               img: 'https://picsum.photos/seed/proc-size/600/450' },
      { id: 'quality-control', label: 'Quality Control', heading: 'Rigorous Quality Control',            content: 'Comprehensive testing at every stage including dimensional checks, material property testing, and validation against IS/ISO standards.',             points: ['Real-time monitoring', 'Third-party testing'],                    img: 'https://picsum.photos/seed/proc-qc/600/450' },
      { id: 'marking',         label: 'Marking',         heading: 'Accurate Pipe Marking',               content: 'Every pipe is clearly marked with diameter, pressure rating, standard compliance, batch number and date for full traceability.',                     points: ['Inkjet printing system', 'Full batch traceability'],              img: 'https://picsum.photos/seed/proc-mark/600/450' },
      { id: 'cutting',         label: 'Cutting',         heading: 'Precision Cutting',                   content: 'Pipes are cut to exact required lengths with automated cutters ensuring clean, square ends ready for fusion joining.',                               points: ['Automated cut-off system', 'Square-end guarantee'],               img: 'https://picsum.photos/seed/proc-cut/600/450' },
      { id: 'packaging',       label: 'Packaging',       heading: 'Protective Packaging',                content: 'Finished pipes and coils are carefully packaged to prevent damage during transport with proper labelling and barcodes.',                              points: ['Protective wrapping', 'Barcode traceability'],                    img: 'https://picsum.photos/seed/proc-pack/600/450' },
    ],
  },

  testimonials: {
    title   : 'Trusted Performance. Proven Results.',
    subtitle: 'From innovative Two-For-One Twisters to specialised heat-setting machines, we deliver complete solutions for modern textile manufacturing.',
    items   : [
      { headline: 'Revolutionized our FBC production efficiency!',  text: 'The durability and performance of Maxxalan HDPE machines have surpassed our expectations. Their processing equipment has significantly improved our FBC production efficiency.', author: 'Johann Mueller',  role: 'Operations Director' },
      { headline: 'Excellent support for specialized applications', text: 'The durability and performance of Maxxalan HDPE processing equipment has significantly improved our product quality. Excellent support for specialised and complex applications.', author: 'Carlos Mendoza', role: 'Operations Manager' },
      { headline: 'Excellent support for specialized applications', text: 'The durability and performance of Maxxalan HDPE processing equipment has significantly improved our product quality. Excellent support for specialised and complex applications.', author: 'Carlos Mendoza', role: 'Operations Manager' },
      { headline: 'Provides the exact specifications we need!',     text: 'The technical specifications provided by Maxxalan are exactly what we needed. Their attention to detail and commitment to material requirements is exceptional.',                 author: 'Rajesh Kumar',    role: 'Plant Manager Head' },
    ],
  },

  portfolio: {
    title   : 'Complete Piping Solutions Portfolio',
    subtitle: 'From innovative Two-For-One Twisters to specialised heat-setting machines, we deliver complete solutions for modern textile manufacturing.',
    items   : [
      { title: 'HDPE Fittings &amp; Accessories',     desc: 'Complete range of electrofusion and butt fusion fittings, including bends, reducers, and couplers for seamless pipe connections.',                                     img: 'https://picsum.photos/seed/port-fit/600/400',  href: '#' },
      { title: 'Professional Installation Services', desc: 'Expert installation and fusion welding services ensuring optimal system performance, compliance with standards, and long-term reliability.',                              img: 'https://picsum.photos/seed/port-ins/600/400',  href: '#' },
      { title: 'PE-RT Heating Pipes',                desc: 'Polyethylene of Raised Temperature resistance pipes ideal for underfloor heating, radiator connections, and hot water applications.',                                   img: 'https://picsum.photos/seed/port-pert/600/400', href: '#' },
    ],
  },

  resources: {
    title   : 'Resources &amp; Downloads',
    subtitle: 'Get all the technical documentation and resources you need to make informed decisions about our HDPE piping solutions.',
    items   : [
      { name: 'HDPE Pipe Installation Manual (PDF)',           label: 'Download PDF' },
      { name: 'Maintenance &amp; Inspection Handbook (PDF)',   label: 'Download PDF' },
      { name: 'Engineering Specifications Sheet (PDF)',        label: 'Download PDF' },
    ],
  },

  ctaBanner: {
    id     : 'contact',
    title  : 'Ready to Transform Your Textile Manufacturing?',
    desc   : 'Get a personalised consultation and quote for machinery solutions tailored to your specific production requirements.',
    contact: 'For immediate assistance, feel free to give us a direct call at <strong>+91-XXX-XXXX-XXXX</strong>. You can also send us a quick email at <a href="mailto:info@meeraind.com">info@meeraind.com</a>',
    form   : { title: 'Contact Us Today', fields: ['Full Name', 'Company Name', 'Email Address'], phoneCC: '+91', phoneP: '7003026616', submit: 'Request Custom Quote' },
  },

  footer: {
    tagline   : 'Premium <span class="hl">HDPE Pipes &amp; Fittings<br>Manufacturer</span> in South India',
    aboutLinks: [{ label: 'About Us', href: '#' }],
    categories: [
      { label: 'Packaging Industry Solutions', href: '#' },
      { label: 'Fishnet Manufacturing',         href: '#' },
      { label: 'PPMF/Tapes and Twines',        href: '#' },
      { label: 'FIBC and Woven Sack',          href: '#' },
      { label: 'Carpet and Rugs Industry',     href: '#' },
      { label: 'Technical Textiles',           href: '#' },
    ],
    products: [
      { label: 'Two For One Twister',      href: '#' },
      { label: 'TPRS Twister Machine',     href: '#' },
      { label: 'Ring Twisting Machines',   href: '#' },
      { label: 'Covering Machines',        href: '#' },
      { label: 'Heat Setting Equipment',   href: '#' },
      { label: 'Servo Controlled Winders', href: '#' },
    ],
    socials: [
      { label: 'in', href: '#' },
      { label: 'X',  href: '#' },
      { label: 'ig', href: '#' },
    ],
  },
};
