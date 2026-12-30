"""Exercise both poster layouts with local assets and no live network."""
import os
from pathlib import Path
from urllib.parse import urlsplit
from playwright.sync_api import sync_playwright

site = 'https://tools.darkpawpet.com/'
url = site + 'lost-pet-poster-maker.html'


def export(page, height):
    with page.expect_download() as download:
        page.click('#save')
    assert download.value.suggested_filename == 'Lost-Cat.png'
    png = download.value.path().read_bytes()
    assert png.startswith(b'\x89PNG')
    assert int.from_bytes(png[16:20], 'big') == 1500
    assert int.from_bytes(png[20:24], 'big') == height
    return png


def exercise(browser, width):
    mobile = width < 700
    page = browser.new_page(viewport={'width': width, 'height': 860},
                            is_mobile=mobile, has_touch=mobile)
    errors, requests = [], []

    def respond(route):
        target = route.request.url
        requests.append(target)
        if target.startswith(site):
            route.fulfill(path=urlsplit(target).path[1:])
        else:
            route.abort()

    page.route('**/*', respond)
    page.on('pageerror', lambda e: errors.append(e))
    page.set_default_timeout(5000)
    page.goto(url)
    page.click('[data-choice=no]')
    assert all(u.startswith(site) for u in requests)
    requests.clear()
    page.evaluate("""() => {
        window.lines = []
        const ctx = document.querySelector('#flyer').getContext('2d')
        const write = ctx.fillText.bind(ctx)
        ctx.fillText = (...args) => { lines.push(args[0]); write(...args) }
    }""")
    assert page.is_disabled('#save') and not page.is_checked('#tabs')
    page.select_option('#animal', 'Cat')
    page.fill('#where', 'PRIVATE PARK')
    page.fill('#when', 'December 29 at noon')
    page.fill('#contact', '202-555')
    page.set_input_files('#file', {'name': 'PRIVATE.png', 'mimeType': 'image/png',
                                   'buffer': Path('brand-icon.png').read_bytes()})
    page.wait_for_function("document.querySelector('#photoStatus').textContent.includes('opened')")
    assert page.is_disabled('#print') and page.is_disabled('#save')
    page.fill('#contact', '202-555-0108')
    original = export(page, 2000)
    page.check('#tabs')
    assert page.evaluate('document.documentElement.scrollWidth <= innerWidth')
    assert page.evaluate('lines.slice(-16)') == ['LOST CAT', '202-555-0108'] * 8
    export(page, 2460)
    page.emulate_media(media='print')
    assert page.is_visible('#flyer') and not page.is_visible('#details')
    assert not page.is_visible('.dp-head') and not page.is_visible('#notice')
    page.emulate_media(media='screen')
    page.fill('#contact', '+1 (202) 555-0199')
    assert page.evaluate('lines.slice(-16)') == ['LOST CAT', '+1 (202) 555-0199'] * 8
    page.fill('#contact', '202-555-0108')
    page.uncheck('#tabs')
    assert export(page, 2000) == original
    page.check('#tabs')
    assert page.url == url and not page.locator('a[href*="PRIVATE"],a[href*="0108"]').count()
    assert page.evaluate('!localStorage.length && !sessionStorage.length')
    page.click('#clear')
    assert not page.is_checked('#tabs') and not page.input_value('#contact')
    assert page.is_disabled('#save') and page.is_disabled('#print')
    assert page.evaluate("document.querySelector('#flyer').height") == 2000
    assert not requests and not errors, (requests, errors)
    page.close()


with sync_playwright() as pw:
    browser = pw.chromium.launch(executable_path=os.getenv('CHROMIUM'))
    for width in (320, 390, 768, 1280):
        exercise(browser, width)
    browser.close()
print('Poster preview, local processing, print mode and both PNG layouts passed.')
