/**
 * ALL IMAGE REFERENCES LIVE HERE.
 * To replace a photo, change its URL, or copy a file into /public/images and
 * use a path such as '/images/my-photo.jpg'.
 * If a URL fails to load, the site shows a soft placeholder instead of a broken image.
 */
const u = (id, w = 900) =>
  `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=${w}&q=75`;

export const images = {
  hero: u('1545389336-cf090694435e', 1400),
  doctor: '/images/dr-niraimathi.jpg', // add the doctor's portrait here
  pranic: u('1506126613408-eca07ce68773', 1200),
};

// One image per therapy, keyed by therapy id (see therapies.js)
export const therapyImages = {
  reiki: u('1544367567-0f2fcb009e0b'),
  pranic: u('1545389336-cf090694435e'),
  aura: u('1519681393784-d120267933ba'),
  acupuncture: u('1512290923902-8a9f81dc236c'),
  acupressure: u('1544161515-4ab6ce6db874'),
  reflexology: u('1540555700478-4be289fbecef'),
  sound: u('1591228127791-8e2eaef098d3'),
  crystal: u('1604881991720-f91add269bed'),
  buddha: u('1474557157379-8aa74a6ef541'),
  shamanic: u('1441974231531-c6227db76b6e'),
  qwanyin: u('1507525428034-b723cf961d3e'),
  hypnosis: u('1602874801007-bd36c3d9f3e8'),
  aroma: u('1608571423902-eed4a5ad8108'),
  geopathic: u('1500530855697-b586d89ba3ee'),
  house: u('1493809842364-78817add7ffb'),
  prediction: u('1590845947698-8924d7409b56'),
  akashic: u('1512820790803-83ca734da794'),
  hunkara: u('1470252649378-9c29740c9fa8'),
  vegetable: u('1540420773420-3366772f4999'),
  salt: u('1515586000433-45406d8e6662'),
  flower: u('1490750967868-88aa4486c946'),
  magneto: u('1519823551278-64ac92734fb1'),
};
