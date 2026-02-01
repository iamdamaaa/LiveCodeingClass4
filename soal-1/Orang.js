
class Orang {

  constructor(nama, tinggi){// set nilai awal (default)
    this.nama = nama;
    this.tinggi = tinggi;
  }

  getTB() {
    return this.tinggi;
  }

  setTB(tinggi) {
    this.tinggi = tinggi
  }

  getNama() {
    return this.tinggi;
  }

  setNama(nama) {
    this.nama = nama
  }



}

module.exports = Orang;