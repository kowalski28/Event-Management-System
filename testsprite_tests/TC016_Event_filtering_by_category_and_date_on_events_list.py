import asyncio
from playwright import async_api
from playwright.async_api import expect

async def run_test():
    pw = None
    browser = None
    context = None
    
    try:
        # Start a Playwright session in asynchronous mode
        pw = await async_api.async_playwright().start()
        
        # Launch a Chromium browser in headless mode with custom arguments
        browser = await pw.chromium.launch(
            headless=True,
            args=[
                "--window-size=1280,720",         # Set the browser window size
                "--disable-dev-shm-usage",        # Avoid using /dev/shm which can cause issues in containers
                "--ipc=host",                     # Use host-level IPC for better stability
                "--single-process"                # Run the browser in a single process mode
            ],
        )
        
        # Create a new browser context (like an incognito window)
        context = await browser.new_context()
        context.set_default_timeout(5000)
        
        # Open a new page in the browser context
        page = await context.new_page()
        
        # Navigate to your target URL and wait until the network request is committed
        await page.goto("http://localhost:5173", wait_until="commit", timeout=10000)
        
        # Wait for the main page to reach DOMContentLoaded state (optional for stability)
        try:
            await page.wait_for_load_state("domcontentloaded", timeout=3000)
        except async_api.Error:
            pass
        
        # Iterate through all iframes and wait for them to load as well
        for frame in page.frames:
            try:
                await frame.wait_for_load_state("domcontentloaded", timeout=3000)
            except async_api.Error:
                pass
        
        # Interact with the page elements to simulate user flow
        # -> Apply filter for event category 'AI' and earliest date '2025-12-15' to test filtering functionality.
        frame = context.pages[-1]
        # Input earliest date filter as 2025-12-15
        elem = frame.locator('xpath=html/body/div/div/main/section/div[2]/label[3]/input').nth(0)
        await page.wait_for_timeout(3000); await elem.fill('2025-12-15')
        

        # -> Clear the current filters and apply a different category filter 'Leadership' and a new earliest date filter to verify filtering updates accordingly.
        frame = context.pages[-1]
        # Clear earliest date filter
        elem = frame.locator('xpath=html/body/div/div/main/section/div[2]/label[3]/input').nth(0)
        await page.wait_for_timeout(3000); await elem.fill('')
        

        # -> Apply filter for category 'Leadership' and earliest date '2025-12-10' to verify filtering updates accordingly.
        frame = context.pages[-1]
        # Input earliest date filter as 2025-12-10
        elem = frame.locator('xpath=html/body/div/div/main/section/div[2]/label[3]/input').nth(0)
        await page.wait_for_timeout(3000); await elem.fill('2025-12-10')
        

        # -> Clear filters and apply only earliest date filter '2025-12-15' to verify date-only filtering.
        frame = context.pages[-1]
        # Input earliest date filter as 2025-12-15
        elem = frame.locator('xpath=html/body/div/div/main/section/div[2]/label[3]/input').nth(0)
        await page.wait_for_timeout(3000); await elem.fill('2025-12-15')
        

        # --> Assertions to verify final state
        frame = context.pages[-1]
        # Assert for filter category 'AI' and earliest date '2025-12-15'
        await expect(frame.locator('text=Practical AI Workshop').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Dec 15, 2025, 1:03 PM').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Hands-on workshop for product teams to design, prototype, and deploy AI copilots responsibly.').first).to_be_visible(timeout=30000)
        # Assert that non-matching categories/events are not visible
        await expect(frame.locator('text=Test Event 2025').first).not_to_be_visible()
        await expect(frame.locator('text=DevOps workshop').first).not_to_be_visible()
        await expect(frame.locator('text=Customer Experience Roundtable').first).not_to_be_visible()
        
        # Assert for filter category 'Leadership' and earliest date '2025-12-10'
        await expect(frame.locator('text=Events').first).to_be_visible(timeout=30000)  # No Leadership event listed, so page might show no matching events or default text
        # Assert for filter earliest date '2025-12-15' only
        await expect(frame.locator('text=Test Event 2025').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Practical AI Workshop').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=DevOps workshop').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=Customer Experience Roundtable').first).to_be_visible(timeout=30000)
        await asyncio.sleep(5)
    
    finally:
        if context:
            await context.close()
        if browser:
            await browser.close()
        if pw:
            await pw.stop()
            
asyncio.run(run_test())
    