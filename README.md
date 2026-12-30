# Dog and cat sizing, collar and ID tools

[Open the free tools](https://tools.darkpawpet.com/) · [Try a collar color](https://tools.darkpawpet.com/dog-collar-color-picker.html) · [Find a breed](https://tools.darkpawpet.com/dog-collar-size-by-breed.html)

Free, browser-based tools from [DarkPawPet](https://darkpawpet.com/?utm_source=pet_collar_tools&utm_medium=referral&utm_campaign=collar_guide&utm_content=readme) for comparing collars and planning legible ID text. No account or installation required. Select a product thumbnail for a larger view. The engraving preview also includes a photo of our Yorkie’s collars so you can compare real lettering with the sample layout.

| What do you want to check? | Tool |
| --- | --- |
| Do I need neck size or chest girth for a cat? | [Cat collar and harness charts](https://tools.darkpawpet.com/cat-collar-harness-size-calculator.html) |
| Can I prepare ID text for several pets with one number? | [Pet ID text generator](https://tools.darkpawpet.com/pet-id-text-generator.html) |
| What would a different collar color look like on my dog? | [Virtual collar try-on with a photo](https://tools.darkpawpet.com/dog-collar-try-on.html) |
| Does the harness fit both chest and neck? | [Harness calculator for four styles](https://tools.darkpawpet.com/dog-harness-size-calculator.html) |
| How do I print a missing pet flyer with tear-off phone tabs? | [Lost pet poster maker](https://tools.darkpawpet.com/lost-pet-poster-maker.html) |
| Which sizes include my dog’s measurement? | [Size calculator and 15 breed examples](https://tools.darkpawpet.com/) |
| What size does the plaid chart suggest for a Yorkie? | [15 breeds and adjustment room](https://tools.darkpawpet.com/dog-collar-size-by-breed.html) |
| Which collar colors suit my dog? | [8 coat colors and 24 pairings](https://tools.darkpawpet.com/dog-collar-color-picker.html) |
| How different are 5/8-inch and 3/4-inch straps? | [Width converter and printable comparison](https://tools.darkpawpet.com/dog-collar-width-guide.html) |
| How will a name and number look on the collar? | [Buckle, plate and reflective strip preview](https://tools.darkpawpet.com/pet-collar-engraving-preview.html) |
| Will a phone number look crowded on a small bone or a fish? | [Pet ID tag preview](https://tools.darkpawpet.com/pet-id-tag-engraving.html) |
| Which styles have a matching leash? | [Collar materials and hardware](https://tools.darkpawpet.com/dog-collar-materials.html) |

Try a 14-inch neck. The leather set chart includes both M and L, but L leaves just 0.56 cm to tighten. Choose **Preview engraving** beside a result to carry the style into the mockup. The waterproof collar uses one line on reflective PVC. Use **Try in color** to carry a chart size into the photo tool.

## Choosing a collar

- **Between sizes?** Follow [the 34 cm sizing example](https://darkpawpet.com/blogs/pet-guides/dog-collar-size-34-cm-neck?utm_source=pet_collar_tools&utm_medium=referral&utm_campaign=collar_guide&utm_content=readme_size) to see how the same measurement fits different styles.
- **Short on space?** Check [what to engrave on a dog collar](https://darkpawpet.com/blogs/pet-guides/what-to-engrave-on-a-dog-collar?utm_source=pet_collar_tools&utm_medium=referral&utm_campaign=collar_guide&utm_content=readme_engraving) before trying the two-line preview.
- **Choosing a material?** Compare [genuine leather and vegan leather](https://darkpawpet.com/blogs/pet-guides/genuine-leather-vs-vegan-leather-dog-collars?utm_source=pet_collar_tools&utm_medium=referral&utm_campaign=collar_guide&utm_content=readme_materials) alongside the nine styles in the tool.
- **Switch collars often?** Compare [an engraved collar with a separate ID tag](https://darkpawpet.com/blogs/pet-guides/engraved-dog-collar-vs-id-tag?utm_source=pet_collar_tools&utm_medium=referral&utm_campaign=collar_guide&utm_content=readme_id_guide).

## Run locally
Open index.html in a browser. No build, server, dependencies or sign-in required. For GitHub Pages serve the folder containing index.html. Keep all twelve HTML pages, JS files and tools.css together. Replace the Search Console ownership tag in index.html when hosting your own copy. The original #size, #engrave and #compare links on the home page still work.

## Example
13.4 inches converts to 34.036 cm. That matches M in the leather set, S in velvet, M in vegan leather, S or M in plaid/denim, M in reflective PVC M in floral PU, and S/M in the floral walk set. The standalone cowhide buckle collar starts at 35 cm.

## Data and privacy
The products array in tools.js transcribes the linked store charts as of 2026-12-30. Each pair is an inclusive centimeter range. Verify the store charts before updating ranges and retest overlaps and endpoints. Update the example table and materials list alongside any product changes. The plaid chart starts at S. Its breed examples apply only to that product and never change the calculator’s matches. Widths are in millimeters. A blank width or neck range means the product chart lacks that specification. The width guide compares nearby values from 10 to 55 mm, with ties shown together. Both conversion tools use 25.4 mm per inch.

The ID tag options include six shapes and sizes in two finishes, plus the 25 mm round tag with four designs and six colors. The drawings approximate the proportions. The preview uses a sample font. The design number selects the corresponding option at the store. The multi-pet text tool formats up to twelve names with one shared number. Its copy buttons include personal details only as requested. The two-line copy button places the entered name and number on the system clipboard only when requested. Clearing the form leaves the clipboard unchanged.

Previews are illustrative. Photos, contact details and custom engraving text stay out of links. Measurement handoffs from Breed Guides use a temporary query string (cleared on the live Tools host). The app uses no persistent storage. Internal links may contain the selected style, color or size. The photo tool draws a movable color band, not a fit prediction. Saved try-on images include the photo. Saved or printed flyers include the photo and all details shown. Both tools process images locally. The poster defaults to 1500 × 2000 pixels. Optional tear-off tabs extend the PNG and print preview to 1500 × 2460 with eight copies of the pet type and public number.

Dog harness and cat calculators accept unit and measurement handoffs from [Breed Guides](https://breeds.darkpawpet.com/). A measurement arriving in the address bar is removed by the analytics/privacy script on the live host before any Google Analytics tag loads. Dog harness colors remain selected while refining fit.

The cat calculator treats collar neck girth and harness chest girth independently. Both S and M include a 32 cm chest. Neither collar size nor weight is used to infer a harness neck measurement.

The collar, cat, harness and tag option files are static snapshots of storefront variants. Update these and their product photos if the catalog changes. The interactive selectors cover 186 dog collar variants, 68 dog harnesses, 26 cat collar or harness options and 168 tag combinations. The single-option bronze tag has a separate direct link. Check the live product page for stock, engraving and final fit. Referral links use pet_collar_tools / referral and the collar_guide campaign with tool-specific content labels. For Starry velvet, Style 2 is the default; enter another style number in Special Requests at the store. No engraving is submitted automatically. Forks should replace the brand, data and links with their own.

## Result cards
Save a 1000 × 1500 PNG locally. The device share sheet can send the card with the tool URL if supported. Otherwise copy the canonical link and attach the image separately. Size cards include the measurement. Engraving and ID tag cards include only style details and omit both lines of personal text. Color suggestions use illustrated approximations of velvet and vegan leather options. The try-on tool can open a specific color and size.

## Tests
Run python test_poster.py for both flyer layouts. Run python test.py and python test_paths.py from this directory with Python Playwright and Chromium installed. Set CHROMIUM to your browser executable or install the Playwright Chromium browser.

## Photography

Product and family photos load from the public DarkPawPet Shopify CDN. The calculator and previews work offline without those images. Neither the name nor phone number goes into a photo request. Update the image URLs in the HTML and product data when catalog photography changes.

MIT license for code. The license excludes photography, brand names and logos. Replace those assets in forks.
