// Public storefront options verified 2026-12-29. IDs are strings.
const catOptions = {
  honeycomb: {"url": "https://darkpawpet.com/products/personalized-honeycomb-pvc-cat-collar", "photo": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-two-tone-cat-collar-hero-pink-blue.png?v=1798515546", "rows": {"Pink / Blue": {"one": "68990038966362"}, "Orange / Purple": {"one": "68990095949914"}, "Yellow / Green": {"one": "68990095982682"}, "Black / Red": {"one": "68990096015450"}, "Blue / Pink": {"one": "68990096048218"}, "Purple / Orange": {"one": "68990096080986"}, "Lime Green / Yellow": {"one": "68990096113754"}, "Red / Black": {"one": "68990096146522"}}, "key": "honeycomb", "name": "Two-tone honeycomb PVC"},
  paw: {"url": "https://darkpawpet.com/products/personalized-reflective-paw-print-cat-collar", "photo": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-reflective-paw-print-cat-collar-hero.png?v=1798524082", "rows": {"Pink": {"one": "68992294518874"}, "Red": {"one": "68992304021594"}, "Black": {"one": "68992304054362"}, "Mint Green": {"one": "68992304087130"}, "Yellow": {"one": "68992304119898"}, "Lime Green": {"one": "68992304152666"}, "Light Blue": {"one": "68992304185434"}, "Orange": {"one": "68992304218202"}, "Hot Pink": {"one": "68992304250970"}, "Purple": {"one": "68992304283738"}}, "key": "paw", "name": "Reflective paw print"},
  catHarness: {"url": "https://darkpawpet.com/products/adjustable-cat-harness-leash-set", "photo": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-adjustable-cat-harness-leash-set-hero.png?v=1798525608", "rows": {"Mocha Brown": {"S": "68993372717146", "M": "68993373503578"}, "Olive Green": {"S": "68993373536346", "M": "68993373569114"}, "Marigold Yellow": {"S": "68993373601882", "M": "68993373634650"}, "Lavender": {"S": "68993373667418", "M": "68993373700186"}}, "key": "catHarness", "name": "H-style harness & leash"}
}
const catPhotos = {
  "honeycomb": {
    "Pink / Blue": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-two-tone-cat-collar-pink-blue-sku.png?v=1798515665",
    "Orange / Purple": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-two-tone-cat-collar-orange-purple-sku.png?v=1798515665",
    "Yellow / Green": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-two-tone-cat-collar-yellow-green-sku.png?v=1798515665",
    "Black / Red": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-two-tone-cat-collar-black-red-sku.png?v=1798515665",
    "Blue / Pink": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-two-tone-cat-collar-blue-pink-sku.png?v=1798515665",
    "Purple / Orange": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-two-tone-cat-collar-purple-orange-sku.png?v=1798515665",
    "Lime Green / Yellow": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-two-tone-cat-collar-lime-green-yellow-sku.png?v=1798515665",
    "Red / Black": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-two-tone-cat-collar-red-black-sku.png?v=1798515665"
  },
  "paw": {
    "Pink": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-reflective-paw-print-cat-collar-pink-sku.png?v=1798523243",
    "Red": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-reflective-paw-print-cat-collar-red-sku.png?v=1798523243",
    "Black": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-reflective-paw-print-cat-collar-black-sku.png?v=1798523243",
    "Mint Green": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-reflective-paw-print-cat-collar-mint-green-sku.png?v=1798523243",
    "Yellow": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-reflective-paw-print-cat-collar-yellow-sku.png?v=1798523243",
    "Lime Green": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-reflective-paw-print-cat-collar-lime-green-sku.png?v=1798523243",
    "Light Blue": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-reflective-paw-print-cat-collar-light-blue-sku.png?v=1798523404",
    "Orange": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-reflective-paw-print-cat-collar-orange-sku.png?v=1798523404",
    "Hot Pink": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-reflective-paw-print-cat-collar-hot-pink-sku.png?v=1798523404",
    "Purple": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-reflective-paw-print-cat-collar-purple-sku.png?v=1798521124"
  },
  "catHarness": {
    "Mocha Brown": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-adjustable-cat-harness-leash-set-mocha-brown-sku.png?v=1798525609",
    "Olive Green": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-adjustable-cat-harness-leash-set-olive-green-sku.png?v=1798525609",
    "Marigold Yellow": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-adjustable-cat-harness-leash-set-marigold-yellow-sku.png?v=1798525608",
    "Lavender": "https://cdn.shopify.com/s/files/1/0782/4556/0410/files/darkpawpet-adjustable-cat-harness-leash-set-lavender-sku.png?v=1798525608"
  }
}
