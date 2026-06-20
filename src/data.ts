export interface Dish {
  id: string;
  name: string;
  bengaliName: string;
  category: string;
  description: string;
  price: string;
  isVegetarian: boolean;
  isSignature?: boolean;
  image: string;
  pairing?: string;
  history?: string;
}

export interface ThaliCourse {
  step: number;
  courseName: string;
  bengaliTitle: string;
  dishName: string;
  description: string;
  significance: string;
  image: string;
}

export interface FishMarketItem {
  id: string;
  name: string;
  bengaliName: string;
  title: string;
  description: string;
  catchOrigin: string;
  legendaryPreps: string[];
  pairing: string;
  image: string;
}

export interface FestiveEvent {
  id: string;
  name: string;
  bengaliName: string;
  season: string;
  description: string;
  specialMenu: string[];
  highlight: string;
}

export interface Ingredient {
  name: string;
  bengaliName: string;
  origin: string;
  profile: string;
  description: string;
  image: string;
}

export interface Quote {
  bengali: string;
  pronunciation: string;
  english: string;
  authorOrContext: string;
}

export interface Review {
  id: string;
  name: string;
  location: string;
  date: string;
  rating: number;
  text: string;
  visitType: string;
}

export const SIGNATURE_DISHES: Dish[] = [
  {
    id: 'kosha-mangsho',
    name: 'Kosha Mangsho',
    bengaliName: 'কষা মাংস',
    category: 'Mutton Specialties',
    description: 'Slow-cooked velvety mutton curry with rich, dark gravy infused with mustard oil, whole spices, and caramelized onions.',
    price: '₹845',
    isVegetarian: false,
    isSignature: true,
    image: 'https://images.pexels.com/photos/28674566/pexels-photo-28674566.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    pairing: 'Best enjoyed with hot puffed Luchi or Basanti Pulao.',
    history: 'Originating from the traditional colonial clubs and heritage kitchens of Bengal, slow roasting (Koshano) over several hours creates its legendary dark color and fork-tender texture. Bangla Bhoj in Agartala has mastered this slow-braise technique to deliver an exact taste of the original.'
  },
  {
    id: 'chingri-malai-curry',
    name: 'Chingri Malai Curry',
    bengaliName: 'চিংড়ি মালাই কারি',
    category: 'Fish Specialties',
    description: 'Fresh jumbo river prawns simmered in a silken, spiced coconut milk gravy with hints of cinnamon and green cardamom.',
    price: '₹795',
    isVegetarian: false,
    isSignature: true,
    image: 'https://images.pexels.com/photos/32083366/pexels-photo-32083366.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    pairing: 'Pairs flawlessly with steamed Govindabhog Rice.',
    history: 'Believed to have Malaysian trade route influences ("Malai"), this dish became the crown jewel of elegant Bengali celebrations in Zamindar estates.'
  },
  {
    id: 'daab-chingri',
    name: 'Daab Chingri',
    bengaliName: 'ডাব চিংড়ি',
    category: 'Fish Specialties',
    description: 'Prawns mixed with mustard, green chillies, and tender coconut cream, baked inside a green coconut shell sealed with dough.',
    price: '₹825',
    isVegetarian: false,
    isSignature: true,
    image: 'https://images.pexels.com/photos/28125427/pexels-photo-28125427.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    pairing: 'Perfectly complemented by fragrant Steamed Rice.',
    history: 'An ingenious heritage creation where baking inside a fresh green coconut imparts a delicate natural sweetness that balances the pungent mustard paste.'
  },
  {
    id: 'daab-ilish',
    name: 'Daab Ilish',
    bengaliName: 'ডাব ইলিশ',
    category: 'Fish Specialties',
    description: 'Prime cut Hilsa fish steamed inside a green coconut with mustard, curd, and a drizzle of raw mustard oil.',
    price: '₹945',
    isVegetarian: false,
    isSignature: true,
    image: 'https://images.pexels.com/photos/17294717/pexels-photo-17294717.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    pairing: 'Served over hot white rice to absorb the mustard-coconut juices.',
    history: 'A grand tribute to the queen of fish, Ilish. The sealed coconut preserves the unmatched aroma of monsoon Hilsa.'
  },
  {
    id: 'bhapa-bhetki',
    name: 'Bhapa Bhetki',
    bengaliName: 'ভাপা ভেটকি',
    category: 'Fish Specialties',
    description: 'Fresh Bhetki fillets marinated in pungent mustard-poppy paste and steamed gently inside fresh banana leaves.',
    price: '₹745',
    isVegetarian: false,
    isSignature: true,
    image: 'https://images.pexels.com/photos/17294719/pexels-photo-17294719.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    pairing: 'Best savored with Steamed Rice and a pinch of raw green chilli.',
    history: 'The banana leaf wrap (Paturi/Bhapa) is an ancient Bengal culinary craft that infuses an earthy herbal note into the tender fish.'
  },
  {
    id: 'katla-kalia',
    name: 'Katla Kalia',
    bengaliName: 'কাতলা কালিয়া',
    category: 'Fish Specialties',
    description: 'Traditional rich and robust Katla fish curry cooked with yogurt, onion paste, raisins, and aromatic whole spices.',
    price: '₹595',
    isVegetarian: false,
    isSignature: true,
    image: 'https://images.pexels.com/photos/28674566/pexels-photo-28674566.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    pairing: 'An absolute favorite with Basanti Pulao or plain rice.',
    history: 'A fixture in classic wedding feasts (Biyebarir Kalia), known for its unmistakable festive aroma and rich vermilion oil floating on top.'
  },
  {
    id: 'shorshe-katla',
    name: 'Shorshe Katla',
    bengaliName: 'সর্ষে কাতলা',
    category: 'Fish Specialties',
    description: 'Thick cut Katla fish cooked in an exhilarating yellow and black mustard seed paste with generous splashes of mustard oil.',
    price: '₹585',
    isVegetarian: false,
    isSignature: true,
    image: 'https://images.pexels.com/photos/28125427/pexels-photo-28125427.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    pairing: 'Requires only fresh Steamed Rice for the perfect meal.',
    history: 'The ultimate symbol of comfort in Bengali homes, celebrating the fiery zest of indigenous Shorshe (mustard).'
  },
  {
    id: 'dak-bungalow-chicken',
    name: 'Dak Bungalow Chicken',
    bengaliName: 'ডাকবাংলো চিকেন',
    category: 'Chicken Preparations',
    description: 'Colonial heritage chicken curry slow-cooked with whole spices, quartered golden potatoes, and halved boiled eggs.',
    price: '₹645',
    isVegetarian: false,
    isSignature: true,
    image: 'https://images.pexels.com/photos/32083366/pexels-photo-32083366.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    pairing: 'Incredible with flaky Lachha Paratha or hot Luchi.',
    history: 'Created by Khansamas (cooks) in remote colonial British resthouses (Dak Bungalows) using rustic whole spices, local poultry, and country eggs.'
  },
  {
    id: 'aloo-posto',
    name: 'Aloo Posto',
    bengaliName: 'আলু পোস্ত',
    category: 'Vegetarian Delicacies',
    description: 'Diced potatoes dry-sauteed in a rich, nutty paste of freshly ground white poppy seeds and spicy green chillies.',
    price: '₹425',
    isVegetarian: true,
    isSignature: true,
    image: 'https://images.pexels.com/photos/17294717/pexels-photo-17294717.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    pairing: 'Served best with Biulir Dal (Urad Dal) and Steamed Rice.',
    history: 'Born during the historical 19th-century poppy cultivation era in Bengal, it quickly evolved into the absolute soul food of West Bengal.'
  },
  {
    id: 'shukto',
    name: 'Shukto',
    bengaliName: 'শুক্তো',
    category: 'Vegetarian Delicacies',
    description: 'A traditional bittersweet stew of assorted vegetables like bitter gourd, sweet potatoes, green plantains, and white radishes in a milky broth.',
    price: '₹395',
    isVegetarian: true,
    isSignature: true,
    image: 'https://images.pexels.com/photos/17294719/pexels-photo-17294719.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    pairing: 'Eaten at the very beginning of the lunch feast with warm rice.',
    history: 'Shukto acts as an Ayurvedic palate cleanser and digestive aid, preparing the taste buds for the rich courses that follow.'
  },
  {
    id: 'traditional-bengali-thali',
    name: 'Traditional Bengali Thali',
    bengaliName: 'হেরিটেজ বাঙালি থালি',
    category: 'Thali',
    description: 'The ultimate royal banquet featuring Shukto, Luchi, Chholar Dal, Jhuri Aloo Bhaja, Fish/Mutton Curry, Chutney, Papad, Mishti Doi, and Rosogolla.',
    price: '₹1249',
    isVegetarian: false,
    isSignature: true,
    image: 'https://images.pexels.com/photos/28125427/pexels-photo-28125427.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200',
    pairing: 'Complete meal served on traditional bell metal (Kansha) utensils.',
    history: 'Inspired by the grand autumn feast arrays hosted in Zamindar courtyard mansions during Durga Puja.'
  }
];

export const ALL_MENU_CATEGORIES = [
  'All',
  'Thali',
  'Fish Specialties',
  'Mutton Specialties',
  'Chicken Preparations',
  'Vegetarian Delicacies',
  'Traditional Bengali Breads',
  'Rice',
  'Desserts'
];

export const EXPANDED_MENU_ITEMS: Dish[] = [
  ...SIGNATURE_DISHES,
  {
    id: 'chholar-dal',
    name: 'Narkel Diye Chholar Dal',
    bengaliName: 'নারকেল দিয়ে ছোলার ডাল',
    category: 'Vegetarian Delicacies',
    description: 'Fragrant Bengal gram dal cooked with fried coconut tidbits, raisins, and tempered with ghee and cumin.',
    price: '₹345',
    isVegetarian: true,
    image: 'https://images.pexels.com/photos/28674566/pexels-photo-28674566.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    id: 'begun-basanti',
    name: 'Begun Basanti',
    bengaliName: 'বেগুন বাসন্তী',
    category: 'Vegetarian Delicacies',
    description: 'Tender eggplants cooked in a vibrant mustard and yogurt sauce with a touch of sweetness.',
    price: '₹365',
    isVegetarian: true,
    image: 'https://images.pexels.com/photos/17294717/pexels-photo-17294717.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    id: 'luchi',
    name: 'Phulko Luchi (4 pcs)',
    bengaliName: 'ফুলকো লুচি',
    category: 'Traditional Bengali Breads',
    description: 'Deep-fried, puffed, flaky flatbreads made of premium refined flour and ghee.',
    price: '₹140',
    isVegetarian: true,
    image: 'https://images.pexels.com/photos/28125427/pexels-photo-28125427.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    id: 'radhaballavi',
    name: 'Radhaballavi & Alur Dom',
    bengaliName: 'রাধাবল্লভী ও আলুর দম',
    category: 'Traditional Bengali Breads',
    description: 'Stuffed spiced lentil pooris paired with spicy baby potato curry.',
    price: '₹245',
    isVegetarian: true,
    image: 'https://images.pexels.com/photos/32083366/pexels-photo-32083366.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    id: 'basanti-pulao',
    name: 'Basanti Pulao',
    bengaliName: 'বাসন্তী পোলাও',
    category: 'Rice',
    description: 'Fragrant golden Govindabhog rice cooked with ghee, cashews, raisins, and saffron.',
    price: '₹325',
    isVegetarian: true,
    image: 'https://images.pexels.com/photos/17294719/pexels-photo-17294719.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    id: 'steamed-rice',
    name: 'Steamed Govindabhog Rice',
    bengaliName: 'গোবিন্দভোগ চালের ভাত',
    category: 'Rice',
    description: 'Highly aromatic, small-grained premium white rice from West Bengal.',
    price: '₹195',
    isVegetarian: true,
    image: 'https://images.pexels.com/photos/20184682/pexels-photo-20184682.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    id: 'mishti-doi',
    name: 'Khejurer Gur Mishti Doi',
    bengaliName: 'মিষ্টি দই',
    category: 'Desserts',
    description: 'Classic artisanal sweetened curd set in traditional earthen clay pots.',
    price: '₹185',
    isVegetarian: true,
    image: 'https://images.pexels.com/photos/17294717/pexels-photo-17294717.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    id: 'rosogolla',
    name: 'Nolen Gurer Rosogolla (2 pcs)',
    bengaliName: 'নলেন গুড়ের রসগোল্লা',
    category: 'Desserts',
    description: 'Spongy cottage cheese dumplings soaked in warm date palm jaggery syrup.',
    price: '₹160',
    isVegetarian: true,
    image: 'https://images.pexels.com/photos/17294719/pexels-photo-17294719.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    id: 'patishapta',
    name: 'Kheer Patishapta',
    bengaliName: 'ক্ষীর পাটিসাপটা',
    category: 'Desserts',
    description: 'Delicate rice flour crepes rolled around a glorious filling of reduced coconut kheer and jaggery.',
    price: '₹195',
    isVegetarian: true,
    image: 'https://images.pexels.com/photos/32083366/pexels-photo-32083366.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  }
];

export const THALI_JOURNEY_COURSES: ThaliCourse[] = [
  {
    step: 1,
    courseName: 'The Cleanser',
    bengaliTitle: 'শুক্তো ও তিতো',
    dishName: 'Shukto & Neem Begun',
    description: 'We begin with a gentle, milky broth of bittersweet vegetables. Traditional Bengali feasts hold that starting with a bitter profile awakens the digestive fire and purifies the palate.',
    significance: 'Balancing Ayurvedic principles of wellness before indulging in heavy proteins.',
    image: 'https://images.pexels.com/photos/17294719/pexels-photo-17294719.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    step: 2,
    courseName: 'The Crisp & Comfort',
    bengaliTitle: 'ডাল, লুচি ও ভাজা',
    dishName: 'Chholar Dal, Phulko Luchi & Jhuri Aloo Bhaja',
    description: 'Fluffy hot Luchis paired with rich Bengal gram dal laced with coconut chips, accompanied by ultra-crispy matchstick fried potatoes and fried brinjals.',
    significance: 'Representing the warm hospitality of family celebrations and joyful gatherings.',
    image: 'https://images.pexels.com/photos/28125427/pexels-photo-28125427.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    step: 3,
    courseName: 'The River Jewel',
    bengaliTitle: 'মাছের রাজা ইলিশ বা চিংড়ি',
    dishName: 'Daab Chingri or Shorshe Ilish',
    description: 'The crowning glory of Bengali cuisine. Fresh river prawns or prime monsoon Hilsa cooked with fresh mustard paste or baked in a tender green coconut shell.',
    significance: 'A testament to Bengal’s reverence for its rivers and delta heritage.',
    image: 'https://images.pexels.com/photos/32083366/pexels-photo-32083366.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    step: 4,
    courseName: 'The Royal Roast',
    bengaliTitle: 'কষা মাংস ও পোলাও',
    dishName: 'Kosha Mangsho & Basanti Pulao',
    description: 'Mutton slow-braised for hours in a thick, dark, caramelized onion gravy, served with sweet, saffron-infused golden Govindabhog pulao.',
    significance: 'The historic hallmark of Zamindari luxury and lavish Sunday family banquets.',
    image: 'https://images.pexels.com/photos/28674566/pexels-photo-28674566.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    step: 5,
    courseName: 'The Sweet Transition',
    bengaliTitle: 'চাটনি ও পাঁপড়',
    dishName: 'Aamshotto Khejur Chutney & Roasted Papad',
    description: 'A sticky, glossy sweet condiment made from mango leather, dates, and raisins, paired with crunchy papad to transition from savory to dessert.',
    significance: 'Signals the harmonious conclusion of the main savory dining courses.',
    image: 'https://images.pexels.com/photos/20184682/pexels-photo-20184682.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    step: 6,
    courseName: 'The Grand Finale',
    bengaliTitle: 'মিষ্টি দই ও রসগোল্লা',
    dishName: 'Khejurer Gur Mishti Doi & Nolen Gurer Rosogolla',
    description: 'Artisanal caramelized curd set in clay pots and pristine cottage cheese balls soaked in divine date-palm jaggery syrup.',
    significance: 'No Bengali meal is complete without sweetening the mouth ("Mukho Shuddhi").',
    image: 'https://images.pexels.com/photos/17294717/pexels-photo-17294717.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  }
];

export const FISH_MARKET_ITEMS: FishMarketItem[] = [
  {
    id: 'ilish',
    name: 'Ilish (Hilsa)',
    bengaliName: 'ইলিশ',
    title: 'The Queen of Rivers',
    description: 'Highly prized for its distinct, rich flavor and delicate, oil-rich texture. Sought after during the monsoon when it swims up from the bay.',
    catchOrigin: 'Gumti River & Meghna Delta, Tripura',
    legendaryPreps: ['Shorshe Ilish (Mustard Steam)', 'Bhapa Ilish', 'Daab Ilish', 'Ilish Machher Matha Diye Kochu Shak'],
    pairing: 'Pungent mustard oil gravy with hot steamed white rice.',
    image: 'https://images.pexels.com/photos/17294717/pexels-photo-17294717.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    id: 'chingri',
    name: 'Chingri (Jumbo Prawns)',
    bengaliName: 'চিংড়ি',
    title: 'The Royal Crustacean',
    description: 'Giant fresh river prawns with succulent, sweet meat and rich flavorful head butter that infuses gravies with incredible depth.',
    catchOrigin: 'Haora River & Gomati River, Tripura',
    legendaryPreps: ['Chingri Malai Curry', 'Daab Chingri', 'Chingri Machher Bati Chorchori'],
    pairing: 'Sweet coconut milk gravies and Basanti Pulao.',
    image: 'https://images.pexels.com/photos/32083366/pexels-photo-32083366.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    id: 'bhetki',
    name: 'Bhetki (Barramundi)',
    bengaliName: 'ভেটকি',
    title: 'The Continental Darling',
    description: 'Pristine white flaky fish with few bones, celebrated equally in traditional Bengali steams and colonial British club cutlets.',
    catchOrigin: 'Khowai River & Dumbur Lake, Tripura',
    legendaryPreps: ['Bhetki Paturi (Banana Leaf Steam)', 'Gandhoraj Bhetki', 'Classic Bhetki Fish Fry'],
    pairing: 'Infused with Gandhoraj lime or steamed in banana leaf wrap.',
    image: 'https://images.pexels.com/photos/17294719/pexels-photo-17294719.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    id: 'katla',
    name: 'Katla (Bengal Carp)',
    bengaliName: 'কাতলা',
    title: 'The Wedding Monarch',
    description: 'Large, meaty river carp known for its tender belly cuts (Peti) and rich taste that forms the foundation of festive banquet curries.',
    catchOrigin: 'Gomati River & Dhalai Basin, Tripura',
    legendaryPreps: ['Katla Kalia', 'Shorshe Katla', 'Doi Katla'],
    pairing: 'Rich yogurt and onion gravies with whole cardamom and cloves.',
    image: 'https://images.pexels.com/photos/28674566/pexels-photo-28674566.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    id: 'pabda',
    name: 'Pabda (Indian Catfish)',
    bengaliName: 'পাবদা',
    title: 'The Delicate Silk',
    description: 'Silvery, scaleless fish with ultra-delicate, buttery flesh that absorbs spicy broths effortlessly. A premium daily delicacy.',
    catchOrigin: 'Haora River & Titas Tributaries, Tripura',
    legendaryPreps: ['Pabda Machher Jhal', 'Pabdar Tel Jhol (Nigella & Coriander stew)'],
    pairing: 'Light cumin and nigella seed broth with green chillies.',
    image: 'https://images.pexels.com/photos/28125427/pexels-photo-28125427.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    id: 'chitol',
    name: 'Chitol (Clown Knifefish)',
    bengaliName: 'চিতল',
    title: 'The Aristocratic Treasure',
    description: 'Highly prized for its fatty belly (Peti) and scraped minced meat dumplings (Muitha), legendary among East Bengal epicures.',
    catchOrigin: 'Manu River & Longai River, Tripura',
    legendaryPreps: ['Chitol Machher Muitha', 'Chitol Petir Kalia'],
    pairing: 'Robust, spicy tomato-ginger gravy with hot steamed rice.',
    image: 'https://images.pexels.com/photos/20184682/pexels-photo-20184682.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  }
];

export const FESTIVE_CALENDAR: FestiveEvent[] = [
  {
    id: 'poila-baisakh',
    name: 'Poila Baisakh',
    bengaliName: 'পয়লা বৈশাখ',
    season: 'Spring / April',
    description: 'The Bengali New Year celebration. A time of fresh beginnings, traditional attire, and the ceremonial Haalkhata with grand traditional dining.',
    specialMenu: ['Naba Barsho Grand Thali', 'Gandhoraj Mutton Korma', 'Aam Pora Shorbot', 'Daab Ilish'],
    highlight: 'Special New Year welcome drink & traditional sweets for all guests.'
  },
  {
    id: 'jamai-shasthi',
    name: 'Jamai Shasthi',
    bengaliName: 'জামাই ষষ্ঠী',
    season: 'Early Monsoon / June',
    description: 'The legendary festival celebrating sons-in-law. Mothers-in-law present elaborate multi-course feasts featuring the absolute best river catches and premium mutton.',
    specialMenu: ['Jamai Adar Royal Banquet', 'Jumbo Chingri Malai Curry', 'Special Bhapa Bhetki', 'Lychee & Mango Cream Mishti'],
    highlight: 'Features a massive 15-dish lavish thali specially curated for family celebrations.'
  },
  {
    id: 'durga-puja',
    name: 'Durga Puja Sharodiyo Feast',
    bengaliName: 'শারদীয়া দুর্গোৎসব',
    season: 'Autumn / Sept - Oct',
    description: 'The grandest carnival of Bengal. Five days of magnificent cultural joy, pandal hopping, and royal dining worthy of the Goddess’s homecoming.',
    specialMenu: ['Mahabhoj Puja Thali', 'Traditional Khichuri Bhog', 'Luchi & Kosha Mangsho', 'Narkel Chholar Dal', 'Chanar Jilipi'],
    highlight: 'Courtyard dining decorated with Dhunuchi smoke, Alpana art, and live traditional Kash phool ambience.'
  },
  {
    id: 'kali-puja',
    name: 'Kali Puja & Diwali',
    bengaliName: 'কালীপূজা ও দীপাবলি',
    season: 'Late Autumn / October',
    description: 'The festival of lights and devotion. Celebrated with thousands of earthen lamps (diyas), firecrackers, and comforting winter-approaching delicacies.',
    specialMenu: ['Deepaboli Delight Thali', 'Dak Bungalow Mutton', 'Nolen Gurer Rasmalai', 'Stuffed Radhaballavi'],
    highlight: 'Breathtaking palace illumination with 1,000 diyas in the courtyard.'
  },
  {
    id: 'poush-parbon',
    name: 'Poush Parbon (Makar Sankranti)',
    bengaliName: 'পৌষ পার্বণ',
    season: 'Winter / January',
    description: 'The winter harvest festival celebrating freshly harvested rice and newly tapped date palm jaggery (Nolen Gur) through elaborate artisanal sweets.',
    specialMenu: ['Patishapta Platter', 'Dudh Puli', 'Joynagarer Moa', 'Winter Nolen Gur Ice Cream', 'Hansher Dimer Kosha'],
    highlight: 'Unlimited Nolen Gur sweet treats and pithe live counters.'
  }
];

export const INGREDIENT_JOURNEY: Ingredient[] = [
  {
    name: 'Kachi Ghani Shorshe Tel',
    bengaliName: 'কাচ্চি ঘানি সরষের তেল',
    origin: 'Cold-pressed from indigenous golden mustard seeds of rural Tripura & Bengal.',
    profile: 'Extremely pungent, bold, and invigorating with a rich golden hue.',
    description: 'The lifeblood of Bengali cuisine. We strictly use first-press unrefined mustard oil that imparts the authentic nose-tingling zing to our fish paturis and mutton curries.',
    image: 'https://images.pexels.com/photos/28125427/pexels-photo-28125427.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    name: 'Govindabhog Rice',
    bengaliName: 'গোবিন্দভোগ চাল',
    origin: 'Sourced from the fertile alluvial plains of Tripura and Bardhaman, West Bengal.',
    profile: 'Small, stubby grains packed with an incredibly rich, sweet buttery aroma.',
    description: 'Unlike long-grain basmati, this historical fine rice has been offered to temple deities for centuries. It makes our Basanti Pulao and daily steamed rice an unforgettable aromatic memory.',
    image: 'https://images.pexels.com/photos/17294719/pexels-photo-17294719.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    name: 'Panch Phoron',
    bengaliName: 'পাঁচ ফোড়ন',
    origin: 'Artisanal blend of five whole magical spice seeds.',
    profile: 'Equal proportions of Cumin, Fennel, Fenugreek, Mustard, and Nigella seeds.',
    description: 'This whole spice blend is never ground; it is crackled in smoking hot mustard oil or ghee. The resulting aroma instantly teleports you to a traditional Bengali grandmother’s kitchen.',
    image: 'https://images.pexels.com/photos/32083366/pexels-photo-32083366.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    name: 'Liquid Nolen Gur',
    bengaliName: 'ঝোলা নলেন গুড়',
    origin: 'Wild date palm tree sap collected on misty Tripura winter mornings, supplemented from Nadia, WB.',
    profile: 'Deep woody, smoky caramel sweetness with an intoxicating fragrance.',
    description: 'Available in its purest form only during winter months, we preserve this divine nectar to infuse our signature Rosogollas and Mishti Doi with genuine Bengal heritage magic.',
    image: 'https://images.pexels.com/photos/17294717/pexels-photo-17294717.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  }
];

export const BENGALI_QUOTES: Quote[] = [
  {
    bengali: 'পেট পাতিয়ে খেয়ে যাওয়া, বাঙালির চিরকালের চাওয়া।',
    pronunciation: 'Pet patiye kheye jaowa, bangalir chirokaler chaowa.',
    english: 'To dine with complete contentment is the eternal yearning of a true Bengali.',
    authorOrContext: 'Traditional Gastronomic Folk Saying'
  },
  {
    bengali: 'খাবারের বিচার গন্ধে, আর মানুষের বিচার সন্ধে।',
    pronunciation: 'Khabarer bichar gondhe, aar manusher bichar shondhe.',
    english: 'Food is judged by its heavenly aroma, just as a person is known by their genuine nature.',
    authorOrContext: 'Bengal Heritage Proverb'
  },
  {
    bengali: 'মাছে ভাতে বাঙালি, পাতে পড়ুক ইলিশ আর বোয়ালী।',
    pronunciation: 'Mache bhate bangali, pate poruk ilish aar bowali.',
    english: 'Fish and rice define a Bengali; let the plate be graced with Hilsa and premium catch.',
    authorOrContext: 'Centuries-old Cultural Identity Adage'
  },
  {
    bengali: 'লুচি আর কষা মাংস থাকলে, স্বর্গ সুখের দরকার কী?',
    pronunciation: 'Luchi aar kosha mangsho thakle, shorgo shukher dorkar ki?',
    english: 'When there is fluffy Luchi and rich Kosha Mangsho on the table, who needs the pleasures of heaven?',
    authorOrContext: 'Agartala Epicurean Wisdom'
  },
  {
    bengali: 'অতিথি দেবো ভবঃ, পাতে দিয়ো পরম যত্ন।',
    pronunciation: 'Otithee debo bhobo, pate diyo porom jotno.',
    english: 'A guest is equivalent to God; serve their plate with utmost devotion and warmth.',
    authorOrContext: 'Zamindari Hospitality Oath'
  }
];

export const CUSTOMER_REVIEWS: Review[] = [
  {
    id: '1',
    name: 'Priyanka Debnath',
    location: 'Agartala, Tripura',
    date: 'February 2026',
    rating: 5,
    text: 'Bangla Bhoj is a treasure right here in Agartala! The Kosha Mangsho is slow-cooked to absolute perfection — exactly how it should taste. The ambience transports you to a royal Bengal era. Proud to have this gem in our city!',
    visitType: 'Family Celebration'
  },
  {
    id: '2',
    name: 'Sandip & Rupa Chakraborty',
    location: 'Agartala, Tripura',
    date: 'January 2026',
    rating: 5,
    text: 'The best Bengali restaurant in Northeast India without a doubt! We hosted our parents’ 40th anniversary here. The Jamai Adar Thali was spectacular, and the Nolen Gur Rosogolla was incredibly soft.',
    visitType: 'Anniversary Dinner'
  },
  {
    id: '3',
    name: 'Rajdip Bhattacharya',
    location: 'Kolkata, WB',
    date: 'February 2026',
    rating: 5,
    text: 'I visited Agartala for work and a local friend insisted I try Bangla Bhoj. I am so glad they did! The Shorshe Ilish was flawless — maybe the best I have had outside Kolkata. Agartala is truly lucky to have this restaurant.',
    visitType: 'Business Dining'
  },
  {
    id: '4',
    name: 'Mitali Datta',
    location: 'Guwahati, Assam',
    date: 'December 2025',
    rating: 5,
    text: 'Drove from Guwahati specifically to dine at Bangla Bhoj after reading the rave reviews — absolutely worth every kilometre! The Traditional Bengali Thali was a complete journey through Bengal on a single plate. Cannot wait to return.',
    visitType: 'Weekend Special Visit'
  }
];

export const GALLERY_ITEMS = [
  {
    id: 'g1',
    title: 'Daab Chingri Preparation',
    category: 'Food',
    image: 'https://images.pexels.com/photos/28125427/pexels-photo-28125427.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    id: 'g2',
    title: 'Zamindar Hallway Ambiance',
    category: 'Interior',
    image: 'https://images.pexels.com/photos/570031/pexels-photo-570031.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    id: 'g3',
    title: 'Durga Puja Courtyard Lighting',
    category: 'Festive Celebrations',
    image: 'https://images.pexels.com/photos/31836726/pexels-photo-31836726.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    id: 'g4',
    title: 'Traditional Kansha Table Setting',
    category: 'Traditional Decor',
    image: 'https://images.pexels.com/photos/20184682/pexels-photo-20184682.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    id: 'g5',
    title: 'Kosha Mangsho in Brass Handi',
    category: 'Food',
    image: 'https://images.pexels.com/photos/28674566/pexels-photo-28674566.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    id: 'g6',
    title: 'Family Gathering Banquet',
    category: 'Family Dining',
    image: 'https://images.pexels.com/photos/33726143/pexels-photo-33726143.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    id: 'g7',
    title: 'Intricate Terracotta Grilles',
    category: 'Traditional Decor',
    image: 'https://images.pexels.com/photos/36795123/pexels-photo-36795123.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  },
  {
    id: 'g8',
    title: 'Authentic Bhapa Bhetki Platter',
    category: 'Food',
    image: 'https://images.pexels.com/photos/17294719/pexels-photo-17294719.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
  }
];

export const PRIVATE_EVENTS_INFO = {
  headline: 'Celebrate Your Moments in Zamindari Luxury',
  subheadline: 'From intimate family celebrations to grand corporate banquets, our heritage spaces offer the perfect backdrop.',
  spaces: [
    {
      name: 'The Zamindar Darbar Hall',
      capacity: 'Up to 120 guests',
      description: 'Majestic high ceilings, grand chandeliers, and classical Indian architecture perfect for weddings, anniversaries, and grand milestones.',
      image: 'https://images.pexels.com/photos/570031/pexels-photo-570031.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
    },
    {
      name: 'The Terracotta Courtyard',
      capacity: 'Up to 65 guests',
      description: 'Open-sky heritage courtyard surrounded by terracotta temple motifs and floating diya decorations. Ideal for festive dining and evening receptions.',
      image: 'https://images.pexels.com/photos/33726143/pexels-photo-33726143.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
    },
    {
      name: 'The Colonial Verandah',
      capacity: 'Up to 35 guests',
      description: 'Intimate, breeze-swept private dining lounge inspired by heritage Bengali mansions of Tripura. Perfect for corporate lunches and close family gatherings.',
      image: 'https://images.pexels.com/photos/31836726/pexels-photo-31836726.jpeg?auto=compress&cs=tinysrgb&fit=crop&h=627&w=1200'
    }
  ]
};

export const VISIT_US_INFO = {
  address: 'Bangla Bhoj Heritage Restaurant, H.G.B. Road, Near Battala Chowmuhani, Agartala - 799001, Tripura (West)',
  phone: '+91 98630 12345 / +91 381 234 5678',
  email: 'reservations@banglabhoj.in',
  whatsapp: '+919863012345',
  hours: [
    { days: 'Monday - Thursday', time: '12:00 PM - 10:30 PM' },
    { days: 'Friday - Sunday', time: '12:00 PM - 11:30 PM' },
    { days: 'Festive Holidays', time: '11:30 AM - 11:45 PM' }
  ],
  mapCoordinates: { lat: 23.8315, lng: 91.2868 }
};
