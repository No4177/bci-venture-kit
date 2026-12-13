export type DeckEvidence = '研究路线支持' | '接口条件较明确' | '工程待验证'

export type TechDeck = {
  id: string
  name: string
  cardIds: [string, string, string]
  roles: ['采集', '解码', '反馈 / 系统']
  evidence: DeckEvidence
  compatibility: string
  missing: string
  sourceIds: string[]
}

// 卡组是人工配置的课堂约束，不表示这三种具体产品已在同一项研究中联合验证。
export const techDecks: TechDeck[] = [
  {
    id: 'open-fes', name: '开放式运动意图反馈组',
    cardIds: ['cyton', 'riemannian', 'fes'], roles: ['采集', '解码', '反馈 / 系统'],
    evidence: '研究路线支持',
    compatibility: '开放采集板提供原始 EEG；小数据解码作为基线；运动意图可连接触发 FES 的研究路线。',
    missing: '原研究并未验证这套具体设备与算法组合。需重新验证信号质量、触发延迟、刺激安全和真实训练流程。',
    sourceIds: ['S03', 'S02', 'S07'],
  },
  {
    id: 'dry-orthosis', name: '干电极机械反馈组',
    cardIds: ['dsi24', 'eeg-tcnet', 'orthosis'], roles: ['采集', '解码', '反馈 / 系统'],
    evidence: '研究路线支持',
    compatibility: '干电极采集与轻量解码可组成便携原型，输出可进一步连接机械反馈控制器。',
    missing: '具体设备、模型和矫形器没有作为整套系统被原研究验证；需补做接口、跨日校准、延迟与急停测试。',
    sourceIds: ['S06', 'S01', 'S08'],
  },
  {
    id: 'portable-sync', name: '便携采集与同步组',
    cardIds: ['epocx', 'riemannian', 'wireless'], roles: ['采集', '解码', '反馈 / 系统'],
    evidence: '工程待验证',
    compatibility: '以便携采集和小数据解码降低系统负担，用统一时间戳记录信号、解码与外部事件。',
    missing: 'LSL 能同步数据流，不代表该头显已完成目标场景同步验证；需实测蓝牙丢包、时钟偏移、运动伪迹与事件延迟。',
    sourceIds: ['S05', 'S02', 'S12', 'S13'],
  },
  {
    id: 'local-edge', name: '开放采集本地计算组',
    cardIds: ['cyton', 'eeg-tcnet', 'edge'], roles: ['采集', '解码', '反馈 / 系统'],
    evidence: '工程待验证',
    compatibility: '开放原始数据接口便于本地预处理与推理，轻量模型适合用来测算端侧部署预算。',
    missing: '公开基准不是目标硬件实测；需在目标处理器上测量预处理、推理、无线和执行环节的耗时、内存与功耗。',
    sourceIds: ['S03', 'S01'],
  },
  {
    id: 'multichannel-fes', name: '多通道训练研究组',
    cardIds: ['gnautilus', 'riemannian', 'fes'], roles: ['采集', '解码', '反馈 / 系统'],
    evidence: '研究路线支持',
    compatibility: '多通道科研采集配合可复现基线，用于研究信号空间信息能否改善意图相关反馈。',
    missing: '多通道不自动带来更好疗效；需证明新增通道值得准备、清洁和校准成本，并重新验证具体闭环。',
    sourceIds: ['S04', 'S02', 'S07'],
  },
  {
    id: 'dsi-sync', name: '干电极数据链验证组',
    cardIds: ['dsi24', 'riemannian', 'wireless'], roles: ['采集', '解码', '反馈 / 系统'],
    evidence: '接口条件较明确',
    compatibility: 'DSI-24 标称提供 LSL 等数据接口，可与时间同步记录和小数据解码组成可观测的数据链。',
    missing: '接口可连接不等于解码稳定或临床有效；仍需验证佩戴、跨日漂移、丢包、时间戳和异常拒绝触发。',
    sourceIds: ['S06', 'S02', 'S12', 'S13'],
  },
]
