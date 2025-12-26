'use client'

import { useState } from 'react'

export default function Home() {
  const [selectedProduct, setSelectedProduct] = useState(null)
  const [selectedSize, setSelectedSize] = useState('M')

  // --- BAGIAN TAMBAH PRODUK DI SINI ---
  // CARA: Ubah "image" dengan nama file JPG Anda di folder /public
  // Contoh: image: "boneka-panda.jpg" (simpan file di /public/boneka-panda.jpg)
  const [products, setProducts] = useState([
    { 
      id: 1, 
      name: "Boneka Beruang", 
      image: "panda2.jpg",
      description: "Boneka beruang yang lembut dan menggemaskan, cocok untuk teman tidur atau hadiah spesial. Terbuat dari bahan berkualitas tinggi yang aman dan nyaman dipeluk.",
      sizes: { S: 35000, M: 45000, L: 55000 },
      stock: "Ready Stock"
    },
    { 
      id: 2, 
      name: "Boneka Kucing", 
      image: "image.png",
      description: "Boneka kucing imut dengan detail wajah yang lucu. Sangat disukai anak-anak dan pecinta kucing. Material premium dan jahitan rapi.",
      sizes: { S: 50000, M: 65000, L: 80000 },
      stock: "Ready Stock"
    },
    { 
      id: 3, 
      name: "Boneka Kelinci", 
      image: "klinci.png",
      description: "Boneka kelinci dengan telinga panjang yang adorable. Sempurna untuk dekorasi kamar atau koleksi pribadi. Bulu halus dan empuk.",
      sizes: { S: 40000, M: 55000, L: 70000 },
      stock: "Ready Stock"
    },
    { 
      id: 4, 
      name: "Boneka Anjing", 
      image: "anjing.jpg",
      description: "Boneka anjing setia yang menggemaskan. Cocok untuk semua usia, dari balita hingga dewasa. Kualitas jahitan terbaik dan tahan lama.",
      sizes: { S: 45000, M: 60000, L: 75000 },
      stock: "Ready Stock"
    },
    { 
      id: 5, 
      name: "Boneka Panda", 
      image: "panda.jpg",
      description: "Boneka panda dengan kombinasi hitam putih yang klasik. Desain unik dan eksklusif. Sangat lembut dan nyaman untuk dipeluk sepanjang hari.",
      sizes: { S: 60000, M: 80000, L: 100000 },
      stock: "Ready Stock"
    },
    { 
      id: 6, 
      name: "Boneka Koala", 
      image: "koala.jpg",
      description: "Boneka koala yang menggemaskan dengan pose duduk lucu. Material premium imported. Cocok untuk hadiah ulang tahun atau valentine.",
      sizes: { S: 55000, M: 75000, L: 95000 },
      stock: "Ready Stock"
    },
    { 
      id: 7, 
      name: "Boneka Gajah", 
      image: "gajah.jpg",
      description: "Boneka gajah dengan belalai lucu dan telinga lebar. Sangat empuk dan menggunakan bahan anti alergi. Cocok untuk kado bayi atau balita.",
      sizes: { S: 48000, M: 62000, L: 85000 },
      stock: "Ready Stock"
    },
    { 
      id: 8, 
      name: "Boneka Singa", 
      image: "singa.png",
      description: "Boneka singa pemberani dengan rambut yang lebat. Warna kuning emas yang cerah dan menarik. Sempurna untuk anak laki-laki dan perempuan.",
      sizes: { S: 52000, M: 68000, L: 90000 },
      stock: "Ready Stock"
    },
    { 
      id: 9, 
      name: "Boneka Monyet", 
      image: "monyet.jpg",
      description: "Boneka monyet yang lucu dengan aksesoris baju yang cantik. Sangat interactive dan bisa di-poses berbagai cara. Material lembut dan aman.",
      sizes: { S: 42000, M: 56000, L: 72000 },
      stock: "Ready Stock"
    },
    { 
      id: 10, 
      name: "Boneka Buah - Strawberry", 
      image: "strawberry.jpg",
      description: "Boneka buah strawberry yang imut dan menggemaskan. Warna merah cerah dengan detail daun hijau. Cocok untuk koleksi fruit characters.",
      sizes: { S: 35000, M: 48000, L: 62000 },
      stock: "Ready Stock"
    },
    { 
      id: 11, 
      name: "Boneka Naga", 
      image: "naga.jpg",
      description: "Boneka naga mitologi yang cool dengan warna-warna ceria. Sayap yang bisa di-pose dan detail yang detail. Bagus untuk koleksi fantasi.",
      sizes: { S: 58000, M: 76000, L: 98000 },
      stock: "Ready Stock"
    },
    { 
      id: 12, 
      name: "Boneka Penguin", 
      image: "penguin.jpg",
      description: "Boneka penguin hitam putih yang menggemaskan. Material lembut dengan jahitan rapi. Cocok untuk hadiah anak dengan desain menggemaskan.",
      sizes: { S: 46000, M: 62000, L: 80000 },
      stock: "Ready Stock"
    },
    { 
      id: 13, 
      name: "Boneka Kelinci Bunny Pink", 
      image: "bunnypink.jpg",
      description: "Boneka kelinci warna pink dengan telinga panjang yang soft. Design cute dan pastel yang cocok untuk kamar anak perempuan. Material premium.",
      sizes: { S: 50000, M: 65000, L: 85000 },
      stock: "Ready Stock"
    },
    { 
      id: 14, 
      name: "Boneka Dinosaurus", 
      image: "dinosaurus.jpg",
      description: "Boneka dinosaurus hijau dengan detail spines yang keren. Material empuk dan aman untuk anak. Bagus untuk main dan koleksi boneka.",
      sizes: { S: 54000, M: 70000, L: 92000 },
      stock: "Ready Stock"
    },
  ]);

  const danaNumber = "081294942081"
  const waNumber = "6281294942081"

  const openDetail = (product) => {
    setSelectedProduct(product)
    setSelectedSize('M')
  }

  const closeDetail = () => {
    setSelectedProduct(null)
  }

  const orderViaDana = () => {
    const price = selectedProduct.sizes[selectedSize]
    const message = `Halo, saya mau order ${selectedProduct.name} Size ${selectedSize} - Rp ${price.toLocaleString('id-ID')}`
    const encodedMessage = encodeURIComponent(message)
    alert(`Silakan transfer ke DANA: ${danaNumber}\nJumlah: Rp ${price.toLocaleString('id-ID')}\n\nSetelah transfer, konfirmasi ke WhatsApp kami ya!`)
    window.open(`https://wa.me/${waNumber}?text=${encodedMessage}`, '_blank')
  }

  const orderViaCOD = () => {
    const price = selectedProduct.sizes[selectedSize]
    const message = `Halo, saya mau order ${selectedProduct.name} Size ${selectedSize} dengan COD - Rp ${price.toLocaleString('id-ID')}`
    const encodedMessage = encodeURIComponent(message)
    window.open(`https://wa.me/${waNumber}?text=${encodedMessage}`, '_blank')
  }

  return (
    <div style={{ fontFamily: "Arial, sans-serif", backgroundColor: "#f5f5f5", minHeight: "100vh" }}>
      {/* Header */}
      <header style={{ backgroundColor: "#ff69b4", color: "white", padding: "20px", textAlign: "center", boxShadow: "0 2px 5px rgba(0,0,0,0.1)" }}>
        <h1 style={{ margin: "0", fontSize: "32px" }}>🧸 TARMANIA STORE 🧸</h1>
        <p style={{ margin: "5px 0 0 0", fontSize: "14px" }}>Boneka Imut dan Berkualitas</p>
      </header>

      {/* Navbar */}
      <nav style={{ backgroundColor: "#333", padding: "15px", display: "flex", justifyContent: "space-between", alignItems: "center", color: "white" }}>
        <div style={{ fontSize: "18px", fontWeight: "bold" }}>Menu</div>
        <div style={{ fontSize: "14px" }}>📞 WA: {danaNumber}</div>
      </nav>

      {/* Main Content */}
      <main style={{ padding: "30px", maxWidth: "1200px", margin: "0 auto" }}>
        <h2 style={{ textAlign: "center", color: "#333", marginBottom: "30px" }}>Koleksi Boneka Kami</h2>
        
        {/* Product Grid - Otomatis nambah card ke samping/bawah */}
        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fit, minmax(140px, 1fr))",
          gap: "12px"
        }}>
          {products.map(product => (
            <div key={product.id} style={{
              backgroundColor: "white",
              borderRadius: "12px",
              overflow: "hidden",
              boxShadow: "0 4px 15px rgba(0,0,0,0.1)",
              textAlign: "center",
              transition: "all 0.3s ease",
              cursor: "pointer",
              display: "flex",
              flexDirection: "column",
              height: "100%"
            }}
            onClick={() => openDetail(product)}
            onMouseEnter={(e) => {
              e.currentTarget.style.transform = "translateY(-8px)";
              e.currentTarget.style.boxShadow = "0 8px 25px rgba(255,105,180,0.3)";
            }}
            onMouseLeave={(e) => {
              e.currentTarget.style.transform = "translateY(0)";
              e.currentTarget.style.boxShadow = "0 4px 15px rgba(0,0,0,0.1)";
            }}>
              <div style={{ position: "relative", overflow: "hidden", height: "120px", backgroundColor: "#f0f0f0" }}>
                <img src={`/${product.image}`} alt={product.name} style={{ width: "100%", height: "100%", objectFit: "cover", transition: "transform 0.3s ease" }} 
                onMouseEnter={(e) => e.target.style.transform = "scale(1.05)"}
                onMouseLeave={(e) => e.target.style.transform = "scale(1)"}
                onError={(e) => e.target.style.display = "none"}/>
                <div style={{ position: "absolute", top: "10px", right: "10px", backgroundColor: "#ff69b4", color: "white", padding: "5px 12px", borderRadius: "20px", fontSize: "12px", fontWeight: "bold" }}>
                  {product.stock}
                </div>
              </div>
              <div style={{ padding: "10px", flex: 1, display: "flex", flexDirection: "column", justifyContent: "space-between" }}>
                <div>
                  <h3 style={{ color: "#333", margin: "0 0 4px 0", fontSize: "13px", fontWeight: "bold" }}>{product.name}</h3>
                  <p style={{ color: "#ff69b4", fontSize: "14px", fontWeight: "bold", margin: "4px 0" }}>
                    Rp {product.sizes.S.toLocaleString('id-ID')}
                  </p>
                  <div style={{ color: "#999", fontSize: "9px", margin: "4px 0 0 0" }}>
                    ⭐⭐⭐⭐⭐ (45 reviews)
                  </div>
                </div>
                <button
                  style={{
                    backgroundColor: "#ff69b4", 
                    color: "white", 
                    border: "none", 
                    padding: "6px 12px",
                    borderRadius: "8px", 
                    cursor: "pointer", 
                    fontSize: "11px",
                    marginTop: "8px",
                    transition: "all 0.3s ease",
                    width: "100%"
                  }}
                  onMouseEnter={(e) => {
                    e.target.style.backgroundColor = "#ff1493";
                    e.target.style.transform = "scale(1.05)";
                  }}
                  onMouseLeave={(e) => {
                    e.target.style.backgroundColor = "#ff69b4";
                    e.target.style.transform = "scale(1)";
                  }}
                >
                  👀 Lihat Detail
                </button>
              </div>
            </div>
          ))}
        </div>

        {/* Modal Detail */}
        {selectedProduct && (
          <div style={{ position: "fixed", top: 0, left: 0, right: 0, bottom: 0, backgroundColor: "rgba(0,0,0,0.7)", display: "flex", justifyContent: "center", alignItems: "center", zIndex: 1000, padding: "20px" }} onClick={closeDetail}>
            <div style={{ backgroundColor: "white", borderRadius: "15px", padding: "30px", maxWidth: "600px", width: "100%", maxHeight: "90vh", overflowY: "auto", position: "relative" }} onClick={(e) => e.stopPropagation()}>
              <button onClick={closeDetail} style={{ position: "absolute", top: "15px", right: "15px", backgroundColor: "transparent", border: "none", fontSize: "24px", cursor: "pointer", color: "#999" }}>✕</button>
              <img src={`/${selectedProduct.image}`} alt={selectedProduct.name} style={{ width: "100%", height: "280px", objectFit: "cover", borderRadius: "8px", marginBottom: "20px" }} 
              onError={(e) => {
                e.target.style.display = "none";
              }}/>
              <h2 style={{ color: "#333", textAlign: "center", marginBottom: "10px" }}>{selectedProduct.name}</h2>
              <p style={{ textAlign: "center", color: "#4CAF50", fontWeight: "bold", marginBottom: "20px" }}>✓ {selectedProduct.stock}</p>
              
              <div style={{ backgroundColor: "#f9f9f9", padding: "15px", borderRadius: "8px", marginBottom: "20px" }}>
                <h3 style={{ fontSize: "16px" }}>📝 Deskripsi Produk</h3>
                <p style={{ color: "#666", lineHeight: "1.6" }}>{selectedProduct.description}</p>
              </div>

              <div style={{ marginBottom: "20px" }}>
                <h3 style={{ fontSize: "16px" }}>📏 Pilih Ukuran</h3>
                <div style={{ display: "flex", gap: "10px" }}>
                  {Object.entries(selectedProduct.sizes).map(([size, price]) => (
                    <button key={size} onClick={() => setSelectedSize(size)} style={{ flex: 1, padding: "10px", borderRadius: "8px", cursor: "pointer", border: selectedSize === size ? "2px solid #ff69b4" : "1px solid #ddd", backgroundColor: selectedSize === size ? "#fff0f5" : "white" }}>
                      <b>{size}</b><br/>{price.toLocaleString('id-ID')}
                    </button>
                  ))}
                </div>
              </div>

              <div style={{ backgroundColor: "#fff0f5", padding: "15px", borderRadius: "8px", textAlign: "center", marginBottom: "20px" }}>
                <div style={{ color: "#ff69b4", fontSize: "24px", fontWeight: "bold" }}>Rp {selectedProduct.sizes[selectedSize].toLocaleString('id-ID')}</div>
              </div>

              <div style={{ display: "flex", gap: "10px" }}>
                <button onClick={orderViaDana} style={{ flex: 1, backgroundColor: "#ff69b4", color: "white", border: "none", padding: "15px", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}>💰 DANA</button>
                <button onClick={orderViaCOD} style={{ flex: 1, backgroundColor: "#4CAF50", color: "white", border: "none", padding: "15px", borderRadius: "8px", fontWeight: "bold", cursor: "pointer" }}>🚚 COD</button>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Section Lokasi Toko */}
      <section style={{ backgroundColor: "white", padding: "50px 30px", marginTop: "50px" }}>
        <div style={{ maxWidth: "1200px", margin: "0 auto" }}>
          <h2 style={{ textAlign: "center", color: "#333", marginBottom: "50px", fontSize: "32px", fontWeight: "bold" }}>📍 Kunjungi Toko Kami</h2>
          
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "30px" }}>
            {/* Kartu Informasi Toko */}
            <div style={{
              backgroundColor: "#fff0f5",
              borderRadius: "15px",
              padding: "30px",
              boxShadow: "0 8px 25px rgba(255,105,180,0.2)",
              border: "2px solid #ff69b4"
            }}>
              <h3 style={{ color: "#ff69b4", fontSize: "24px", fontWeight: "bold", marginBottom: "20px" }}>🧸 TARMANIA STORE</h3>
              
              <div style={{ marginBottom: "15px" }}>
                <p style={{ color: "#666", fontSize: "14px", lineHeight: "1.8" }}>
                  <strong>📌 Alamat:</strong><br/>
                  Toko kami beralamat di lokasi yang strategis dan mudah dijangkau di tengah kota. Nyaman untuk dikunjungi keluarga Anda.
                </p>
              </div>

              <div style={{ marginBottom: "15px" }}>
                <p style={{ color: "#666", fontSize: "14px", lineHeight: "1.8" }}>
                  <strong>⏰ Jam Operasional:</strong><br/>
                  Senin - Minggu: 09:00 - 18:00 WIB<br/>
                  <span style={{ fontSize: "12px", color: "#999" }}>Istirahat: 12:00 - 13:00</span>
                </p>
              </div>

              <div style={{ marginBottom: "15px" }}>
                <p style={{ color: "#666", fontSize: "14px", lineHeight: "1.8" }}>
                  <strong>📞 Hubungi Kami:</strong><br/>
                  WhatsApp: 0812-9494-2081<br/>
                  Telepon: 0812-9494-2081
                </p>
              </div>

              <div style={{ marginBottom: "15px" }}>
                <p style={{ color: "#666", fontSize: "14px", lineHeight: "1.8" }}>
                  <strong>💳 Metode Pembayaran:</strong><br/>
                  💰 DANA | 💵 Transfer Bank<br/>
                  🚚 COD (Cash On Delivery)
                </p>
              </div>

              <button 
                onClick={() => window.open('https://maps.app.goo.gl/bv2xBewTZnfZijvq8', '_blank')}
                style={{
                  width: "100%",
                  backgroundColor: "#ff69b4",
                  color: "white",
                  border: "none",
                  padding: "15px",
                  borderRadius: "10px",
                  fontSize: "16px",
                  fontWeight: "bold",
                  cursor: "pointer",
                  transition: "all 0.3s ease",
                  marginTop: "20px"
                }}
                onMouseEnter={(e) => {
                  e.target.style.backgroundColor = "#ff1493";
                  e.target.style.transform = "scale(1.05)";
                  e.target.style.boxShadow = "0 8px 20px rgba(255,105,180,0.4)";
                }}
                onMouseLeave={(e) => {
                  e.target.style.backgroundColor = "#ff69b4";
                  e.target.style.transform = "scale(1)";
                  e.target.style.boxShadow = "none";
                }}
              >
                🗺️ Buka di Google Maps
              </button>
            </div>

            {/* Kartu Maps Embedded */}
            <div style={{
              borderRadius: "15px",
              overflow: "hidden",
              boxShadow: "0 8px 25px rgba(0,0,0,0.15)"
            }}>
              <iframe 
                src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3960.6343947456217!2d107.61905752346937!3d-6.9714999!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x2e68e6b3c3c3c3c3%3A0x1!2sTARMANIA%20STORE!5e0!3m2!1sid!2sid!4v1234567890"
                width="100%"
                height="400"
                style={{ border: "none" }}
                allowFullScreen=""
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
              ></iframe>
            </div>
          </div>

          {/* Info Tambahan */}
          <div style={{
            backgroundColor: "#fff0f5",
            borderRadius: "15px",
            padding: "25px",
            marginTop: "30px",
            border: "2px solid #ffb3d9",
            textAlign: "center"
          }}>
            <h3 style={{ color: "#ff69b4", marginBottom: "15px" }}>✨ Mengapa Berkunjung ke Toko Kami?</h3>
            <div style={{
              display: "grid",
              gridTemplateColumns: "repeat(auto-fit, minmax(150px, 1fr))",
              gap: "20px",
              textAlign: "center"
            }}>
              <div>
                <p style={{ fontSize: "24px", marginBottom: "10px" }}>🎁</p>
                <p style={{ color: "#666", fontSize: "13px", fontWeight: "bold" }}>Koleksi Lengkap & Update</p>
              </div>
              <div>
                <p style={{ fontSize: "24px", marginBottom: "10px" }}>👀</p>
                <p style={{ color: "#666", fontSize: "13px", fontWeight: "bold" }}>Lihat Boneka Langsung</p>
              </div>
              <div>
                <p style={{ fontSize: "24px", marginBottom: "10px" }}>💝</p>
                <p style={{ color: "#666", fontSize: "13px", fontWeight: "bold" }}>Harga Spesial Offline</p>
              </div>
              <div>
                <p style={{ fontSize: "24px", marginBottom: "10px" }}>🎯</p>
                <p style={{ color: "#666", fontSize: "13px", fontWeight: "bold" }}>Konsultasi Gratis</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer style={{ backgroundColor: "#333", color: "white", textAlign: "center", padding: "20px", marginTop: "40px" }}>
        <p>© 2025 TARMANIA STORE</p>
      </footer>
    </div>
  )
}