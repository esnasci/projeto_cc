// Pede revisão no Stop apenas se algum arquivo mudou desde a última mensagem do usuário.
// UserPromptSubmit grava um retrato dos arquivos; Stop compara com o estado atual.
const fs = require('fs')
const os = require('os')
const path = require('path')
const crypto = require('crypto')
const { execFileSync } = require('child_process')

const input = JSON.parse(fs.readFileSync(0, 'utf8'))

if (input.stop_hook_active) process.exit(0)

const root = process.env.CLAUDE_PROJECT_DIR || input.cwd
const snapshotFile = path.join(os.tmpdir(), `claude-snapshot-${input.session_id}`)

/** Hash de caminho, data e tamanho dos arquivos versionados e não ignorados. */
function takeSnapshot() {
  const files = execFileSync('git', ['ls-files', '-z', '-co', '--exclude-standard'], {
    cwd: root,
    encoding: 'utf8',
    maxBuffer: 64 * 1024 * 1024,
  }).split('\0').filter(Boolean)

  const hash = crypto.createHash('sha1')
  for (const file of files) {
    const stats = fs.statSync(path.join(root, file), { throwIfNoEntry: false })
    hash.update(`${file}\0${stats ? `${stats.mtimeMs}:${stats.size}` : 'deleted'}\0`)
  }
  return hash.digest('hex')
}

if (input.hook_event_name === 'UserPromptSubmit') {
  fs.writeFileSync(snapshotFile, takeSnapshot())
} else if (fs.existsSync(snapshotFile) && fs.readFileSync(snapshotFile, 'utf8') !== takeSnapshot()) {
  console.log(JSON.stringify({
    decision: 'block',
    reason: 'Revise o que foi feito e confirme se tudo está correto antes de finalizar.',
  }))
}
