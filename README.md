# Dog collar size calculator and engraving preview

A free dog collar size calculator, two-line pet engraving preview and material comparison for [DarkPawPet](https://darkpawpet.com/?utm_source=pet_collar_tools&utm_medium=referral&utm_campaign=collar_guide&utm_content=readme).

**[Find a collar size](https://yongzhicheng492-cmyk.github.io/pet-collar-tools/) · [Preview engraving](https://yongzhicheng492-cmyk.github.io/pet-collar-tools/pet-collar-engraving-preview.html) · [Compare materials](https://yongzhicheng492-cmyk.github.io/pet-collar-tools/dog-collar-materials.html)**

Try a 14-inch neck. The leather set chart includes both M and L, but L leaves just 0.56 cm to tighten. Choose **Preview engraving** beside a result to carry the style into the two-line mockup. You can also filter the materials by buckle or plate.

## Choosing a collar

- **Between sizes?** Follow [the 34 cm sizing example](https://darkpawpet.com/blogs/pet-guides/dog-collar-size-34-cm-neck?utm_source=pet_collar_tools&utm_medium=referral&utm_campaign=collar_guide&utm_content=readme_size) to see how the same measurement fits different styles.
- **Short on space?** Check [what to engrave on a dog collar](https://darkpawpet.com/blogs/pet-guides/what-to-engrave-on-a-dog-collar?utm_source=pet_collar_tools&utm_medium=referral&utm_campaign=collar_guide&utm_content=readme_engraving) before trying the two-line preview.
- **Choosing a material?** Compare [genuine leather and vegan leather](https://darkpawpet.com/blogs/pet-guides/genuine-leather-vs-vegan-leather-dog-collars?utm_source=pet_collar_tools&utm_medium=referral&utm_campaign=collar_guide&utm_content=readme_materials) alongside the five styles in the tool.
- **Switch collars often?** Compare [an engraved collar with a separate ID tag](https://darkpawpet.com/blogs/pet-guides/engraved-dog-collar-vs-id-tag?utm_source=pet_collar_tools&utm_medium=referral&utm_campaign=collar_guide&utm_content=readme_id_guide).

## Run locally
Open index.html in a browser. No build, server, dependencies or sign-in required. For GitHub Pages serve the folder containing index.html. Keep all three HTML files, tools.js and tools.css together. The original #size, #engrave and #compare links on the home page still work.

## Example
13.4 inches converts to 34.036 cm. That matches M in the leather set, S in velvet, M in vegan leather and S or M in plaid/denim. The standalone cowhide collar only specifies strap length.

## Data and privacy
The products array in tools.js transcribes the linked store charts as of 2026-12-26. Each pair is an inclusive centimeter range. Verify the store charts before updating ranges and retest overlaps and endpoints. Update the example table and materials list alongside any product changes. The plaid chart starts at S. Previews are illustrative. No form data is stored by the app or added to links. Only the style key is passed to the preview. Store links carry static campaign labels. Forks should replace the brand, data and links with their own.

## Tests
Run python test.py from this directory with Python Playwright and Chromium installed. Set CHROMIUM to your browser executable or install the Playwright Chromium browser.

MIT license for code. Brand names and logos remain with their owners.
