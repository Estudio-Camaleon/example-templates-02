// demos/p1/config.js
const config = {
  business: {
    name: "Librería Tinta & Papel",
    logo: "https://img.icons8.com/?size=100&id=94482&format=png&color=000000", // URL del logo (en blanco o transparente queda premium)
    logoHeight: "h-12", // Clase de Tailwind para controlar el tamaño en el Navbar (h-6, h-8, h-10, h-12)
    whatsapp: "549381XXXXXXX",
    location: "San Miguel de Tucumán",
  },
  hero: {
    title: "Tu próximo viaje comienza en la página correcta",
    subtitle:
      "Descubrí novelas, clásicos, textos escolares y papelería premium con envío a domicilio.",
    btnText: "Pedir Catálogo por WhatsApp",
    videoUrl: "./assets/videoexample.mp4", // Video de stock liviano de ejemplo
  },
  sections: [
    {
      type: "benefits", // Mapea automáticamente al ID para el scroll suave y crea el link "Beneficios"
      title: "¿Por qué elegir Tinta & Papel?",
      items: [
        {
          title: "Envíos a domicilio",
          desc: "Recibí tus libros sin moverte de casa en todo San Miguel de Tucumán.",
        },
        {
          title: "Encargues especiales",
          desc: "¿No encontrás un título? Lo conseguimos por vos en tiempo récord.",
        },
        {
          title: "Lista escolar completa",
          desc: "Mandanos tu lista por WhatsApp y te armamos el presupuesto al toque.",
        },
      ],
    },
    {
      type: "steps", // Mapea automáticamente al ID para el scroll suave y crea el link "Proceso"
      title: "Pedir tu lectura es así de fácil",
      items: [
        {
          step: "01",
          title: "Consultás Stock",
          desc: "Nos escribís por WhatsApp con los libros o materiales que necesitás.",
        },
        {
          step: "02",
          title: "Coordinamos",
          desc: "Te confirmamos disponibilidad y elegís tu método de pago favorito.",
        },
        {
          step: "03",
          title: "¡Y listo!",
          desc: "Te lo enviamos a la puerta de tu casa o lo pasás a retirar por el local.",
        },
      ],
    },
  ],
  footer: {
    text: "© 2026 Librería Tinta & Papel. Diseñado con el método LandingPage 72hs.",
  },
};
