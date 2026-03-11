const puppeteer = require("puppeteer-core")

(async () => {
  const browser = await puppeteer.launch({
    executablePath: "/path/to/chrome.exe",
    headless: false 
  })
  const page = await browser.newPage()
  const base = "https://the-internet.herokuapp.com"

  // 1.
  await page.goto(base + "/abtest")
  const heading = await page.$eval("h3", el => el.textContent)
  console.log("Test heading", heading)

  // 2.
  await page.goto(base + "/add_remove_elements/")
  await page.click("button[onclick='addElement()']")
  await page.click("button[onclick='addElement()']")
  const deleteButtons = await page.$$(".added-manually")
  console.log("Delete buttons", deleteButtons.length)
  if (deleteButtons.length > 0) {
    await deleteButtons[0].click()
    console.log("Remove on delete btn")
  }

  // 3.
  await page.goto(base + "/broken_images")
  const brokenImages = await page.$$eval("img", imgs =>
    imgs.filter(img => !img.complete || img.naturalWidth === 0).length
  )
  console.log("Broken images", brokenImages)

  // 4.
  await page.goto(base + "/checkboxes")
  const checkboxes = await page.$$("input[type='checkbox']")
  for (const checkbox of checkboxes) {
    await checkbox.click()
  }
  const states = await page.$$eval("input[type='checkbox']", boxes =>
    boxes.map(b => b.checked)
  )
  console.log("States", states)

  // 5.
  await page.goto(base + "/context_menu")
  page.on("dialog", async dialog => {
    console.log("Alert message", dialog.message())
    await dialog.accept()
  })
  const box = await page.$("#hot-spot")
  await box.click({ button: "right" })

  // 6.
  await page.goto(base + "/disappearing_elements")
  const menuItems = await page.$$("#content ul li")
  console.log("Menu elements", menuItems.length)

  // 7.
  await page.goto(base + "/dropdown")
  await page.select("#dropdown", "2")
  const selected = await page.$eval("#dropdown", el => el.value)
  console.log("Selected option", selected)

  await browser.close()
})()