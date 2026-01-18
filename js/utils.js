export const getById = (id) => document.getElementById(id)
export const getByQuery = (query) => document.querySelector(query)

export const getUserScreenSize = () => {
  const viewportWidth = window.innerWidth
  const viewportHeight = window.innerHeight

  return { height: viewportHeight, width: viewportWidth }
}
