import { BatteryCharging, BrainCircuit, Box, Bot } from 'lucide-react'

export const topics = [
  {
    path: '/', name: '脑机接口', english: 'Brain–Computer Interface', icon: BrainCircuit,
    question: '脑信号如何转化为康复产品？', color: '#147568',
    steps: ['感知','解码','反馈','观察','调整'],
    intro: '从上肢康复训练出发，检验动作反馈能否跟上患者的运动意图。',
  },
]
export type Topic = typeof topics[number]
