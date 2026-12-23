import { readFileSync, readdirSync } from 'node:fs'
import { join } from 'node:path'

const dir = process.argv[2] ?? '.'
const models = readdirSync(dir, { withFileTypes: true })
  .filter(entry => entry.isFile() && /\.glb$/i.test(entry.name))
  .map(entry => entry.name).sort()

function inspect(file) {
  const bytes = readFileSync(join(dir, file))
  if (bytes.length < 20 || bytes.toString('ascii', 0, 4) !== 'glTF' ||
      bytes.readUInt32LE(4) !== 2 || bytes.readUInt32LE(8) !== bytes.length ||
      bytes.toString('ascii', 16, 20) !== 'JSON') throw Error('Invalid GLB 2.0 header')
  const doc = JSON.parse(bytes.toString('utf8', 20, 20 + bytes.readUInt32LE(12)))
  let triangles = 0
  for (const mesh of doc.meshes ?? []) {
    for (const p of mesh.primitives) {
      if ((p.mode ?? 4) !== 4) throw Error('Only TRIANGLES mode is supported')
      const count = doc.accessors[p.indices ?? p.attributes.POSITION].count
      if (count % 3) throw Error('Invalid triangle count')
      triangles += count / 3
    }
  }
  const views = new Set((doc.images ?? []).map(img => img.bufferView).filter(Number.isInteger))
  const imageBytes = [...views].reduce((sum, id) => sum + doc.bufferViews[id].byteLength, 0)
  return { file, MB: (bytes.length / 1e6).toFixed(2), triangles,
    meshes: doc.meshes?.length ?? 0, images: doc.images?.length ?? 0,
    imageMB: (imageBytes / 1e6).toFixed(2), imagePct: (100 * imageBytes / bytes.length).toFixed(1) }
}
if (!models.length) throw Error('No GLB files in the selected directory')
console.table(models.map(inspect))
