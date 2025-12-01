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
        # -> Click the Register link for the 'Test Event 2025' to start registration.
        frame = context.pages[-1]
        # Click Register for the 'Test Event 2025' event to start registration
        elem = frame.locator('xpath=html/body/div/div/main/section/div[3]/article[2]/div[2]/a[2]').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # -> Fill the registration form with valid full name, email, and phone number, then submit the registration.
        frame = context.pages[-1]
        # Enter full name
        elem = frame.locator('xpath=html/body/div/div/main/section/form/label/input').nth(0)
        await page.wait_for_timeout(3000); await elem.fill('John Doe')
        

        frame = context.pages[-1]
        # Enter email address
        elem = frame.locator('xpath=html/body/div/div/main/section/form/label[2]/input').nth(0)
        await page.wait_for_timeout(3000); await elem.fill('john.doe@example.com')
        

        frame = context.pages[-1]
        # Enter phone number
        elem = frame.locator('xpath=html/body/div/div/main/section/form/label[3]/input').nth(0)
        await page.wait_for_timeout(3000); await elem.fill('1234567890')
        

        frame = context.pages[-1]
        # Click Submit Registration button
        elem = frame.locator('xpath=html/body/div/div/main/section/form/button').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # -> Click 'Register Now' to attempt registering again with the same email for duplicate registration test.
        frame = context.pages[-1]
        # Click 'Register Now' to open registration form again for duplicate registration attempt
        elem = frame.locator('xpath=html/body/div/div/main/article/div/div[2]/a').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # -> Fill the registration form again with the same email john.doe@example.com and submit to test duplicate registration blocking.
        frame = context.pages[-1]
        # Enter full name for duplicate registration attempt
        elem = frame.locator('xpath=html/body/div/div/main/section/form/label/input').nth(0)
        await page.wait_for_timeout(3000); await elem.fill('John Doe')
        

        frame = context.pages[-1]
        # Enter same email for duplicate registration attempt
        elem = frame.locator('xpath=html/body/div/div/main/section/form/label[2]/input').nth(0)
        await page.wait_for_timeout(3000); await elem.fill('john.doe@example.com')
        

        frame = context.pages[-1]
        # Enter phone number for duplicate registration attempt
        elem = frame.locator('xpath=html/body/div/div/main/section/form/label[3]/input').nth(0)
        await page.wait_for_timeout(3000); await elem.fill('1234567890')
        

        frame = context.pages[-1]
        # Click Submit Registration to attempt duplicate registration
        elem = frame.locator('xpath=html/body/div/div/main/section/form/button').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # -> Verify backend to confirm no duplicate registration record was created for the same email and event.
        await page.goto('http://localhost:5173/admin/registrations', timeout=10000)
        await asyncio.sleep(3)
        

        # -> Login to admin dashboard using admin credentials to access registrations data.
        frame = context.pages[-1]
        # Enter admin email for login
        elem = frame.locator('xpath=html/body/div/div/main/section/form/label/input').nth(0)
        await page.wait_for_timeout(3000); await elem.fill('admin@events.com')
        

        frame = context.pages[-1]
        # Enter admin password for login
        elem = frame.locator('xpath=html/body/div/div/main/section/form/label[2]/input').nth(0)
        await page.wait_for_timeout(3000); await elem.fill('adminpassword')
        

        frame = context.pages[-1]
        # Click Login button to access admin dashboard
        elem = frame.locator('xpath=html/body/div/div/main/section/form/button').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # -> Try clicking the event dropdown to open options and then select 'Test Event 2025' manually to view registrations.
        frame = context.pages[-1]
        # Click event dropdown to open options
        elem = frame.locator('xpath=html/body/div/div/div/main/section/div/label/select').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        frame = context.pages[-1]
        # Attempt to select 'Test Event 2025' option from dropdown
        elem = frame.locator('xpath=html/body/div/div/div/main/section/div/label/select').nth(0)
        await page.wait_for_timeout(3000); await elem.click(timeout=5000)
        

        # --> Assertions to verify final state
        frame = context.pages[-1]
        await expect(frame.locator('text=No registrations yet').first).to_be_visible(timeout=30000)
        await expect(frame.locator('text=No attendees registered for "Test Event" yet.').first).to_be_visible(timeout=30000)
        await asyncio.sleep(5)
    
    finally:
        if context:
            await context.close()
        if browser:
            await browser.close()
        if pw:
            await pw.stop()
            
asyncio.run(run_test())
    