from playwright.sync_api import sync_playwright

def run(playwright):
    browser = playwright.chromium.launch()
    page = browser.new_page()

    # Welcome screen
    page.goto("http://localhost:5173/")
    page.screenshot(path="verification/01-welcome.png")

    # Login screen
    page.goto("http://localhost:5173/login")
    page.screenshot(path="verification/02-login.png")

    # Register screen
    page.goto("http://localhost:5173/register")
    page.screenshot(path="verification/03-register.png")

    # Favorite Genres screen
    page.goto("http://localhost:5173/favorite-genres")
    page.screenshot(path="verification/04-favorite-genres.png")

    # Home screen
    page.goto("http://localhost:5173/home")
    page.screenshot(path="verification/05-home.png")

    # Song Detail screen
    page.goto("http://localhost:5173/song-detail")
    page.screenshot(path="verification/06-song-detail.png")

    # Chat screen
    page.goto("http://localhost:5173/chat")
    page.screenshot(path="verification/07-chat.png")

    # Events screen
    page.goto("http://localhost:5173/events")
    page.screenshot(path="verification/08-events.png")

    browser.close()

with sync_playwright() as playwright:
    run(playwright)
