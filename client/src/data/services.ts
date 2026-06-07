import type { Service } from '@shared/schema';

export const services: Service[] = [
  {
    id: 'sourcing',
    icon: 'global',
    title: {
      en: 'Sourcing & Supplier Coordination',
      id: 'Pengadaan & Koordinasi Pemasok',
    },
    description: {
      en: 'We identify and connect with suitable suppliers across India and other origin markets based on the buyer\'s product requirement, quantity, specification and shipment timeline. Availability and origin options are confirmed on enquiry basis.',
      id: 'Kami mengidentifikasi dan menghubungkan dengan pemasok yang sesuai di India serta pasar asal lainnya berdasarkan kebutuhan produk, kuantitas, spesifikasi, dan jadwal pengiriman pembeli. Ketersediaan dan opsi negara asal dikonfirmasi berdasarkan setiap permintaan.',
    },
  },
  {
    id: 'procurement',
    icon: 'shipping',
    title: {
      en: 'Procurement Coordination',
      id: 'Koordinasi Pengadaan',
    },
    description: {
      en: 'We support price discussion, product specification checks, packing details and supplier communication so buyers can make informed purchase decisions. Specifications, packing, origin and price are confirmed case by case.',
      id: 'Kami mendukung diskusi harga, pemeriksaan spesifikasi produk, detail kemasan, dan komunikasi dengan pemasok sehingga pembeli dapat mengambil keputusan pembelian yang tepat. Spesifikasi, kemasan, negara asal, dan harga dikonfirmasi untuk setiap permintaan.',
    },
  },
  {
    id: 'logistics',
    icon: 'shipping',
    title: {
      en: 'Logistics & Importation Support',
      id: 'Dukungan Logistik & Importasi',
    },
    description: {
      en: 'We coordinate shipment follow-up, documentation, freight communication and import-related support through the required service partners until the cargo reaches Indonesia. Final import clearance depends on product classification, documents, importer status and applicable Indonesian regulations.',
      id: 'Kami mengoordinasikan tindak lanjut pengiriman, dokumentasi, komunikasi pengangkutan, dan dukungan terkait impor melalui mitra layanan yang diperlukan hingga kargo tiba di Indonesia. Izin impor akhir tergantung pada klasifikasi produk, dokumen, status importir, dan peraturan Indonesia yang berlaku.',
    },
  },
  {
    id: 'documentation',
    icon: 'documentation',
    title: {
      en: 'Documentation & Trade Support',
      id: 'Dukungan Dokumentasi & Perdagangan',
    },
    description: {
      en: 'We assist with LC-related communication, shipping documents, inspection coordination, fumigation requirements and other practical trade documentation needs. Documents include commercial invoice, packing list, BL, certificate of origin, phytosanitary, fumigation certificate and COA where applicable.',
      id: 'Kami membantu komunikasi terkait LC, dokumen pengiriman, koordinasi inspeksi, persyaratan fumigasi, dan kebutuhan dokumentasi perdagangan praktis lainnya. Dokumen mencakup invoice komersial, packing list, BL, sertifikat asal, fitosanitasi, sertifikat fumigasi, dan COA jika diperlukan.',
    },
  },
  {
    id: 'custom-sourcing',
    icon: 'technical',
    title: {
      en: 'Custom Product Sourcing',
      id: 'Pengadaan Produk Khusus',
    },
    description: {
      en: 'If a buyer needs a specific raw material or product not listed on the website, we can check availability through our supplier network and respond with possible origin options. Send us your product requirement and we will check and reply as soon as possible.',
      id: 'Jika pembeli membutuhkan bahan baku atau produk tertentu yang tidak tercantum di website, kami dapat memeriksa ketersediaannya melalui jaringan pemasok kami dan merespons dengan opsi negara asal yang memungkinkan. Kirimkan kebutuhan produk Anda dan kami akan memeriksa serta membalas sesegera mungkin.',
    },
  },
];
