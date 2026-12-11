import test from 'ava'
import { retryableAssertion } from '../utils/retryableAssertion.ts'
import { newHocuspocus, newHocuspocusProvider } from '../utils/index.ts'

test('emits updateRefused when the server declines an update', async t => {
  const server = await newHocuspocus(t, {
    async onAuthenticate({ connectionConfig }) {
      connectionConfig.readOnly = true
    },
  })

  const provider = newHocuspocusProvider(t, server, { token: 'readonly' })
  const refused: number[] = []

  provider.on('updateRefused', () => {
    refused.push(1)
  })

  provider.document.getMap('test').set('foo', 'bar')

  await retryableAssertion(t, tt => {
    tt.is(refused.length, 1)
    tt.is(provider.hasUnsyncedChanges, false)
  })
})