const http = { rfc: 9110, year: 2022, title: "HTTP Semantics" };
const transport = { rfc: 9293, year: 2022, title: "Transmission Control Protocol (TCP)" };
const network = { rfc: 8200, year: 2017, title: "Internet Protocol, Version 6 (IPv6) Specification" };
export const references = {
  roles: {
    ...http, section: "3.3", label: "Klien dan server",
    note: "Peran program bergantung pada sambungannya. Klien mengirim permintaan HTTP dan server melayaninya dengan mengirim balasan.",
  },
  segments: {
    ...transport, section: "2.2", label: "Perjalanan data foto",
    note: "Contoh ini memakai TCP. Aliran data aplikasi dibagi menjadi bagian-bagian yang dikirim lewat jaringan dalam paket IP. Berapa banyak paket yang diperlukan bergantung pada data dan jaringan.",
  },
  packets: {
    ...network, section: "2", label: "Paket dan router",
    note: "Dalam IPv6, satu paket terdiri dari bagian awal yang memuat keterangan dan bagian yang membawa muatan. Router meneruskan paket yang ditujukan ke perangkat lain.",
  },
  address: {
    ...network, section: "3", label: "Alamat tujuan",
    note: "Kolom Destination Address di bagian awal paket IPv6 memuat alamat penerima yang dituju. Pada rute tertentu alamat ini bisa menunjuk ke perhentian perantara.",
  },
  get: {
    ...http, section: "9.3.1", label: "Meminta data dengan GET",
    note: "GET meminta bentuk data yang tersedia saat ini untuk alamat yang dituju. Dalam cerita, data yang diminta adalah foto bulan.",
  },
  denied: {
    ...http, section: "15.5.4", label: "Permintaan ditolak",
    note: "Kode 403 berarti server memahami permintaan tetapi menolak memenuhinya. Kode itu sendiri tidak menjelaskan alasannya.",
  },
};
export type Source = keyof typeof references;

export function sourceURL(id: Source) {
  const { rfc, section } = references[id];
  return `https://www.rfc-editor.org/rfc/rfc${rfc}.html#section-${section}`;
}
