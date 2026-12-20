import assert from "node:assert/strict"
import {pathToFileURL} from "node:url"
import {chromium} from "playwright"
import {build} from "esbuild"
import {readFileSync} from "node:fs"

const browser = await chromium.launch(process.env.CI ? {} : {channel:"chrome"})
try {
  const page = await browser.newPage()
  const errors = []
  page.on("pageerror", e => errors.push(e.message))
  const open = file => page.goto(pathToFileURL("examples/"+file+".html").href)
  const settle = () => page.evaluate(() => new Promise(resolve =>
    requestAnimationFrame(()=>requestAnimationFrame(()=>resolve()))))
  for (const [width,height] of [[320,680],[768,900],[1280,800],[800,360]]) {
    await page.setViewportSize({width,height})
    for (const file of ["index","recorder"]) {
      await open(file)
      assert(await page.evaluate(()=>document.documentElement.scrollWidth <= innerWidth))
      await page.keyboard.press("Tab")
      assert(await page.evaluate(()=>document.activeElement.matches(":focus-visible")))
      if (width === 320) {
        await page.addScriptTag({path:"node_modules/axe-core/axe.min.js"})
        assert.deepEqual(await page.evaluate(async()=> (await axe.run()).violations.map(v=>v.id)), [])
      }
    }
  }
  await page.setViewportSize({width:1200,height:800})
  await open("recorder")
  const pose = () => page.locator(".views").evaluate(el=>getComputedStyle(el).transform)
  const start = await pose()
  await page.evaluate(()=>scrollTo(0,document.body.scrollHeight))
  await settle()
  assert.notEqual(await pose(),start)
  await page.evaluate(()=>scrollTo(0,0))
  await settle()
  assert.equal(await pose(),start)
  await page.emulateMedia({reducedMotion:"reduce"})
  assert.equal(await pose(),"none")
  await open("index")
  const iris = () => page.locator(".iris").evaluate(el=>getComputedStyle(el,"::before").transform)
  const closed = await iris()
  await page.keyboard.press("Tab")
  await page.keyboard.press("Space")
  assert(await page.locator("input").isChecked())
  assert.notEqual(await iris(),closed)
  assert.equal(await page.evaluate(()=>document.getAnimations().length),0)
  await page.emulateMedia({reducedMotion:"no-preference"})
  await page.keyboard.press("Space")
  assert.deepEqual(await page.evaluate(async()=>{
    const animations = document.getAnimations()
    await Promise.all(animations.map(a=>a.finished))
    return animations.map(a=>a.transitionProperty)
  }),["transform"])

  const bundle = await build({stdin:{contents:`
    import {createRoot} from "react-dom/client"
    import {ScrollScene} from "./skills/3d-ui-motion/assets/templates/scroll-scene"
    const root = createRoot(document.querySelector("main"))
    root.render(<ScrollScene className="test">Sample</ScrollScene>)
    window.cleanup = () => root.unmount()
  `,resolveDir:process.cwd(),loader:"tsx"},jsx:"automatic",bundle:true,write:false})
  await page.addScriptTag({content:bundle.outputFiles[0].text})
  await page.waitForSelector(".test[style]")
  const count = await page.evaluate(async()=>{
    let calls = 0
    const original = window.requestAnimationFrame
    window.requestAnimationFrame = cb => {calls++; return original(cb)}
    for(let i=0;i<100;i++) dispatchEvent(new Event("scroll"))
    await new Promise(r=>setTimeout(r,120))
    window.requestAnimationFrame = original
    return calls
  })
  assert.equal(count,1)
  await page.emulateMedia({reducedMotion:"reduce"})
  await page.waitForFunction(()=>!document.querySelector(".test").style.getPropertyValue("--pass"))
  await page.evaluate(()=>window.cleanup())
  const fragment = readFileSync("skills/3d-ui-motion/references/shader-effects.md","utf8")
    .split("~~~glsl")[1].split("~~~")[0].replace(/#include .*/g,"")
  const log = await page.evaluate(src=>{
    const gl = document.createElement("canvas").getContext("webgl")
    if (!gl) return "WebGL unavailable"
    const shader = gl.createShader(gl.FRAGMENT_SHADER)
    gl.shaderSource(shader,"precision mediump float;\n"+src)
    gl.compileShader(shader)
    return gl.getShaderParameter(shader,gl.COMPILE_STATUS) ? "" : gl.getShaderInfoLog(shader)
  },fragment)
  assert.equal(log,"")
  assert.deepEqual(errors,[])
  console.log("Chrome layout, axe, keyboard, reverse scroll, live motion, frame batching and GLSL passed")
} finally { await browser.close() }
