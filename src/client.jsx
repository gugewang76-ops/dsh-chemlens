import React from 'react'
import { App, Boundary } from './app.jsx'
import zh from '../locale/zh.json'
import en from '../locale/en.json'
import { Hexagon } from 'lucide-react'
const id = 'chemlens'
export const inject = ['slots', 'locale', 'layout', 'uiWorkspace']
export function apply(ctx) {
  const session = {}
  ctx.effect(
    () => ctx.locale.register(id, { zh: { panel: zh.meta.title }, en: { panel: en.meta.title } }),
    'ChemLens locale',
  )
  const t = ctx.locale.bind(id)
  const compose = (prompt) => ctx.uiWorkspace.startSession(undefined, { prompt, whenDraftExists: 'append' })
  ctx.slots.inject('main', () =>
    ctx.slots.register({ name: 'main', key: id, locale: id }, () => (
      <Boundary>
        <App load={__LOAD_CL__} online={true} session={session} compose={compose} />
      </Boundary>
    )),
  )
  ctx.slots.inject('sidebar.panellist', () =>
    ctx.slots.register(
      { name: 'sidebar.panellist', id, locale: id, order: 20, label: () => t('panel') },
      () => (
        <svg
          width="19"
          height="19"
          viewBox="0 0 24 24"
          fill="none"
          stroke="currentColor"
          strokeWidth="1.8"
          strokeLinecap="round"
          strokeLinejoin="round"
        >
          <path d="M3 7 11 2 19 7V16L11 21 3 16Z M7 9 11 6 M15.5 9V14 M19 16 22 20" />
          <circle cx="19" cy="7" r="1.4" fill="currentColor" />
        </svg>
      ),
    ),
  )
}
