import {
  configureBrush,
  drawPixel,
  initializeCanvas,
  initializeCanvasContext,
} from './canvas_utils.js'
import { getById } from './utils.js'

let activeAction = null
let previousAction = null
let mouseDownInsideCanvas = false

let isDrawing = false
let lastX = 0
let lastY = 0

const canvasObject = initializeCanvas()
if (!canvasObject) throw Error(`Issue initializing Canvas`)
const canvasContext = initializeCanvasContext(canvasObject)
if (!canvasContext) throw Error(`Issue initializing Canvas Context`)

configureBrush(canvasContext)

const pencilButton = getById('pencil')
// const fillButton = getById('fill')
const eraserButton = getById('eraser')
const colorPicker = getById('colorPicker')

const brushSize = getById('brushSize')
const brushSizeValue = getById('brushSizeValue')

const colorPreview = getById('colorPreview')
const activeToolLabel = getById('activeToolLabel')

const clearCanvasButton = getById('clearCanvas')

clearCanvasButton.onclick = () => {
  canvasContext.save()
  canvasContext.setTransform(1, 0, 0, 1, 0, 0)
  canvasContext.clearRect(0, 0, canvasObject.width, canvasObject.height)
  canvasContext.restore()

  canvasContext.fillStyle = 'white'
  canvasContext.fillRect(0, 0, canvasObject.width, canvasObject.height)

  configureBrush(canvasContext)
}

brushSize.addEventListener('input', () => {
  brushSizeValue.textContent = brushSize.value
})

colorPicker.addEventListener('input', () => {
  colorPreview.style.background = colorPicker.value
})

function setActiveTool(tool) {
  activeAction = tool
  activeToolLabel.textContent = `Tool: ${tool[0].toUpperCase()}${tool.slice(1)}`
  ;[pencilButton, eraserButton].forEach((btn) => btn.classList.remove('active'))
  getById(tool).classList.add('active')
  brushSize.value = 25
  brushSizeValue.textContent = brushSize.value
}

pencilButton.onclick = (e) => {
  setActiveTool('pencil')
  previousAction = activeAction
  activeAction = 'pencil'
}

// fillButton.onclick = (e) => {
//   setActiveTool('fill')
//   previousAction = activeAction
//   activeAction = 'fill'
// }

eraserButton.onclick = (e) => {
  setActiveTool('eraser')
  previousAction = activeAction
  activeAction = 'eraser'
}

canvasObject.addEventListener('mousedown', (e) => {
  isDrawing = true

  const rect = canvasObject.getBoundingClientRect()
  lastX = e.clientX - rect.left
  lastY = e.clientY - rect.top
})

canvasObject.addEventListener('mousemove', (e) => {
  if (!isDrawing) return

  const rect = canvasObject.getBoundingClientRect()
  const x = e.clientX - rect.left
  const y = e.clientY - rect.top

  if (activeAction === 'eraser') {
    drawPixel(
      canvasContext,
      { globalCompositeOperation: 'destination-out' },
      { x, y, lastX, lastY },
      { color: 'white', size: brushSize?.value },
    )
  } else if (activeAction === 'pencil') {
    drawPixel(
      canvasContext,
      { globalCompositeOperation: 'source-over' },
      { x, y, lastX, lastY },
      { color: colorPicker?.value, size: brushSize?.value },
    )
  }

  lastX = x
  lastY = y
})

canvasObject.onmouseenter = () => {
  canvasObject.style.cursor = 'crosshair'
}

window.addEventListener('mouseup', () => {
  isDrawing = false
})
