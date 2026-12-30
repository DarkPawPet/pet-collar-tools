from pathlib import Path
import os
from urllib.parse import urlsplit, parse_qs
from playwright.sync_api import sync_playwright

home = Path("index.html").resolve().as_uri()
keys = ["leather", "velvet", "vegan", "plaid", "cowhide", "reflective", "floral", "starry", "floralset"]


def check_page(page):
    assert page.evaluate("document.documentElement.scrollWidth <= innerWidth")
    assert page.locator("h1").count() == 1
    for anchor in page.locator("a[href*='darkpawpet.com']").all():
        target = urlsplit(anchor.get_attribute("href"))
        params = parse_qs(target.query)
        assert target.hostname == "darkpawpet.com"
        assert params["utm_source"] == ["pet_collar_tools"]
        assert params["utm_medium"] == ["referral"]
        assert params["utm_campaign"] == ["collar_guide"]
        assert params["utm_content"]


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv("CHROMIUM"))
    for width in (320, 390, 768, 1280):
        page = browser.new_page(viewport={"width": width, "height": 850})
        # A deterministic fixture exercises the gallery without relying on the CDN.
        page.route("https://cdn.shopify.com/**", lambda route: route.fulfill(
            content_type="image/svg+xml",
            body='<svg xmlns="http://www.w3.org/2000/svg" width="400" height="400"><circle cx="200" cy="200" r="100"/></svg>'
        ))
        errors = []
        page.on("pageerror", lambda err: errors.append(err))
        page.goto(home)
        check_page(page)
        assert page.locator("#sizeStart img").count() == 2
        assert page.locator("#sizeStart").is_visible()
        page.click("#sample")
        check_page(page)
        assert page.locator("#sizeStart").is_hidden()
        assert page.locator("#matches .preview").count() == 12
        assert page.locator("#matches .thumb").count() == 8
        page.locator("#matches .thumb").nth(1).click()
        assert page.locator("#viewer").is_visible()
        assert "velvet" in page.get_attribute("#largePhoto", "src")
        assert "width=1280" in page.get_attribute("#largePhoto", "src")
        page.keyboard.press("Escape")
        assert page.locator("#viewer").is_hidden()
        assert "S (26–42 cm) · M (31–50 cm)" in page.inner_text("#matches")
        page.select_option("#unit", "cm")
        assert page.input_value("#measure") == "34.036"
        for n, count in [(15, 1), (18, 2), (62, 3), (63, 0), (0, 0), (30, 7)]:
            page.fill("#measure", str(n))
            assert page.locator("#matches a[href*='/products/']").count() == count
        page.click("#sample")
        page.locator("#matches .preview").nth(1).click()
        page.wait_for_selector("#engrave")
        assert page.input_value("#styleChoice") == "1"
        page.fill("#pet", "Long name <sample> test")
        page.fill("#phone", "555 987 6543")
        for i, key in enumerate(keys):
            page.select_option("#styleChoice", str(i))
            target = page.get_attribute("#order", "href")
            assert page.get_attribute("#stylePhoto", "alt") == page.locator("#styleChoice option:checked").inner_text()
            assert "987" not in page.get_attribute("#stylePhoto", "src")
            assert "987" not in target and "sample" not in target
            assert target.endswith("utm_content=engraving_" + key)
            assert page.eval_on_selector("#topLine", "e=>e.getComputedTextLength()") < 230
        check_page(page)
        page.click('[data-id="compare"]')
        page.wait_for_selector("#compare")
        check_page(page)
        assert page.locator("#styles .thumb").count() == 9
        for value, count in [("plate", 3), ("buckle", 5), ("strip", 1), ("all", 9)]:
            page.select_option("#filter", value)
            assert page.locator("#styles .item:visible").count() == count
        page.click('[data-id="size"]')
        page.select_option("#breed", label="Yorkshire Terrier (Yorkie)")
        page.select_option("#unit", "cm")
        page.fill("#measure", "24")
        assert "doesn’t fit" in page.inner_text("#breedResult")
        page.fill("#measure", "34")
        assert "S (26–42 cm) or M (31–50 cm)" in page.inner_text("#breedResult")
        assert "S strap · 15 mm" in page.inner_text("#matches")
        page.click('[data-id="width"]')
        page.click('[data-fraction="0.75"]')
        assert "19.05 mm" in page.inner_text("#converted")
        assert "0.95 mm wider" in page.inner_text("#widthMatches")
        page.select_option("#strapUnit", "mm")
        assert page.input_value("#strapWidth") == "19.05"
        page.fill("#strapWidth","50")
        assert "Floral embossed" in page.inner_text("#widthMatches")
        page.fill("#strapWidth", "17.5")
        assert page.locator("#widthMatches h3").count() == 2
        check_page(page)
        page.click('[data-id="tags"]')
        page.fill("#tagName", "Domi")
        page.fill("#tagPhone", "202-555-0118")
        for i in range(6):
            page.select_option("#shape", index=i)
            for finish in ("gold", "silver"):
                page.select_option("#finish", finish)
                assert finish.capitalize() + " tone" in page.inner_text("#tagChoice")
                assert page.get_attribute("#outline", "fill") == "url(#" + finish + ")"
                assert page.text_content("#tagTop") == "Domi"
                assert page.text_content("#tagBottom") == "202-555-0118"
                assert not page.locator('a[href*="0118"],a[href*="Domi"]').count()
        check_page(page)
        assert page.locator(".tagPhotos .zoom").count() == 2
        assert "30 × 30" in page.inner_text("#tagChoice")
        page.click("#resetTag")
        assert page.is_disabled("#copyTag") and not page.input_value("#tagPhone")
        page.click('[data-id="breeds"]')
        assert page.locator("#breedChart button").count() == 15
        assert page.locator("#shareBar").is_hidden()
        page.click("#sample")
        assert "doesn’t fit" in page.inner_text("#breedResult")
        assert "tighten 4 cm / loosen 6 cm" in page.inner_text("#matches")
        assert page.locator("#matches a[href*='utm_content=breed_']").count() == 6
        check_page(page)
        page.fill("#measure","34")
        page.click('[data-example="0"]')
        assert "Beagle" in page.inner_text("#breedResult")
        page.select_option("#breed",index=0)
        assert page.locator("#matches .match").count() == 8
        assert page.locator("#shareBar").is_visible()
        page.click('[data-id="colors"]')
        assert page.locator("#coats button").count() == 8
        for coat in page.locator("#coats button").all():
            coat.click()
            for shade in page.locator("#swatches button").all():
                shade.click()
                assert shade.inner_text() in page.inner_text("#pairName")
                assert shade.inner_text() in page.inner_text("#colorProduct")
                assert 'utm_content=color_' in page.get_attribute("#colorProduct a","href")
        check_page(page)
        if width == 390:
            with page.expect_download() as dl:
                page.click("#saveCard")
            png = dl.value.path().read_bytes()
            assert png[:4] == bytes.fromhex("89504e47") and int.from_bytes(png[16:20],"big")==1000 and int.from_bytes(png[20:24],"big")==1500
            page.add_init_script("""
              window.shared = null
              Object.defineProperty(navigator, 'share', { value: async data => {window.shared=data} })
              Object.defineProperty(navigator, 'canShare', { value: data => !!data.files })
            """)
            page.reload()
            page.click("#shareCard")
            page.wait_for_function("window.shared !== null",timeout=3000)
            assert page.evaluate("window.shared.files[0].type") == "image/png"
            assert page.evaluate("window.shared.url") == page.get_attribute('link[rel=canonical]',"href")
            for key, name, tel in [('tags','tagName','tagPhone'),('engrave','pet','phone')]:
                page.click('[data-id="'+key+'"]')
                page.wait_for_function("!!window.makeCard")
                initial = page.evaluate("makeCard(cardData()).toDataURL()")
                page.fill('#'+name,"PRIVATE")
                page.fill('#'+tel,"202-555-0115")
                assert initial == page.evaluate("makeCard(cardData()).toDataURL()")
        for tab in ("size", "engrave", "compare"):
            page.goto(home + "#" + tab)
            page.wait_for_selector("#" + tab)
        page.unroute("https://cdn.shopify.com/**")
        page.route("https://cdn.shopify.com/**", lambda route: route.abort())
        page.goto(home)
        page.click("#sample")
        assert page.locator("#matches .preview").count() == 12
        check_page(page)
        assert not errors, errors
        page.close()
    browser.close()
print("Passed")
