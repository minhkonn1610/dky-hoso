import React from 'react'
import ReactDOM from 'react-dom/client'
import App from './App'
import '../index.css'

const isElementLoaded = async (selector: any) => {
  while (document.querySelector(selector) === null) {
    await new Promise((resolve) => requestAnimationFrame(resolve))
  }
  return document.querySelector(selector)
}

if (location.href.includes('motcua.moj.gov.vn')) {
  isElementLoaded('html body').then((selector: any) => {
    const container = document.createElement('div')
    container.id = 'dky-hoso'
    container.style.zIndex = '999999'
    selector.appendChild(container)
    ReactDOM.createRoot(container).render(React.createElement(App))
  })
}
