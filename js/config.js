// ===========================================================
// ΡΥΘΜΙΣΕΙΣ — Αλλάξτε εδώ τα στοιχεία του σπιτιού.
// SETTINGS — Edit the house details here.
// ===========================================================
window.HOUSE = {
  // Ο σύνδεσμος της αγγελίας στο Airbnb (κενό "" = κρυφό κουμπί)
  // Προσωρινά κενό: η αγγελία στο Airbnb είναι σε αναστολή. Όταν ξανανοίξει, βάλτε πάλι:
  // "https://www.airbnb.gr/rooms/1600091288030232101"
  airbnbUrl: "",

  // Ο σύνδεσμος της σελίδας στο Booking.com (κενό "" = κρυφό κουμπί)
  bookingUrl: "https://www.booking.com/hotel/gr/green-house-schinias.html",

  // Στοιχεία επικοινωνίας (αφήστε κενό "" για να κρυφτεί το κουμπί)
  phone: "+30 697 404 6224",
  whatsapp: "306974046224", // αριθμός χωρίς + και κενά
  // Έτοιμο μήνυμα που ανοίγει στο WhatsApp, ώστε να φαίνεται για ποιο κατάλυμα σας γράφουν
  whatsappText: {
    el: "Γεια σας! Σας γράφω για το Green House Schinias (greenhouseschinias.gr). ",
    en: "Hello! I'm writing about Green House Schinias (greenhouseschinias.gr). ",
  },
  email: "manina.irvine@gmail.com",
  instagram: "",

  // Αριθμός Μητρώου Ακινήτου (εμφανίζεται κάτω κάτω στη σελίδα· κενό "" = κρυφό)
  ama: "00003650659",

  // Φωτογραφίες ανά χώρο, στον φάκελο images/. Η σειρά εδώ είναι η σειρά στο site.
  // Λεζάντα σε ελληνικά (el) και αγγλικά (en).
  photos: [
    { src: "images/living-01.jpg", el: "Σαλόνι", en: "Living room" },
    { src: "images/living-02.jpg", el: "Σαλόνι", en: "Living room" },
    { src: "images/living-03.jpg", el: "Σαλόνι", en: "Living room" },
    { src: "images/living-04.jpg", el: "Σαλόνι", en: "Living room" },
    { src: "images/living-05.jpg", el: "Σαλόνι", en: "Living room" },
    { src: "images/living-06.jpg", el: "Σαλόνι", en: "Living room" },
    { src: "images/living-07.jpg", el: "Σαλόνι", en: "Living room" },
    { src: "images/living-08.jpg", el: "Σαλόνι", en: "Living room" },
    { src: "images/living-09.jpg", el: "Σαλόνι", en: "Living room" },
    { src: "images/living-10.jpg", el: "Σαλόνι", en: "Living room" },
    { src: "images/living-11.jpg", el: "Σαλόνι", en: "Living room" },
    { src: "images/living-13.jpg", el: "Σαλόνι", en: "Living room" },
    { src: "images/living-16.jpg", el: "Σαλόνι", en: "Living room" },
    { src: "images/kitchen-01.jpg", el: "Κουζίνα", en: "Kitchen" },
    { src: "images/kitchen-02.jpg", el: "Κουζίνα", en: "Kitchen" },
    { src: "images/kitchen-03.jpg", el: "Κουζίνα", en: "Kitchen" },
    { src: "images/kitchen-04.jpg", el: "Κουζίνα", en: "Kitchen" },
    { src: "images/kitchen-05.jpg", el: "Κουζίνα", en: "Kitchen" },
    { src: "images/kitchen-06.jpg", el: "Κουζίνα", en: "Kitchen" },
    { src: "images/kitchen-07.jpg", el: "Κουζίνα", en: "Kitchen" },
    { src: "images/bedroom1-01.jpg", el: "Υπνοδωμάτιο 1 – διπλό κρεβάτι", en: "Bedroom 1 – queen bed" },
    { src: "images/bedroom1-02.jpg", el: "Υπνοδωμάτιο 1 – διπλό κρεβάτι", en: "Bedroom 1 – queen bed" },
    { src: "images/bedroom1-03.jpg", el: "Υπνοδωμάτιο 1 – διπλό κρεβάτι", en: "Bedroom 1 – queen bed" },
    { src: "images/bedroom1-04.jpg", el: "Υπνοδωμάτιο 1 – διπλό κρεβάτι", en: "Bedroom 1 – queen bed" },
    { src: "images/bedroom2-01.jpg", el: "Υπνοδωμάτιο 2 – δύο μονά κρεβάτια", en: "Bedroom 2 – two single beds" },
    { src: "images/bedroom2-02.jpg", el: "Υπνοδωμάτιο 2 – δύο μονά κρεβάτια", en: "Bedroom 2 – two single beds" },
    { src: "images/bedroom2-03.jpg", el: "Υπνοδωμάτιο 2 – δύο μονά κρεβάτια", en: "Bedroom 2 – two single beds" },
    { src: "images/bedroom2-04.jpg", el: "Υπνοδωμάτιο 2 – δύο μονά κρεβάτια", en: "Bedroom 2 – two single beds" },
    { src: "images/bedroom2-05.jpg", el: "Υπνοδωμάτιο 2 – δύο μονά κρεβάτια", en: "Bedroom 2 – two single beds" },
    { src: "images/bedroom2-06.jpg", el: "Υπνοδωμάτιο 2 – δύο μονά κρεβάτια", en: "Bedroom 2 – two single beds" },
    { src: "images/bedroom2-07.jpg", el: "Υπνοδωμάτιο 2 – δύο μονά κρεβάτια", en: "Bedroom 2 – two single beds" },
    { src: "images/bedroom2-08.jpg", el: "Υπνοδωμάτιο 2 – δύο μονά κρεβάτια", en: "Bedroom 2 – two single beds" },
    { src: "images/bath-01.jpg", el: "Μπάνιο με μπανιέρα", en: "Bathroom with bathtub" },
    { src: "images/halfbath-01.jpg", el: "Δεύτερη τουαλέτα", en: "Half bathroom" },
    { src: "images/balcony-01.jpg", el: "Μπαλκόνι", en: "Balcony" },
    { src: "images/balcony-02.jpg", el: "Μπαλκόνι", en: "Balcony" },
    { src: "images/balcony-03.jpg", el: "Μπαλκόνι", en: "Balcony" },
    { src: "images/garden-01.jpg", el: "Ο ιδιωτικός κήπος", en: "The private garden" },
    { src: "images/garden-02.jpg", el: "Ο ιδιωτικός κήπος", en: "The private garden" },
    { src: "images/garden-03.jpg", el: "Ο ιδιωτικός κήπος", en: "The private garden" },
    { src: "images/garden-04.jpg", el: "Ο ιδιωτικός κήπος", en: "The private garden" },
    { src: "images/garden-05.jpg", el: "Ο ιδιωτικός κήπος", en: "The private garden" },
    { src: "images/garden-06.jpg", el: "Ο ιδιωτικός κήπος", en: "The private garden" },
    { src: "images/garden-07.jpg", el: "Ο ιδιωτικός κήπος", en: "The private garden" },
    { src: "images/garden-08.jpg", el: "Ο ιδιωτικός κήπος", en: "The private garden" },
    { src: "images/garden-10.jpg", el: "Ο ιδιωτικός κήπος", en: "The private garden" },
    { src: "images/extra-01.jpg", el: "Green House Schinias", en: "Green House Schinias" },
    { src: "images/extra-02.jpg", el: "Green House Schinias", en: "Green House Schinias" },
  ],
};
