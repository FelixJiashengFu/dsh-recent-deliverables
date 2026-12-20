/**
 * IM Assistant forwarding helpers for the DeepSeek Harness (DSH) host.
 *
 * The IM Assistant (`@michengai/dsh-im-connect`) exposes its bound chats at
 * `GET /api/dsh-im-connect/channels`. Forwarding a file queues a tiny turn in
 * the chat's Session asking the assistant to announce it with `present`.
 */

export const IM_API_URL = '/api/dsh-im-connect/channels'
export const IM_REMOVE_URL = '/api/dsh-im-connect/sessions/remove'

export const PLATFORM_IDS = ['weixin', 'wecom', 'qq', 'feishu', 'lark', 'dingtalk', 'telegram', 'discord', 'slack']

export const PLATFORM_COLOR = {
  weixin: '#07c160',
  wecom: '#2f7bd8',
  qq: '#12b7f5',
  feishu: '#3370ff',
  lark: '#00b6ad',
  dingtalk: '#1677ff',
  telegram: '#229ed9',
  discord: '#5865f2',
  slack: '#4a154b',
}

/**
 * Turn the IM Assistant payload into the forward targets the picker lists.
 * Muted and detached bindings are skipped (the IM engine never delivers to
 * them). Each target is tagged with the state of the assistant account that
 * carries it: `connected`, `offline`, `missing` (account removed) or `unknown`
 * (payload predates the account list).
 * @param {any} payload
 * @returns {Array<object>} targets, newest activity first.
 */
export function collectForwardTargets(payload) {
  const accounts = new Map()
  for (const channel of Array.isArray(payload?.channels) ? payload.channels : []) {
    for (const account of Array.isArray(channel?.accounts) ? channel.accounts : []) {
      if (account === null || typeof account !== 'object' || typeof account.id !== 'string') continue
      accounts.set(account.id, {
        name: typeof account.name === 'string' ? account.name : '',
        connected: account.connected === true,
        status: typeof account.status === 'string' ? account.status : '',
      })
    }
  }
  const targets = []
  for (const group of Array.isArray(payload?.groups) ? payload.groups : []) {
    const platform = typeof group?.id === 'string' ? group.id : ''
    if (!PLATFORM_IDS.includes(platform)) continue
    for (const session of Array.isArray(group?.sessions) ? group.sessions : []) {
      if (session === null || typeof session !== 'object') continue
      if (typeof session.sessionId !== 'string' || session.sessionId.length === 0) continue
      if (session.muted === true || session.detached === true) continue
      const channelId = typeof session.channel === 'string' ? session.channel : ''
      const account = channelId === '' ? undefined : accounts.get(channelId)
      targets.push({
        sessionId: session.sessionId,
        platform,
        kind: session.kind === 'group' ? 'group' : 'dm',
        title: typeof session.title === 'string' ? session.title.trim() : '',
        updatedAt: typeof session.updatedAt === 'string' ? Date.parse(session.updatedAt) || 0 : 0,
        channelId,
        accountName: account === undefined ? '' : account.name,
        accountStatus: account === undefined ? '' : account.status,
        accountState:
          channelId === '' || account === undefined
            ? channelId === '' ? 'unknown' : 'missing'
            : account.connected === true ? 'connected' : 'offline',
      })
    }
  }
  targets.sort((left, right) => right.updatedAt - left.updatedAt)
  return targets
}

/**
 * The prompt handed to the IM-bound Session. The path is JSON-quoted so
 * spaces and quotes survive.
 * @param {string} path absolute path of the deliverable.
 * @param {'zh'|'en'} [language]
 */
export function forwardPrompt(path, language = 'zh') {
  const quoted = JSON.stringify(path)
  if (language === 'zh') {
    return `【转发成品】把这个已经存在的文件发送到本对话：\n只调用 present 工具，参数为 {"files":[{"path":${quoted},"description":"转发成品"}]}。\n不要修改、移动或新建任何文件；完成后只回复一句「已发送」。\n文件：${path}`
  }
  return `[Forward deliverable] Send this existing file into this conversation:\nCall only the present tool with {"files":[{"path":${quoted},"description":"Forwarded deliverable"}]}.\nDo not modify, move, or create any file; reply with a short "sent".\nFile: ${path}`
}
