/* =========================================================
   DỮ LIỆU DỰ ÁN — sửa nội dung tại đây là trang tự cập nhật
   - thumb: ảnh hiển thị ở trang "Tác phẩm"
   - category: brand | product | ip | web (dùng cho bộ lọc)
   - blocks: các khối nội dung bên phải trang chi tiết
     type: "image" | "banner" | "values" | "colors"
   ========================================================= */
window.PROJECTS = [
  {
    id: "mountlis",
    title: "Mountlis",
    category: "brand",
    thumb: "assets/work1.jpg",
    file: "001",
    type: "Thời trang",
    date: "2024.03",
    background: "Thương hiệu thời trang mùa đông,<br/>phong cách đô thị trẻ trung.",
    goal: "Xây dựng ấn phẩm lookbook<br/>và hệ thống poster chiến dịch.",
    notes: ["Bối cảnh thương hiệu", "Ý tưởng chiến dịch", "Thiết kế poster", "Ứng dụng truyền thông"],
    blocks: [
      { type: "image", src: "assets/work1.jpg", fit: "contain", bg: "#e9e6df" },
      { type: "banner", title: "Mountlis", sub: "Chiến dịch Thu Đông", bg: "#d7266f" }
    ]
  },
  {
    id: "heti-c",
    title: "Heti C",
    category: "brand",
    thumb: "assets/work2.jpg",
    file: "002",
    type: "Thương hiệu mỹ phẩm",
    date: "2024.08",
    background: "Thành lập năm 2018,<br/>cung cấp chăm sóc da cá nhân hóa.",
    goal: "Xây dựng nhận diện chuyên nghiệp, hài hòa;<br/>thống nhất bao bì, hình ảnh và cẩm nang.",
    notes: ["Bối cảnh kinh doanh", "Chiến lược thương hiệu", "Thiết kế logo", "Ứng dụng thương hiệu"],
    blocks: [
      { type: "image", src: "assets/heti-hero.jpg" },
      { type: "banner", title: "Heti C", sub: "Est. 2018", bg: "#2b2a27" },
      {
        type: "values",
        items: [
          { top: "Chuyên nghiệp<br/>&amp;<br/>Nhân văn", letter: "H", text: "Tạo nên sức căng giữa thị giác hiện đại và cảm xúc con người; hình khối hình học gặp gỡ tinh thần nhân văn cổ điển." },
          { top: "Lý trí<br/>&amp;<br/>Cảm xúc", letter: "e", text: "Rõ ràng và lý trí — truyền tải sự chuyên nghiệp và hiệu quả. Thanh lịch và cảm xúc — trân trọng trải nghiệm của khách hàng." },
          { top: "Đa dạng<br/>&amp;<br/>Bao dung", letter: "t", text: "Khách hàng đa dạng về hình ảnh và nhu cầu; thương hiệu đại diện cho thẩm mỹ của nhiều thế hệ cùng tồn tại." },
          { top: "Ngoài<br/>&amp;<br/>Trong", letter: "i", text: "Một mặt là kỹ thuật tiên tiến hỗ trợ khách hàng; mặt khác là sự quan tâm đến tinh thần — vẻ đẹp từ bên trong." },
          { top: "Cân bằng<br/>&amp;<br/>Hài hòa", letter: "C", text: "Cái đẹp là nghệ thuật của sự cân bằng. Mỗi giai đoạn đều tìm kiếm sự hài hòa — luôn trên hành trình theo đuổi cái đẹp." }
        ]
      },
      { type: "colors", items: [
        { hex: "F7F8F4", w: 1 }, { hex: "98793A", w: 1 }, { hex: "C6CDD4", w: 2 }, { hex: "3B2527", w: 2 }
      ] },
      { type: "image", src: "assets/heti-stack.jpg" }
    ]
  },
  {
    id: "tang-bag",
    title: "Thiếu Niên Thời",
    category: "product",
    thumb: "assets/work3.jpg",
    file: "003",
    type: "Sản phẩm văn hóa",
    date: "2023.11",
    background: "Dòng quà tặng lấy cảm hứng<br/>từ nghệ thuật cổ điển phương Đông.",
    goal: "Thiết kế túi vải và bộ sản phẩm<br/>lưu niệm mang tinh thần trẻ trung.",
    notes: ["Nghiên cứu văn hóa", "Ý tưởng hình ảnh", "Thiết kế hoa văn", "Ứng dụng sản phẩm"],
    blocks: [
      { type: "image", src: "assets/work3.jpg", fit: "contain", bg: "#ebe8e1" },
      { type: "colors", items: [
        { hex: "E8217A", w: 2 }, { hex: "2BC79A", w: 2 }, { hex: "F4E21C", w: 1 }, { hex: "F3E3D3", w: 1 }
      ] }
    ]
  }
];
