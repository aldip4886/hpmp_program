window.__BPO_CONTENT__ = {
  "meta": {
    "id": "bpo-house-hotspot-interactive",
    "version": "2.0.0",
    "author": "Kementerian Keuangan RI - Green Customs Knowledge Management",
    "defaultLanguage": "id",
    "supportedLanguages": [
      "id",
      "en"
    ]
  },
  "ui": {
    "id": {
      "title": "BPO di Sekitar Kita",
      "titleHighlight": "di Sekitar Kita",
      "subtitle": "Temukan bagaimana Bahan Perusak Ozon (BPO) dan gas HFC terdapat pada berbagai sistem dan peralatan rumah tangga di sekitar kita.",
      "instruction": "Pilih setiap kartu callout atau titik hotspot untuk mengetahui contoh bahan yang digunakan dan fungsinya.",
      "dockTitle": "Pilih Zona Ruangan / Sistem untuk Eksplorasi",
      "close": "Tutup",
      "visitedLabel": "Sistem diperiksa",
      "completionStatus": "Selesai",
      "allExploredMessage": "Semua sistem dan peralatan telah berhasil dieksplorasi!",
      "reset": "Mulai Ulang",
      "prev": "Sebelumnya",
      "next": "Selanjutnya",
      "learnMore": "Detail Lengkap",
      "functionLabel": "Fungsi Aplikasi",
      "examplesLabel": "Contoh bahan yang digunakan:",
      "bpoLabel": "BPO (Ozone Depleting)",
      "hfcLabel": "HFC (High GWP)",
      "altLabel": "Alternatif Ramah Lingkungan",
      "impactLabel": "Dampak Lingkungan & Ozon",
      "cautionLabel": "Catatan Pengawasan Teknis",
      "soundOn": "Suara Aktif",
      "soundOff": "Suara Hening",
      "voiceLabel": "Narasi Suara",
      "themeDark": "Tema Gelap",
      "themeLight": "Tema Terang",
      "langSwitch": "Ganti Bahasa (English)"
    },
    "en": {
      "title": "ODS Around Us",
      "titleHighlight": "Around Us",
      "subtitle": "Discover how Ozone-Depleting Substances (ODS) and HFC gases are utilized across various household systems and everyday equipment around us.",
      "instruction": "Select each callout card or hotspot pin to learn about example substances and their applications.",
      "dockTitle": "Select a Room Zone / System for Direct Exploration",
      "close": "Close",
      "visitedLabel": "Systems inspected",
      "completionStatus": "Completed",
      "allExploredMessage": "All household systems and equipment have been thoroughly explored!",
      "reset": "Restart",
      "prev": "Previous",
      "next": "Next",
      "learnMore": "Full Details",
      "functionLabel": "Application Function",
      "examplesLabel": "Example substances utilized:",
      "bpoLabel": "ODS (Ozone Depleting)",
      "hfcLabel": "HFC (High GWP)",
      "altLabel": "Eco-Friendly Alternatives",
      "impactLabel": "Environmental & Ozone Impact",
      "cautionLabel": "Technical Inspection Note",
      "soundOn": "Sound On",
      "soundOff": "Sound Muted",
      "voiceLabel": "Voiceover",
      "themeDark": "Dark Theme",
      "themeLight": "Light Theme",
      "langSwitch": "Switch Language (Bahasa Indonesia)"
    }
  },
  "scene": {
    "image": "assets/images/house-showcase.webp",
    "imageFallback": "assets/images/house-showcase.png",
    "imageAlt": {
      "id": "Ilustrasi potongan rumah modern yang memperlihatkan sistem refrigeran dan bahan perusak ozon pada setiap ruangan.",
      "en": "Architectural cutaway illustration of a modern house revealing refrigerant systems and ozone-depleting substances in each room."
    },
    "hotspots": [
      {
        "id": "ac",
        "order": 1,
        "room": {
          "id": "Ruang Tamu (Lantai 2)",
          "en": "Living Room (2nd Floor)"
        },
        "pin": {
          "x": 23.5,
          "y": 22.0
        },
        "callout": {
          "x": 4.5,
          "y": 6.5,
          "align": "left"
        },
        "icon": "ac",
        "thumbnail": "assets/images/hotspot-thumbnails/ac.webp",
        "thumbnailPng": "assets/images/hotspot-thumbnails/ac.png",
        "colorScheme": "blue",
        "label": {
          "id": "AC (Air Conditioner)",
          "en": "AC (Air Conditioner)"
        },
        "quickSub": {
          "id": "Refrigeran",
          "en": "Refrigerant"
        },
        "quickTags": "CFC, HCFC, HFC",
        "content": {
          "id": {
            "title": "AC (Air Conditioner)",
            "subtitle": "Pendingin Ruangan Domestik & Hunian",
            "function": "Refrigeran (Fluida Pendingin)",
            "description": "Sistem pendingin udara pada ruang tamu menggunakan siklus kompresi uap untuk menyerap panas ruangan dan membuangnya ke luar melalui unit kondensor. Jenis refrigeran yang digunakan bergantung pada tahun pembuatan dan teknologi mesin pendingin.",
            "examples": {
              "bpo": [
                "CFC-12 (historis unit lama)",
                "HCFC-22 (R-22, unit generasi transisi)"
              ],
              "hfc": [
                "HFC-32 (R-32 modern)",
                "HFC-410A (campuran R-32 & R-125)"
              ],
              "alt": [
                "HFO (R-1234yf)",
                "R-290 (Propana dengan sistem keamanan khusus)"
              ]
            },
            "environmentalImpact": "CFC dan HCFC merusak lapisan ozon stratosfer. HFC tidak merusak ozon (ODP = 0), tetapi sebagian memiliki potensi pemanasan global (GWP) tinggi yang dapat memperparah perubahan iklim.",
            "caution": "Penting: Jangan menyimpulkan jenis refrigeran hanya dari tampilan luar casing AC. Wajib periksa pelat nama teknis (nameplate) atau label sertifikasi unit."
          },
          "en": {
            "title": "AC (Air Conditioner)",
            "subtitle": "Residential Indoor Climate Control",
            "function": "Refrigerant (Cooling Fluid)",
            "description": "The living room air conditioning system absorbs indoor thermal energy and rejects it outdoors via an external condensing unit. Refrigerant selection depends on equipment manufacturing generation.",
            "examples": {
              "bpo": [
                "CFC-12 (historical legacy units)",
                "HCFC-22 (R-22, transitional generation)"
              ],
              "hfc": [
                "HFC-32 (R-32 modern)",
                "HFC-410A (blend of R-32 & R-125)"
              ],
              "alt": [
                "HFOs (R-1234yf)",
                "R-290 (Propane under strict safety standards)"
              ]
            },
            "environmentalImpact": "CFCs and HCFCs actively deplete stratospheric ozone. HFCs have zero ODP but possess elevated Global Warming Potential (GWP) ratings.",
            "caution": "Important: Never deduce refrigerant composition from the outer casing. Always inspect the equipment technical nameplate."
          }
        }
      },
      {
        "id": "foam-insulation",
        "order": 2,
        "room": {
          "id": "Loteng / Atap Bangunan",
          "en": "Attic / Roof Structure"
        },
        "pin": {
          "x": 65.5,
          "y": 16.5
        },
        "callout": {
          "x": 68.5,
          "y": 7.0,
          "align": "right"
        },
        "icon": "foam",
        "thumbnail": "assets/images/hotspot-thumbnails/foam-insulation.webp",
        "thumbnailPng": "assets/images/hotspot-thumbnails/foam-insulation.png",
        "colorScheme": "amber",
        "label": {
          "id": "Foam / Insulasi",
          "en": "Foam / Insulation"
        },
        "quickSub": {
          "id": "Bahan pembusa",
          "en": "Blowing agent"
        },
        "quickTags": "CFC, HCFC, HFC",
        "content": {
          "id": {
            "title": "Foam / Insulasi Bangunan",
            "subtitle": "Lapisan Peredam Panas Rangka Atap & Dinding",
            "function": "Bahan Pengembang / Pembusa (Blowing Agent)",
            "description": "Busa insulasi poliuretan (PU) sandwich pada loteng rumah dibuat dengan meniupkan gas blowing agent untuk membentuk rongga mikroselular yang menahan panas radiasi matahari agar tidak menembus ke dalam rumah.",
            "examples": {
              "bpo": [
                "CFC-11 (historis)",
                "HCFC-141b (penggunaan luas sebelum larangan impor)"
              ],
              "hfc": [
                "HFC-245fa",
                "HFC-365mfc (alternatif nol ODP ber-GWP tinggi)"
              ],
              "alt": [
                "Siklopentana",
                "Karbon Dioksida (CO2 / air)",
                "HFO-1233zd (Solstice LBA)"
              ]
            },
            "environmentalImpact": "HCFC-141b memiliki potensi perusakan ozon dan secara bertahap dihapuskan di bawah Protokol Montreal menuju generasi ramah iklim seperti siklopentana dan HFO.",
            "caution": "Gas pembusa terperangkap dalam sel busa padat dan berisiko terlepas ke atmosfer saat atap atau insulasi dibongkar tanpa pengelolaan limbah B3 yang tepat."
          },
          "en": {
            "title": "Foam Insulation",
            "subtitle": "Attic Roof & Wall Thermal Barrier",
            "function": "Foam Blowing Agent",
            "description": "Polyurethane sandwich insulation beneath attic rafters is produced by injecting blowing agents to create insulating microcellular gas pockets blocking solar heat penetration.",
            "examples": {
              "bpo": [
                "CFC-11 (historical)",
                "HCFC-141b (extensively used prior to Montreal Protocol phase-out)"
              ],
              "hfc": [
                "HFC-245fa",
                "HFC-365mfc (zero-ODP alternatives but high GWP)"
              ],
              "alt": [
                "Cyclopentane",
                "CO2 / Water-blown systems",
                "HFO-1233zd"
              ]
            },
            "environmentalImpact": "HCFC-141b is an ozone-depleting substance systematically phased out globally in favor of zero-ODP, ultra-low GWP blowing technologies.",
            "caution": "Blowing agents remain encapsulated in foam cells and risk atmospheric release during building renovation or demolition if not handled properly."
          }
        }
      },
      {
        "id": "refrigerator",
        "order": 3,
        "room": {
          "id": "Dapur (Lantai 1)",
          "en": "Kitchen (Ground Floor)"
        },
        "pin": {
          "x": 25.2,
          "y": 53.0
        },
        "callout": {
          "x": 2.0,
          "y": 38.0,
          "align": "left"
        },
        "icon": "refrigerator",
        "thumbnail": "assets/images/hotspot-thumbnails/refrigerator.webp",
        "thumbnailPng": "assets/images/hotspot-thumbnails/refrigerator.png",
        "colorScheme": "cyan",
        "label": {
          "id": "Kulkas (Refrigerator)",
          "en": "Refrigerator"
        },
        "quickSub": {
          "id": "Refrigeran",
          "en": "Refrigerant"
        },
        "quickTags": "CFC, HCFC, HFC",
        "content": {
          "id": {
            "title": "Kulkas (Refrigerator)",
            "subtitle": "Peralatan Pendingin Makanan & Minuman",
            "function": "Refrigeran Kompresor & Bahan Pembusa Dinding",
            "description": "Pada kulkas dapur, zat kimia berada di dua titik: sirkulasi gas pendingin pada pipa kompresor tertutup, dan gas insulasi busa di dalam dinding kulkas untuk menjaga efisiensi suhu dingin.",
            "examples": {
              "bpo": [
                "CFC-12 (refrigeran lama)",
                "CFC-11 (bahan pembusa dinding kulkas lawas)"
              ],
              "hfc": [
                "HFC-134a (R-134a, refrigeran transisi)",
                "HFC-245fa (insulasi)"
              ],
              "alt": [
                "Isobutana (R-600a, standar kulkas modern ramah ozon)",
                "Siklopentana (busa dinding)"
              ]
            },
            "environmentalImpact": "CFC merusak lapisan ozon secara masif. Standar kulkas modern di Indonesia kini menggunakan hidrokarbon alami (R-600a) yang memiliki nol ODP dan GWP sangat rendah.",
            "caution": "Saat mempensiunkan kulkas lama, gas refrigeran di kompresor dan busa dinding wajib diserahkan ke fasilitas daur ulang/recovery dan dilarang dibuang sembarangan."
          },
          "en": {
            "title": "Refrigerator",
            "subtitle": "Kitchen Food Preservation Appliance",
            "function": "Compressor Refrigerant & Wall Insulation Agent",
            "description": "Domestic refrigerators utilize chemicals in two separate locations: circulating refrigerant in closed compressor loops, and blowing agents inside the insulated wall panels.",
            "examples": {
              "bpo": [
                "CFC-12 (legacy refrigerant)",
                "CFC-11 (legacy insulation blowing agent)"
              ],
              "hfc": [
                "HFC-134a (R-134a, transitional refrigerant)",
                "HFC-245fa (foam insulation)"
              ],
              "alt": [
                "Isobutane (R-600a, modern ozone-safe hydrocarbon)",
                "Cyclopentane (foam)"
              ]
            },
            "environmentalImpact": "CFCs caused severe ozone depletion. Modern appliances have largely transitioned to natural hydrocarbons (R-600a) with zero ODP and negligible GWP.",
            "caution": "Decommissioned refrigerators must have their refrigerant professionally recovered; venting gases directly into the atmosphere is prohibited."
          }
        }
      },
      {
        "id": "aerosol",
        "order": 4,
        "room": {
          "id": "Kamar Mandi / Meja Rias",
          "en": "Bathroom / Vanity Counter"
        },
        "pin": {
          "x": 43.5,
          "y": 56.5
        },
        "callout": {
          "x": 38.0,
          "y": 39.0,
          "align": "left"
        },
        "icon": "aerosol",
        "thumbnail": "assets/images/hotspot-thumbnails/aerosol.webp",
        "thumbnailPng": "assets/images/hotspot-thumbnails/aerosol.png",
        "colorScheme": "purple",
        "label": {
          "id": "Aerosol",
          "en": "Aerosol"
        },
        "quickSub": {
          "id": "Propelan",
          "en": "Propellant"
        },
        "quickTags": "CFC, HCFC",
        "content": {
          "id": {
            "title": "Aerosol (Kaleng Semprot)",
            "subtitle": "Pengharum Ruangan, Kosmetik, & Pembersih",
            "function": "Zat Pendorong Semprot (Propelan Bertekanan)",
            "description": "Produk kaleng aerosol di kamar mandi (hairspray, semprotan antinyamuk, deodoran, dan cairan pembersih) memanfaatkan gas bertekanan untuk mendorong partikel cairan keluar menjadi butiran kabut halus.",
            "examples": {
              "bpo": [
                "CFC-11",
                "CFC-12 (digunakan luas di masa lalu sebelum dilarang total)"
              ],
              "hfc": [
                "HFC-134a",
                "HFC-227ea (dibatasi ketat untuk inhaler medis farmasi / MDI)"
              ],
              "alt": [
                "Hidrokarbon (Propana, Butana, Isobutana)",
                "DME (Dimetil Eter)",
                "Nitrogen terkompresi"
              ]
            },
            "environmentalImpact": "Penggunaan CFC sebagai propelan aerosol langsung terbuang ke udara bebas setiap kali disemprotkan. Seluruh produk aerosol konsumen saat ini telah beralih ke gas hidrokarbon ramah ozon.",
            "caution": "Bentuk kaleng semprot tidak otomatis mengandung BPO. Selalu periksa informasi propelan pada label kemasan kaleng."
          },
          "en": {
            "title": "Aerosol Spray Cans",
            "subtitle": "Bathroom Toiletries, Fragrance, & Cleaners",
            "function": "Pressurized Spray Propellant",
            "description": "Aerosol dispensers on bathroom vanities utilize pressurized gases to propel and atomize active formulations into fine aerosol droplets.",
            "examples": {
              "bpo": [
                "CFC-11",
                "CFC-12 (widely applied historically prior to global phase-out)"
              ],
              "hfc": [
                "HFC-134a",
                "HFC-227ea (strictly restricted to essential medical inhalers)"
              ],
              "alt": [
                "Hydrocarbons (Propane, Butane, Isobutane)",
                "DME (Dimethyl Ether)",
                "Compressed Nitrogen"
              ]
            },
            "environmentalImpact": "CFC propellants were historically vented directly into ambient air upon each use. Virtually all modern consumer sprays have phased into ozone-friendly hydrocarbon propellants.",
            "caution": "A pressurized spray can format does not inherently mean ODS presence. Always inspect propellant labeling on the container."
          }
        }
      },
      {
        "id": "fire-suppression",
        "order": 5,
        "room": {
          "id": "Lorong & Tangga Rumah",
          "en": "Hallway & Staircase"
        },
        "pin": {
          "x": 73.8,
          "y": 53.0
        },
        "callout": {
          "x": 71.0,
          "y": 45.0,
          "align": "right"
        },
        "icon": "fire",
        "thumbnail": "assets/images/hotspot-thumbnails/fire-suppression.webp",
        "thumbnailPng": "assets/images/hotspot-thumbnails/fire-suppression.png",
        "colorScheme": "red",
        "label": {
          "id": "Pemadam Kebakaran",
          "en": "Fire Suppression"
        },
        "quickSub": {
          "id": "Halon",
          "en": "Halon"
        },
        "quickTags": "Halon-1211, Halon-1301, HFC-227ea",
        "content": {
          "id": {
            "title": "Pemadam Kebakaran (Fire Suppression)",
            "subtitle": "APAR & Proteksi Kebakaran Ruang Hunian",
            "function": "Bahan Pemadam Api Bersih (Clean Agent)",
            "description": "Tabung pemadam kebakaran portabel (APAR) di area lorong dan tangga rumah tertentu menggunakan gas pemadam api bersih yang tidak meninggalkan noda basah atau merusak perabot elektronik.",
            "examples": {
              "bpo": [
                "Halon-1211 (APAR portabel)",
                "Halon-1301 (sistem semprot otomatis)"
              ],
              "hfc": [
                "HFC-227ea (FM-200)",
                "HFC-125 (ECARO-25)"
              ],
              "alt": [
                "Novec 1230 / FK-5-1-12 (Fluoroketon)",
                "Dry Chemical Powder (ABC)",
                "CO2 bersih"
              ]
            },
            "environmentalImpact": "Halon adalah BPO paling agresif di stratosfer (ODP Halon-1301 mencapai 10 kali lebih merusak dari CFC-11). Peredaran dan impor halon baru telah dilarang total di Indonesia.",
            "caution": "Pengganti Halon seperti HFC-227ea aman bagi lapisan ozon tetapi memiliki GWP sangat tinggi (>3.000), sehingga penggunaannya dipantau ketat di bawah Amandemen Kigali."
          },
          "en": {
            "title": "Fire Suppression Systems",
            "subtitle": "Hallway Portable Extinguisher & Asset Protection",
            "function": "Clean Extinguishing Agent",
            "description": "Clean agent fire extinguishers in hallways suppress electrical and residential fires rapidly without leaving conductive or corrosive residues on household appliances.",
            "examples": {
              "bpo": [
                "Halon-1211 (portable fire extinguishers)",
                "Halon-1301 (total flooding systems)"
              ],
              "hfc": [
                "HFC-227ea (FM-200)",
                "HFC-125 (ECARO-25)"
              ],
              "alt": [
                "Novec 1230 / FK-5-1-12 (Fluoroketone)",
                "Dry Chemical Powder (ABC)",
                "Clean CO2"
              ]
            },
            "environmentalImpact": "Halons are among the most destructive ODS compounds (Halon-1301 ODP is 10x that of CFC-11). New Halon trade is prohibited globally.",
            "caution": "Halon replacements such as HFC-227ea are ozone-safe but exhibit high GWP values (>3,000) subject to phase-down under the Kigali Amendment."
          }
        }
      },
      {
        "id": "refrigeration",
        "order": 6,
        "room": {
          "id": "Ruang Utilitas / Basement",
          "en": "Utility Room / Basement"
        },
        "pin": {
          "x": 47.0,
          "y": 80.5
        },
        "callout": {
          "x": 10.0,
          "y": 73.0,
          "align": "left"
        },
        "icon": "refrigeration",
        "thumbnail": "assets/images/hotspot-thumbnails/refrigeration.webp",
        "thumbnailPng": "assets/images/hotspot-thumbnails/refrigeration.png",
        "colorScheme": "blue",
        "label": {
          "id": "Sistem Refrigerasi",
          "en": "Refrigeration System"
        },
        "quickSub": {
          "id": "Refrigeran",
          "en": "Refrigerant"
        },
        "quickTags": "CFC, HCFC, HFC",
        "content": {
          "id": {
            "title": "Sistem Refrigerasi & Pompa Kalor",
            "subtitle": "Mesin Kompresor Pusat & Saluran Utilitas Basement",
            "function": "Refrigeran Berkapasitas Besar & Pompa Kalor",
            "description": "Di ruang utilitas/basement, sistem refrigerasi sentral atau heat pump mengalirkan fluida bertekanan tinggi untuk pendinginan seluruh gedung atau penyimpanan suhu rendah dengan muatan gas refrigeran yang lebih besar.",
            "examples": {
              "bpo": [
                "CFC-12 (historis)",
                "CFC-502",
                "HCFC-22 (banyak terdapat pada instalasi lama)"
              ],
              "hfc": [
                "R-404A",
                "R-507A",
                "HFC-134a",
                "R-410A (sistem heat pump/chiller)"
              ],
              "alt": [
                "Amonia (R-717)",
                "Karbon Dioksida (R-744 / CO2)",
                "Hidrokarbon (R-290)"
              ]
            },
            "environmentalImpact": "Karena memiliki jalur perpipaan panjang dan volume tangki refrigeran yang besar, kebocoran pada sistem pendingin basement dapat melepaskan volume gas perusak ozon atau gas rumah kaca yang sangat signifikan.",
            "caution": "Petugas inspeksi dan teknisi wajib memeriksa sertifikat uji kebocoran, jenis pelumas kompresor, dan spesifikasi refrigeran pada kartu riwayat pemeliharaan berkala."
          },
          "en": {
            "title": "Central Refrigeration & Heat Pump",
            "subtitle": "Basement Utility Machinery & Piping Circuit",
            "function": "High-Capacity Closed Refrigerant System",
            "description": "In the basement utility space, central refrigeration compressors and heat pumps cycle pressurized fluids through building circuits with substantially higher refrigerant charges.",
            "examples": {
              "bpo": [
                "CFC-12 (historical)",
                "CFC-502",
                "HCFC-22 (widespread in legacy systems)"
              ],
              "hfc": [
                "R-404A",
                "R-507A",
                "HFC-134a",
                "R-410A (heat pump/chiller loops)"
              ],
              "alt": [
                "Ammonia (R-717)",
                "CO2 (R-744)",
                "Hydrocarbons (R-290)"
              ]
            },
            "environmentalImpact": "Given large volume capacities and extended piping runs, unnoticed leaks can release substantial volumes of ODS or potent greenhouse gases.",
            "caution": "Inspectors must verify leak-test records, lubricant specs (mineral vs synthetic POE), and equipment maintenance logs."
          }
        }
      }
    ]
  }
};
