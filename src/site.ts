// Data kontak perusahaan. Ubah di sini, seluruh halaman ikut berubah.
export const site = {
  name: 'Guna Multisolusi',
  legal: 'PT Guna Multisolusi Indonesia',
  waNumber: '6288806967969',
  waDisplay: '0888 0696 7969',
  email: 'gunamultisolusi@gmail.com',
  instagram: 'gunamultisolusi',
  address: 'Jl. Airlangga No. 103A, Punia, Kec. Mataram, Kota Mataram, NTB 83115',
};

export const waLink = (text = 'Halo Guna Multisolusi, saya ingin konsultasi.') =>
  `https://wa.me/${site.waNumber}?text=${encodeURIComponent(text)}`;
