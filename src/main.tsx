import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import { BrowserRouter, Route, Routes } from 'react-router'
import './index.css'
import App from './App.tsx'
import LabSide from './LabSide'
import Workshop from './Workshop'
import { topics } from './topics'
import { world } from './data/world'
import { robot } from './data/robot'
import { energy } from './data/energy'
import './labside.css'

const workshops = [
  { topic: topics[1], material: world },
  { topic: topics[2], material: robot },
  { topic: topics[3], material: energy },
]
const path = location.pathname.replace(/\/$/, '')
if (path) {
  const topic = topics.find(item => item.path === path)
  document.title = topic ? topic.name + ' · LabSide 创业营' : 'LabSide 创业营'
  document.querySelector('meta[name="description"]')?.setAttribute('content',
    topic?.intro ?? '从前沿科技，到真实创业。探索脑机接口、世界模型、具身智能与新型储能。')
}

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<LabSide />} />
        <Route path="/labside" element={<LabSide />} />
        <Route path="/bci" element={<App />} />
        <Route path="/bci/" element={<App />} />
        {workshops.map(({topic,material}) =>
          <Route key={topic.path} path={topic.path} element={<Workshop key={topic.path} topic={topic} material={material}/>}/>
        )}
      </Routes>
    </BrowserRouter>
  </StrictMode>,
)
