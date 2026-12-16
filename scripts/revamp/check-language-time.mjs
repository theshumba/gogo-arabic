// Run on the main Mac with node scripts/revamp/check-language-time.mjs /path/to/RETURN
// Recalculate the writer's estimates. This cannot verify reachability, learning or real play time.
import { readFileSync } from 'node:fs'
import { join } from 'node:path'
import { strict as assert } from 'node:assert'

const target = 2200 * 3600
const routes = ['direct', 'explorer', 'quiet']
const header = 'route activity_id world skill count active_seconds_each play_seconds_each active_seconds_total evidence_id'.split(' ').join('\t')
function calculate(tsv, evidence) {
  const [first, ...rows] = tsv.replace(/^\uFEFF/, '').trimEnd().split(/\r?\n/)
  assert.equal(first, header, 'Expected the columns in Brief/04-Assignments.md')
  const totals = Object.fromEntries(routes.map(route => [route, {active: 0, play: 0}]))
  const activities = new Set(), cited = new Set()
  const headings = evidence.split(/\r?\n/).filter(s => /^#+\s+/.test(s)).flatMap(s => s.replace(/^#+\s+/, '').split(/,\s*/))
  for (const [i,line] of rows.entries()) {
    if (!line.trim()) continue
    const check = (ok, message) => assert(ok, 'Row ' + (i+2) + ' | ' + message)
    const fields = line.split('\t').map(s => s.trim())
    check(fields.length === 9 && fields.every(Boolean), 'Expected nine populated fields')
    const [route, id, , skill, , , , , ref] = fields
    check(routes.includes(route), 'Unknown route')
    check(['listen','speak','read','write'].includes(skill), 'Unknown skill')
    check(!activities.has(route+'/'+id) && !cited.has(route+'/'+ref), 'Repeated activity or evidence on one route')
    activities.add(route+'/'+id)
    cited.add(route+'/'+ref)
    check(headings.some(s => s === ref || s.startsWith(ref+' ') || s.startsWith(ref+':')), 'Missing evidence heading for '+ref)
    const [count, active, play, stated] = fields.slice(4,8).map(s => {
      check(/^[1-9][0-9]*$/.test(s) && Number.isSafeInteger(Number(s)), 'Use positive whole numbers')
      return Number(s)
    })
    check(active <= play, 'More active seconds than play seconds')
    check(count * active === stated, 'Active total does not match count times seconds')
    totals[route].active += stated
    totals[route].play += play * count
    check(Object.values(totals[route]).every(Number.isSafeInteger), 'Invalid total')
  }
  return totals
}

if (process.argv[2] === '--test') {
  const sample = (r, n) => [r,'A','Oasis','listen',n,60,90,n*60,'E1'].join('\t')
  const data = [header, sample('direct',132000), sample('explorer',132001), sample('quiet',131999)].join('\n')
  const calc = s => calculate(s, '## E1')
  const t = calc(data)
  assert.equal(t.direct.active,target)
  assert.equal(t.explorer.active,target+60)
  assert.equal(t.quiet.active,target-60)
  assert.throws(() => calc(data+'\n'+sample('direct',1)), /Repeated/)
  assert.throws(() => calc(data.replace('7920000','1')), /does not match/)
  assert.throws(() => calc(data.replace('\t90\t','\t59\t')), /More active/)
  assert.throws(() => calculate(data,''), /Missing evidence/)
  assert.deepEqual(calculate(data,'### OTHER, E1, F1'), t)
  assert.throws(() => calculate(data,'### OTHER, E10'), /Missing evidence/)
  console.log('Passed boundary, separate routes, duplicate, arithmetic, duration and evidence checks.')
} else {
  const dir = process.argv[2]
  assert(dir, 'Supply the path to the final RETURN folder')
  const read = name => readFileSync(join(dir, name), 'utf8')
  const totals = calculate(read('11-Time.tsv'), read('11-Time-evidence.md'))
  console.log('Draft estimates only. Check content, timing and reachability separately.')
  for (const route of routes) {
    const {active,play} = totals[route]
    console.log(route, active, 'active seconds in',play,'play seconds. Shortfall in seconds',Math.max(0,target-active))
    if (active < target) process.exitCode = 1
  }
}
