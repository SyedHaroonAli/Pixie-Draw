import { getById, getUserScreenSize } from './utils.js'

export const initializeCanvas = () => {
  const canvas = getById('canvas')
  if (!(canvas instanceof HTMLCanvasElement)) {
    throw new Error('Invalid Canvas Object')
  }

  const parent = canvas.parentElement
  if (!parent) throw new Error('Canvas has no parent container')

  const rect = parent.getBoundingClientRect()

  canvas.style.width = `${rect.width}px`
  canvas.style.height = `${rect.height}px`

  const dpr = window.devicePixelRatio || 1
  canvas.width = Math.floor(rect.width * dpr)
  canvas.height = Math.floor(rect.height * dpr)

  const ctx = canvas.getContext('2d')
  if (!ctx) throw new Error('Unable to get canvas context')

  ctx.setTransform(dpr, 0, 0, dpr, 0, 0)

  return canvas
}

export const initializeCanvasContext = (canvas) => {
  if (!(canvas instanceof HTMLCanvasElement))
    throw Error('Invalid Canvas Object')
  return canvas.getContext('2d')
}

export const drawPixel = (
  context,
  config,
  { x, y, lastX, lastY },
  { color = 'white', size = 1 } = {}
) => {
  if (!(context instanceof CanvasRenderingContext2D)) {
    throw new Error('Invalid Canvas Context')
  }
  const { globalCompositeOperation } = config
  context.save()
  context.globalCompositeOperation = globalCompositeOperation
  context.lineWidth = size
  context.strokeStyle = color
  context.beginPath()
  context.moveTo(lastX, lastY)
  context.lineTo(x, y)
  context.stroke()
  context.restore()
}

export const configureBrush = (context) => {
  if (!(context instanceof CanvasRenderingContext2D)) {
    throw new Error('Invalid Canvas Context')
  }
  context.lineCap = 'round'
  context.lineJoin = 'round'
}
