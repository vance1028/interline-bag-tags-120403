import assert from 'node:assert/strict'
import { createHmac } from "node:crypto"
import { readFile } from 'node:fs/promises'
import test from 'node:test'

const bytes = name => readFile(new URL('../' + name, import.meta.url))
test('资料保留设备差异和台架记录', async () => {
  const d = JSON.parse(await bytes('data/inputs.json'))
  assert.equal(d.events[1].serial,d.events[2].serial)
  assert.notEqual(d.events[1].rev,d.events[2].rev)
  assert.deepEqual(d.writeFacts[1].hex,d.writeFacts[2].hex)
  assert.equal(Buffer.from(d.writeFacts[0].hex,'hex').length,16)
  const auth=JSON.parse(await bytes('data/auth.json'))
  for(const row of auth.signed){
    const payload=Buffer.from(row.payload,'base64')
    const proof=createHmac('sha256',auth.sharedSandboxKey).update(payload).digest('hex')
    assert.equal(proof,row.signature)
    assert(d.legs.some(l=>l.bag===JSON.parse(payload).bag&&l.rev===JSON.parse(payload).rev))
  }
})
