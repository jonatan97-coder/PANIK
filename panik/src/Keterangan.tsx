import React from 'react';

const Tentang: React.FC = () => {
  return (
    <div style={{ textAlign: 'center' }}>
      <img 
        src="Logo PANIK.png" 
        alt="Gambar Alat Pengusir Hama"
        
      />
      <h2>Tentang Alat</h2>
      <p>Alat ini digunakan untuk monitoring dan pengendalian hama seperti burung dan tikus di lahan pertanian.</p>
      <p>Komponen utama terdiri dari sensor PIR untuk mendeteksi keberadaan hama, dan speaker untuk mengusir hama yang terdeteksi.</p>
      <p>Sistem ini juga terhubung secara real-time dengan aplikasi melalui protokol MQTT, sehingga memudahkan kontrol dan pemantauan dari jarak jauh.</p>
    </div>
  );
};

export default Tentang;
