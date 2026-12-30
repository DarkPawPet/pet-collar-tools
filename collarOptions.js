// Public storefront options verified 2026-12-29. IDs are strings.
const collarOptions = {
  leather: {"Brown": {"XS": "68416027426906", "S": "68416027459674", "M": "68416027492442", "L": "68416027525210", "XL": "68416027557978", "2XL": "68416027590746"}, "Black": {"XS": "68416026640474", "S": "68416026673242", "M": "68416026706010", "L": "68416026738778", "XL": "68416026771546", "2XL": "68416026804314"}, "Red": {"XS": "68416026837082", "S": "68416026869850", "M": "68416026902618", "L": "68416026935386", "XL": "68416026968154", "2XL": "68416027000922"}, "Green": {"XS": "68416027033690", "S": "68416027066458", "M": "68416027099226", "L": "68416027131994", "XL": "68416027164762", "2XL": "68416027197530"}, "Blue": {"XS": "68416027230298", "S": "68416027263066", "M": "68416027295834", "L": "68416027328602", "XL": "68416027361370", "2XL": "68416027394138"}},
  velvet: {"Brown": {"XS": "68378434207834", "S": "68378434240602", "M": "68378434273370", "L": "68378434306138"}, "Red": {"XS": "68270670053466", "S": "68270670086234", "M": "68270670119002", "L": "68270670151770"}, "Lake Blue": {"XS": "68306722685018", "S": "68306722717786", "M": "68306722750554", "L": "68306722783322"}, "Gray Blue": {"XS": "68306722816090", "S": "68306722848858", "M": "68306722881626", "L": "68306722914394"}, "Purple": {"XS": "68306722947162", "S": "68306722979930", "M": "68306723012698", "L": "68306723045466"}, "Light Blue": {"XS": "68306723078234", "S": "68306723111002", "M": "68306723143770", "L": "68306723176538"}, "Green": {"XS": "68306723340378", "S": "68306723373146", "M": "68306723405914", "L": "68306723438682"}, "Pink": {"XS": "68306723209306", "S": "68306723242074", "M": "68306723274842", "L": "68306723307610"}, "Blue": {"XS": "68306723471450", "S": "68306723504218", "M": "68306723536986", "L": "68306723569754"}, "Grey": {"XS": "68378434338906", "S": "68378434371674", "M": "68378434404442", "L": "68378434437210"}, "Bronze": {"XS": "68378434469978", "S": "68378434502746", "M": "68378434535514", "L": "68378434568282"}, "White": {"XS": "68378434601050", "S": "68378434633818", "M": "68378434666586", "L": "68378434699354"}},
  vegan: {"Red": {"XS": "68278027518042", "S": "68278027550810", "M": "68278027583578", "L": "68278027616346", "XL": "68278027649114"}, "Grey": {"XS": "68278027681882", "S": "68278027714650", "M": "68278027747418", "L": "68278027780186", "XL": "68278027812954"}, "Brown": {"XS": "68278027845722", "S": "68278027878490", "M": "68278027911258", "L": "68278027944026", "XL": "68278027976794"}, "Green": {"XS": "68278028009562", "S": "68278028042330", "M": "68278028075098", "L": "68278028107866", "XL": "68278028140634"}},
  plaid: {"White": {"S": "68311313154138", "M": "68311313252442", "L": "68311313285210"}, "Red": {"S": "68311313186906", "M": "68311313317978", "L": "68311313350746"}, "Orange": {"S": "68311313219674", "M": "68311313383514", "L": "68311313416282"}},
  cowhide: {"Brown": {"S": "68360229191770", "M": "68360229224538", "L": "68360229257306"}},
  reflective: {"Pink": {"XS": "68948431863898", "S": "68948442611802", "M": "68948442644570", "L": "68948442677338"}, "Red": {"XS": "68948442710106", "S": "68948442742874", "M": "68948442775642", "L": "68948442808410"}, "Lilac": {"XS": "68948442841178", "S": "68948442873946", "M": "68948442906714", "L": "68948442939482"}, "Blue": {"XS": "68948442972250", "S": "68948443005018", "M": "68948443037786", "L": "68948443070554"}, "Mint Green": {"XS": "68948443103322", "S": "68948443136090", "M": "68948443168858", "L": "68948443201626"}},
  floral: {"Brown": {"M": "68232492810330", "L": "68232502345818", "XL": "68232502378586"}, "Black": {"M": "68232492843098", "L": "68232502411354", "XL": "68232502444122"}, "Blue": {"M": "68232492875866", "L": "68232502476890", "XL": "68232502509658"}, "Green": {"M": "68232492908634", "L": "68232502542426", "XL": "68232502575194"}, "Red": {"M": "68232492941402", "L": "68232502607962", "XL": "68232502640730"}},
  starry: {"Green":{"XS":"69008675930202","S":"69008675962970","M":"69008675995738","L":"69008676028506","XL":"69008676061274"},"Red":{"XS":"69008676094042","S":"69008676126810","M":"69008676159578","L":"69008676192346","XL":"69008676225114"},"Pink":{"XS":"69008676257882","S":"69008676290650","M":"69008676323418","L":"69008676356186","XL":"69008676388954"},"Blue":{"XS":"69008676421722","S":"69008676454490","M":"69008676487258","L":"69008676520026","XL":"69008676552794"},"Beige":{"XS":"69008676585562","S":"69008676618330","M":"69008676651098","L":"69008676683866","XL":"69008676716634"}},
  floralset: {"Blue":{"XS":"69014450045018","S":"69014450077786","M":"69014450110554","L":"69014450143322"},"Pink":{"XS":"69014450176090","S":"69014450208858","M":"69014450241626","L":"69014450274394"},"Orange":{"XS":"69014450307162","S":"69014450339930","M":"69014450372698","L":"69014450405466"},"Light Blue":{"XS":"69014450438234","S":"69014450471002","M":"69014450503770","L":"69014450536538"}}
}
const collarPhotos = {
  "leather": {
    "Brown": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-cowhide-dog-collar-leash-set-14.jpg?v=1797649678",
    "Black": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-cowhide-dog-collar-leash-set-11.jpg?v=1797649677",
    "Red": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-cowhide-dog-collar-leash-set-13.jpg?v=1797649696",
    "Green": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-cowhide-dog-collar-leash-set-12.jpg?v=1797649686",
    "Blue": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-cowhide-dog-collar-leash-set-10.jpg?v=1797649680"
  },
  "velvet": {
    "Brown": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-velvet-pet-collar-leash-set-01.png?v=1797649675",
    "Red": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-velvet-pet-collar-leash-set-06.png?v=1797649680",
    "Lake Blue": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-velvet-pet-collar-leash-set-12.png?v=1797649681",
    "Gray Blue": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-velvet-pet-collar-leash-set-10.png?v=1797649678",
    "Purple": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-velvet-pet-collar-leash-set-09.png?v=1797649684",
    "Light Blue": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-velvet-pet-collar-leash-set-08.png?v=1797649679",
    "Green": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-velvet-pet-collar-leash-set-13.png?v=1797649685",
    "Pink": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-velvet-pet-collar-leash-set-07.png?v=1797649686",
    "Blue": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-velvet-pet-collar-leash-set-11.png?v=1797649683",
    "Grey": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-velvet-pet-collar-leash-set-14.png?v=1797649683",
    "Bronze": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-velvet-pet-collar-leash-set-15.png?v=1797649680",
    "White": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-velvet-pet-collar-leash-set-16.png?v=1797649689"
  },
  "vegan": {
    "Red": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-vegan-leather-pet-collar-red-white-background.png?v=1797860930",
    "Grey": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-vegan-leather-pet-collar-gray-white-background.png?v=1797860930",
    "Brown": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-vegan-leather-pet-collar-brown-white-background.png?v=1797860931",
    "Green": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-vegan-leather-pet-collar-green-white-background.png?v=1797860931"
  },
  "plaid": {
    "White": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-plaid-denim-pet-collar-07.png?v=1797649679",
    "Red": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-plaid-denim-pet-collar-08.png?v=1797649677",
    "Orange": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-plaid-denim-pet-collar-01.png?v=1797649692"
  },
  "cowhide": {
    "S": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-genuine-leather-quick-release-dog-collar-10.png?v=1797649680",
    "M": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-genuine-leather-quick-release-dog-collar-09.png?v=1797649675",
    "L": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-genuine-leather-quick-release-dog-collar-08.png?v=1797649684"
  },
  "reflective": {
    "Pink": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-reflective-dog-collar-pink.png?v=1798368177",
    "Red": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-reflective-dog-collar-red.png?v=1798368177",
    "Lilac": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-reflective-dog-collar-lilac.png?v=1798368177",
    "Blue": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-reflective-dog-collar-blue.png?v=1798368177",
    "Mint Green": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-reflective-dog-collar-mint-green.png?v=1798368177"
  },
  "floral": {
    "Brown": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-floral-embossed-dog-collar-brown-front-back.png?v=1798510099",
    "Black": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-floral-embossed-dog-collar-black-front-back.png?v=1798510057",
    "Blue": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-floral-embossed-dog-collar-blue-front-back.png?v=1798510057",
    "Green": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-floral-embossed-dog-collar-green-front-back.png?v=1798510057",
    "Red": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-personalized-floral-embossed-dog-collar-red-front-back.png?v=1798510058"
  },
  starry: {"Green":"https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-starry-velvet-collar-green.jpg?v=1798593522","Red":"https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-starry-velvet-collar-red.jpg?v=1798593522","Pink":"https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-starry-velvet-collar-pink.jpg?v=1798593522","Blue":"https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-starry-velvet-collar-blue.jpg?v=1798593522","Beige":"https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-starry-velvet-collar-beige.jpg?v=1798593522"},
  floralset: {"Blue":"https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-floral-walk-set-blue.jpg?v=1798613798","Pink":"https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-floral-walk-set-pink.jpg?v=1798613798","Orange":"https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-floral-walk-set-peach.jpg?v=1798613798","Light Blue":"https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-floral-walk-set-light-blue.jpg?v=1798613798"}
}
function catalogPhoto(item,color,size) {
  return collarPhotos[item.key]?.[item.key==='cowhide'?size:color] || item.photo
}
