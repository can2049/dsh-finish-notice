/**
 * Copy for the plugin, in the two baseline locales the locale service requires.
 *
 * Chinese is the source of truth for the key set; `EN` is typed against
 * `keyof typeof ZH`, so a missing or extra English key is a compile error.
 */
export const NS = 'finish-notice'

export const ZH = {
  'settings.nav': '通知',
  'settings.intro': '任务完成或需要你操作时，通过系统通知提醒你，切到别的应用也不用一直盯着页面。系统通知不可用时，才会在页面右下角显示降级卡片。偏好只保存在当前浏览器。',
  'settings.section.behaviour': '提醒内容',
  'settings.section.timing': '何时提醒',
  'settings.section.channel': '提醒方式',
  'settings.toggle.enabled': '启用提醒',
  'settings.toggle.enabled.hint': '关闭后不再发送任务提醒；测试提醒仍然可用。',
  'settings.toggle.turnEnd': '任务完成时提醒',
  'settings.toggle.turnEnd.hint': '一轮任务结束时提醒。',
  'settings.toggle.interaction': '需要你操作时提醒',
  'settings.toggle.interaction.hint': 'Agent 请求审批或提出问题时提醒。',
  'settings.toggle.error': '任务出错时提醒',
  'settings.toggle.error.hint': '任务异常失败时额外提醒。',
  'settings.toggle.onlyWhenBackground': '仅在窗口不在前台时提醒',
  'settings.toggle.onlyWhenBackground.hint': '关闭后，正在看 DSH 时也会提醒。',
  'settings.toggle.sound': '提示音',
  'settings.toggle.sound.hint': '系统通知无法显示时，播放一声短提示音。',
  'settings.permission.label': '系统通知',
  'settings.permission.granted': '已开启。窗口在后台时会弹出系统通知，点击可回到对应会话。',
  'settings.permission.denied': '已被浏览器拒绝。请在地址栏的网站设置里恢复通知权限后刷新页面。',
  'settings.permission.default': '未开启。开启后即使切到别的应用也能收到提醒。',
  'settings.permission.unsupported': '当前环境不支持系统通知，将只显示页面内浮层。',
  'settings.permission.enable': '开启系统通知',
  'settings.permission.requesting': '正在请求…',
  'settings.test': '发送测试提醒',
  'settings.test.hint': '立即发送一条提醒，用来确认浏览器权限与提示音是否正常。',
  'settings.test.sent': '已发送。已授权时通知中心也会出现同一条提醒；下面是它的样式。',
  'notice.turnEnd.title': '任务完成',
  'notice.turnEnd.body': '「{title}」已完成 · {time}',
  'notice.approval.title': '等待你的确认',
  'notice.approval.body': '「{title}」请求执行 {tool} · {time}',
  'notice.question.title': '等待你的回答',
  'notice.question.body': '「{title}」提出了一个问题 · {time}',
  'notice.planReview.title': '等待你审查计划',
  'notice.planReview.body': '「{title}」提交了计划，等待你的确认 · {time}',
  'notice.error.title': '任务出错',
  'notice.error.body': '「{title}」：{message} · {time}',
  'notice.welcome.title': '提醒已开启',
  'notice.welcome.body': '任务完成或需要你操作时会提醒你。到「设置 → 通知」开启系统通知，切到别的应用也能收到。',
  'notice.test.title': '测试提醒',
  'notice.test.body': '任务完成或需要你操作时，我会在这里提醒你。',
  'toast.close': '关闭提醒',
  'toast.open': '打开会话',
  'toast.permission.off': '系统通知未开启',
  'toast.permission.enable': '开启系统通知',
  'toast.permission.blocked': '浏览器已拒绝通知权限',
  'toast.permission.unsupported': '当前环境不支持系统通知',
} as const

/** Every key the namespace declares; also the merged `LocaleNamespaceMap` value. */
export type FinishNoticeKey = keyof typeof ZH

/** English copy, checked against the Chinese key set. */
export const EN: Record<FinishNoticeKey, string> = {
  'settings.nav': 'Notifications',
  'settings.intro': 'Reminders arrive as system notifications when a task finishes or the agent needs you, so you can work elsewhere. Only when system notifications are unavailable does a card appear in the page corner. Preferences stay in this browser.',
  'settings.section.behaviour': 'What to notify',
  'settings.section.timing': 'When to notify',
  'settings.section.channel': 'How to notify',
  'settings.toggle.enabled': 'Enable reminders',
  'settings.toggle.enabled.hint': 'Turns task reminders off; a test reminder still works.',
  'settings.toggle.turnEnd': 'When a task finishes',
  'settings.toggle.turnEnd.hint': 'Remind me when a turn completes.',
  'settings.toggle.interaction': 'When the agent needs me',
  'settings.toggle.interaction.hint': 'Remind me for approval requests and questions.',
  'settings.toggle.error': 'When a task fails',
  'settings.toggle.error.hint': 'Also remind me when a task ends with an error.',
  'settings.toggle.onlyWhenBackground': 'Only when the window is in the background',
  'settings.toggle.onlyWhenBackground.hint': 'When off, reminders appear even while you are watching DSH.',
  'settings.toggle.sound': 'Chime',
  'settings.toggle.sound.hint': 'Play a short chime when a system notification cannot be shown.',
  'settings.permission.label': 'System notifications',
  'settings.permission.granted': 'On. Background windows show a system notification; click it to open that session.',
  'settings.permission.denied': 'Blocked by the browser. Restore notification permission in the site settings, then reload the page.',
  'settings.permission.default': 'Off. Turn it on to be reminded while you are in another app.',
  'settings.permission.unsupported': 'System notifications are unavailable here, so reminders appear in the page only.',
  'settings.permission.enable': 'Turn on system notifications',
  'settings.permission.requesting': 'Requesting…',
  'settings.test': 'Send a test reminder',
  'settings.test.hint': 'Sends one reminder now, to check the browser permission and the chime.',
  'settings.test.sent': 'Sent. The notification center shows the same reminder when permission is granted; this is how it looks.',
  'notice.turnEnd.title': 'Task finished',
  'notice.turnEnd.body': '“{title}” finished · {time}',
  'notice.approval.title': 'Waiting for your approval',
  'notice.approval.body': '“{title}” wants to run {tool} · {time}',
  'notice.question.title': 'Waiting for your answer',
  'notice.question.body': '“{title}” asked a question · {time}',
  'notice.planReview.title': 'Waiting for your review',
  'notice.planReview.body': '“{title}” submitted a plan for review · {time}',
  'notice.error.title': 'Task failed',
  'notice.error.body': '“{title}”: {message} · {time}',
  'notice.welcome.title': 'Reminders are on',
  'notice.welcome.body': 'I will remind you when a task finishes or needs you. Turn on system notifications in Settings > Notifications to hear about them from another app.',
  'notice.test.title': 'Test reminder',
  'notice.test.body': 'I will remind you here when a task finishes or needs you.',
  'toast.close': 'Dismiss reminder',
  'toast.open': 'Open session',
  'toast.permission.off': 'System notifications are off',
  'toast.permission.enable': 'Turn on notifications',
  'toast.permission.blocked': 'Notifications are blocked by the browser',
  'toast.permission.unsupported': 'System notifications are unavailable here',
}

declare module '@deepseek-ai/dsh-client-ui-slots' {
  interface LocaleNamespaceMap {
    'finish-notice': FinishNoticeKey
  }
}