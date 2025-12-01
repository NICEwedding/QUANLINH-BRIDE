/* config.js - cấu hình dễ chỉnh
   Nếu anh có iframe embed chính xác từ Google Maps (Share > Embed a map),
   paste src vào mapEmbed. Nếu không, mapEmbed để trống và script sẽ
   hiển thị một bản đồ tìm kiếm bằng mapUrl.
*/
const WEDDING_CONFIG = {
  groomName: "Đình Quân  ",
  brideName: "Hải Linh ",

  weddingDate: "12/13/2025  17:00:00",
  location: "XPRQ+759, La Dương, Hà Đông, Hà Nội",

  // link mở ngoài (mở app Google Maps trên điện thoại)
  mapUrl: "https://maps.app.goo.gl/RiHYhzBckrTR1kd29",

  // link embed hiển thị trực tiếp trong trang
  mapEmbed: "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d5223.799458571011!2d105.7379929!3d20.9906606!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3134530bcfad3eeb%3A0xf5653606e9f9839e!2zTmjDoCBWxINuIEjDs2EgVGjDtG4gTGEgRMawxqFuZw!5e1!3m2!1svi!2s!4v1764614545567!5m2!1svi!2s",
  heroImage: "assets/hero-cover.jpg",
  doorLeft: "assets/A.png",
  doorRight: "assets/B.png",

  music: "assets/Music.mp3",

  effectImage: "assets/effect.png",
  effectEnabled: true,

  videoUrl: "https://www.youtube.com/embed/KjhjD_Xf9Ig",

  gallery: [
    {src:"assets/g1.jpg"},
    {src:"assets/g2.jpg"},
    {src:"assets/g3.jpg"},
    {src:"assets/g4.jpg"},
    {src:"assets/g5.jpg"},
    {src:"assets/g6.jpg"},
    {src:"assets/g7.jpg"},
    {src:"assets/g8.jpg"},
    {src:"assets/g9.jpg"},
    {src:"assets/g10.jpg"},
	{src:"assets/g11.jpg"},
    {src:"assets/g12.jpg"},
    {src:"assets/g13.jpg"},
    {src:"assets/g14.jpg"},
	{src:"assets/g15.jpg"},
    {src:"assets/g16.jpg"}
  ],

  invitation: {
    groomSide: {
      avatar: "assets/g1.jpg",
      name: " Đình Quân",
      parents: "-<br>Mẹ: Nguyễn Thị Hồng",
      address: "Địa chỉ:lk316- no06 -lk27/28 -Dương Nội "
    },
    brideSide: {
      avatar: "assets/g2.jpg",
      name: "Hải Linh",
      parents: "Bố: Mai Quang Hân<br>Mẹ: Nguyễn Thị Lơ",
      address: "Địa chỉ: số nhà 153 đường 72, Dương Nội "
    }
  },

  qr: [
    {src: "assets/QR01.jpg", title: "NGUYEN DINH QUAN ", info: "Chân thành cảm ơn"},
    {src: "assets/QR02.jpg", title: "MAI THI HAI LINH", info: "Chân thành cảm ơn"}
  ],
};
