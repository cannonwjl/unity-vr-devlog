import { readFileSync } from 'node:fs'
import { basename } from 'node:path'

function inspect(file) {
  const data = readFileSync(file)
  if (data.length < 20 || data.toString('ascii', 0, 4) !== 'glTF' ||
      data.readUInt32LE(4) !== 2 || data.readUInt32LE(8) !== data.length ||
      data.toString('ascii', 16, 20) !== 'JSON') {
    throw new Error('Expected a GLB 2.0 file with a JSON chunk')
  }
  const doc = JSON.parse(data.toString('utf8', 20, 20 + data.readUInt32LE(12)))
  let triangles = 0
  for (const mesh of doc.meshes ?? []) {
    for (const part of mesh.primitives) {
      if ((part.mode ?? 4) !== 4) throw new Error('Only TRIANGLES primitives are supported')
      const count = doc.accessors[part.indices ?? part.attributes.POSITION].count
      if (count % 3) throw new Error('Invalid TRIANGLES count')
      triangles += count / 3
    }
  }
  return { file: basename(file), bytes: data.length, MB: (data.length / 1e6).toFixed(2),
    triangles, images: doc.images?.length ?? 0,
    meshopt: doc.extensionsUsed?.includes('EXT_meshopt_compression') ?? false }
}

const files = process.argv.slice(2)
if (!files.length) {
  console.error('Usage: node scripts/stats.mjs original.glb [mobile.glb ...]')
  process.exitCode = 1
} else {
  console.table(files.map(inspect))
}
