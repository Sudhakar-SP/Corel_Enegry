/**
 * Therapy content. Descriptions come from the client brochure.
 * Items marked `generic: true` had no description in the brochure and use a short,
 * neutral explanation. Please have the client review/replace those.
 */
export const categories = [
  { id: 'all', label: 'All therapies' },
  { id: 'energy', label: 'Energy healing' },
  { id: 'vibration', label: 'Sound, crystal & scent' },
  { id: 'mind', label: 'Mind & spirit' },
  { id: 'body', label: 'Body therapies' },
  { id: 'natural', label: 'Natural remedies' },
  { id: 'space', label: 'Space correction' },
];

export const therapies = [
  {
    id: 'reiki',
    name: 'Reiki Healing',
    category: 'energy',
    icon: 'Hand',
    short:
      'A Japanese energy-healing therapy, in which universal energy is said to pass from the practitioner’s palms to the client.',
    details: [
      'Reiki is a Japanese therapy relating to energy healing. Proponents say it works through the transfer of universal energy from the practitioner’s palms to the client.',
      'Dr. Niraimathi is a certified Reiki master, and teaches Reiki through both on-class and online modes.',
    ],
  },
  {
    id: 'pranic',
    name: 'Pranic Healing',
    category: 'energy',
    icon: 'Wind',
    short:
      'A holistic energy treatment developed by Master Choa Kok Sui that works with the life force, “prana”, without physical contact.',
    details: [
      'Pranic Healing is a holistic energy treatment method developed by Master Choa Kok Sui. It focuses on harnessing the life force, known as “prana”, to support physical and emotional well-being, without the need for physical contact.',
    ],
    link: { label: 'See the full Pranic Healing section', target: 'pranic' },
  },
  {
    id: 'aura',
    name: 'Aura Therapy',
    category: 'energy',
    icon: 'Orbit',
    short:
      'Designed to bring imbalances in the aura back into physical, mental, emotional and spiritual balance.',
    details: [
      'Just as the earth has a magnetic field, so does every living being and thing. This is the aura. Everything in the universe is made of energy, and every atom has a vibration. Holistically this is called the aura, and in scientific terms, the electromagnetic field.',
      'The aura’s purpose is described as protecting the physical body and keeping away negative vibrations.',
      'Aura therapy is a non-invasive, energy-frequency-based approach drawing on quantum theory. Practitioners describe it as supporting the absorption and emission of electromagnetic energy by cells and organs, relieving stress at the cellular level and encouraging a return to homeostasis, the healthy metabolic state.',
    ],
  },
  {
    id: 'acupuncture',
    name: 'Acupuncture',
    category: 'body',
    icon: 'Target',
    generic: true,
    short:
      'A traditional practice that uses fine needles at specific points on the body to support balance and well-being.',
    details: [
      'Acupuncture is a traditional practice in which fine needles are placed at specific points on the body to support balance and well-being.',
      'Dr. Niraimathi holds an MD (Acu.) and practises acupuncture as part of her work in alternative medicine.',
    ],
  },
  {
    id: 'acupressure',
    name: 'Acupressure',
    category: 'body',
    icon: 'Fingerprint',
    generic: true,
    short:
      'A hands-on practice that applies gentle pressure to specific points on the body to encourage relaxation and balance.',
    details: [
      'Acupressure is a hands-on practice that applies gentle pressure to specific points on the body to encourage relaxation and balance.',
    ],
  },
  {
    id: 'reflexology',
    name: 'Reflexology',
    category: 'body',
    icon: 'Footprints',
    generic: true,
    short:
      'A pressure technique, usually on the feet and hands, based on the idea that these points relate to other parts of the body.',
    details: [
      'Reflexology applies gentle pressure, usually to the feet and hands, based on the idea that points there relate to different parts of the body. It is widely enjoyed as a way to relax deeply.',
    ],
  },
  {
    id: 'sound',
    name: 'Sound Healing',
    category: 'vibration',
    icon: 'AudioWaveform',
    short:
      'Healing sounds, music and instruments that gently awaken body, mind, soul and spirit.',
    details: [
      'Sound healing combines different healing sounds, music and sound healing instruments to improve multidimensional well-being, creating an experience in which all layers of our luminous energy field (body, mind, soul and spirit) are awakened gently and lovingly.',
      'Integral sound healing is highly effective at triggering the relaxation response, which counters the many symptoms caused by chronic stress while helping to balance the whole being.',
      'Techniques are delivered using instruments such as Tibetan and crystal singing bowls, gongs, drums and tuning forks, in a one-on-one session or a sound bath. Easy-to-play instruments can be used on the body and off the body, along with vocal sounds and tones.',
    ],
  },
  {
    id: 'crystal',
    name: 'Crystal Healing',
    category: 'vibration',
    icon: 'Gem',
    short:
      'Crystals and stones are used as conduits for healing energy, according to those who practise it.',
    details: [
      'Crystal healing is an alternative technique that is said to tap into natural healing energy, using crystals and other stones.',
      'Proponents believe crystals act as conduits for healing, enabling positive energy to flow into the body as negative energy flows out, and that crystals and gemstones have properties that support healing.',
    ],
  },
  {
    id: 'buddha',
    name: 'Buddha Healing',
    category: 'energy',
    icon: 'Flower2',
    short:
      'Lama Fera, an energy-healing technique used by Buddhist monks of the Himalayas for centuries.',
    details: [
      'Lama Fera healing is an exceptionally powerful and quick energy-healing technique, used by Buddhist monks of the Himalayas for centuries. It is a unique therapy that cleanses the energy flow system of the body, working on a mental, physical, emotional and spiritual level.',
    ],
    points: [
      'Helps in working through difficult problems in life',
      'Promotes positive energy, strength and radiance',
      'Balances physical and spiritual energy',
      'Frees self and others from tension',
    ],
  },
  {
    id: 'shamanic',
    name: 'Shamanic Healing',
    category: 'energy',
    icon: 'Leaf',
    short:
      'Links you to the healing energies used by the Guarani tribe of the Amazon jungle.',
    details: [
      'This healing links you to the divine and powerful healing energies used by the Guarani tribe of the Amazon jungle. Under this healing system, you are equipped to:',
    ],
    points: [
      'Protect yourself from negative energies',
      'Purify food, water and more',
      'Make wise decisions',
      'Release spirits',
      'Connect to your Akashic records',
    ],
  },
  {
    id: 'qwanyin',
    name: 'Qwan Yin Healing',
    category: 'energy',
    icon: 'Heart',
    short:
      'Magnified Healing: a higher-vibration energy of love, brought by Kwan Yin, goddess of mercy, compassion and forgiveness.',
    details: [
      'Magnified Healing is a fifth higher-vibrational frequency of healing energy, the energy of love. It is said to have been brought to Earth by Kwan Yin, the Chinese goddess of mercy, compassion and forgiveness. This energy healing was introduced to Katherine Anderson and Gisèle King in the 1980s.',
      'In Buddhist legend, Kwan Yin is a woman who helps humans who are suffering and in need of help. She is sometimes referred to as Thara Devi and Kali.',
    ],
    points: ['Karma clearance'],
  },
  {
    id: 'hypnosis',
    name: 'Hypnosis',
    category: 'mind',
    icon: 'Eye',
    short:
      'A changed state of awareness and deep relaxation that allows for improved focus and concentration.',
    details: [
      'Hypnosis, also called hypnotherapy, is a changed state of awareness and increased relaxation that allows for improved focus and concentration. It is usually done with guidance, using verbal repetition and mental images. During hypnosis, most people feel calm and relaxed.',
      'Hypnotherapy is a form of psychotherapy that uses hypnosis to help with a health concern, symptoms or behaviour. It is generally considered relatively safe, and may help with anxiety, post-surgical pain, insomnia, PTSD, addiction, IBS and more. It can also help you cope with pain and gain more self-control over it.',
    ],
  },
  {
    id: 'aroma',
    name: 'Aromatherapy',
    category: 'vibration',
    icon: 'Droplets',
    short:
      'The use of essential oils from plants, such as lavender, rosemary, sweet orange and chamomile.',
    details: [
      'Aromatherapy is the use of essential oils from plants for healing. Although the word “aroma” suggests the oils are inhaled, they can also be massaged into the skin, or rarely, taken by mouth. These oils include lavender, rosemary, sweet orange and chamomile.',
    ],
    note: 'Never take essential oils by mouth without specific instruction from a trained and qualified specialist.',
  },
  {
    id: 'geopathic',
    name: 'Geopathic Stress Correction',
    category: 'space',
    icon: 'Compass',
    short:
      'Scanning homes and workplaces for negative radiation beneath the surface and correcting it with simple measures.',
    details: [
      'Geopathic stress in a living place is described as being like sitting inside an invisible furnace. Its effects are invisible, and the issues are said to persist despite whatever remedial measures have been tried.',
      'In Geopathic Stress Correction, the place is scanned for negative radiation beneath the surface of houses and business places, and the unwanted effects are addressed with corrective measures that are simple and efficient.',
    ],
  },
  {
    id: 'house',
    name: 'House Cleansing',
    category: 'space',
    icon: 'Home',
    short:
      'A technique to restore balance to the energy of your home, which is shaped by our emotions and feelings.',
    details: [
      'House cleansing is a special technique to rectify energy imbalances in the house. We know that we are influenced by emotions and related energies, and the same emotions and feelings can also affect the aura of our home.',
    ],
  },
  {
    id: 'prediction',
    name: 'Prediction Cards',
    category: 'mind',
    icon: 'Sparkles',
    short:
      'A unique Egyptian Tarot reading that invites you to see beyond the truths you already know.',
    details: [
      'Travel in mind to the time of the ancient Egyptians among the pyramids. This unique Tarot reading helps you see beyond the truths you already know, with readings on love, work, health and money.',
    ],
    note: 'Readings are offered for reflection and guidance.',
  },
  {
    id: 'akashic',
    name: 'Akashic Records',
    category: 'mind',
    icon: 'BookOpen',
    short:
      'A compendium of the “memories” of all events, actions, thoughts and feelings, imprinted on the astral light.',
    details: [
      'In occultism, the Akashic record is a compendium of pictorial records, or “memories”, of all events, actions, thoughts and feelings that have occurred since the beginning of time. They are said to be imprinted on Akasha, the astral light, which spiritualists describe as a fluid ether beyond the range of human senses.',
      'The Akashic records are reputedly accessible to certain select individuals.',
    ],
  },
  {
    id: 'hunkara',
    name: 'Hunkara with Haleem',
    category: 'energy',
    icon: 'Brain',
    short:
      'A technique to activate brain power, memory and understanding by working with the chanakya points.',
    details: [
      'Hunkara with Haleem is a unique technique to activate brain power, memory and understanding through the chanakya points. It is the 8th part of Lama Fera, which Dr. S. K. Saini developed and divided into 9 parts, later separating them into individual healing techniques so they can be used according to need.',
      'According to the birth chart, we have different aspects of life, and the 8th aspect is wisdom. Hunkara with Haleem is said to enhance wisdom and activate the Chanakya buddhi across three parts of the brain: the conscious, the unconscious and the subconscious.',
    ],
  },
  {
    id: 'vegetable',
    name: 'Vegetable Therapy',
    category: 'natural',
    icon: 'Carrot',
    generic: true,
    short:
      'A natural wellness practice that makes use of vegetables as part of a healthy lifestyle.',
    details: [
      'Vegetable therapy is a natural wellness practice that makes use of vegetables as part of a healthy lifestyle. Dr. Niraimathi practises it as part of her work in alternative medicine.',
    ],
  },
  {
    id: 'salt',
    name: 'Bio-tissue Salt Therapy',
    category: 'natural',
    icon: 'FlaskConical',
    generic: true,
    short:
      'A natural approach built around mineral tissue salts, offered as part of a balanced wellness routine.',
    details: [
      'Bio-tissue salt therapy is a natural approach built around mineral tissue salts, offered as part of a balanced wellness routine. Dr. Niraimathi practises it as part of her work in alternative medicine.',
    ],
  },
  {
    id: 'flower',
    name: 'Flower Medicine',
    category: 'natural',
    icon: 'Flower',
    generic: true,
    short:
      'A gentle natural practice that uses flowers and flower essences to support emotional balance.',
    details: [
      'Flower medicine is a gentle natural practice that uses flowers and flower essences to support emotional balance. Dr. Niraimathi practises it as part of her work in alternative medicine.',
    ],
  },
  {
    id: 'magneto',
    name: 'Magnetotherapy',
    category: 'body',
    icon: 'Magnet',
    generic: true,
    short:
      'A practice that uses magnets on or near the body to support comfort and relaxation.',
    details: [
      'Magnetotherapy is a practice that uses magnets placed on or near the body to support comfort and relaxation. Dr. Niraimathi practises it as part of her work in alternative medicine.',
    ],
  },
];
