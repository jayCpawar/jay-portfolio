import { Line } from '@react-three/drei'
import { useMemo } from 'react'
import { SECTOR_LIST } from '../config/destinations'
import { useUniverse } from '../context/useUniverse'

interface OrbitalPathsProps {
  simplified: boolean
}

function createCirclePoints(
  radius: number,
  segments: number,
): [number, number, number][] {
  const pts: [number, number, number][] = []
  for (let i = 0; i <= segments; i++) {
    const angle = (i / segments) * Math.PI * 2
    pts.push([Math.cos(angle) * radius, 0, Math.sin(angle) * radius])
  }
  return pts
}

export function OrbitalPaths({ simplified }: OrbitalPathsProps) {
  const { activeDestination, hoveredDestination } = useUniverse()

  const ringPoints = useMemo(() => {
    const segs = simplified ? 48 : 96
    return {
      inner: createCirclePoints(4.5, segs),
      mid: createCirclePoints(7.4, segs),
      outer: createCirclePoints(10.6, segs),
    }
  }, [simplified])

  return (
    <group>
      <Line
        points={ringPoints.inner}
        color="#1677C8"
        transparent
        opacity={0.12}
        lineWidth={1}
      />
      <Line
        points={ringPoints.mid}
        color="#55CFFF"
        transparent
        opacity={0.14}
        lineWidth={1}
      />
      {!simplified && (
        <Line
          points={ringPoints.outer}
          color="#8B7CFF"
          transparent
          opacity={0.09}
          lineWidth={1}
        />
      )}

      {!simplified &&
        SECTOR_LIST.map((sector) => {
          const isHighlighted =
            activeDestination === sector.id || hoveredDestination === sector.id
          return (
            <Line
              key={sector.id}
              points={[[0, 0, 0], sector.position]}
              color={sector.accentHex}
              transparent
              opacity={isHighlighted ? 0.42 : 0.1}
              lineWidth={isHighlighted ? 1.5 : 1}
              dashed
              dashSize={0.35}
              gapSize={0.25}
            />
          )
        })}
    </group>
  )
}
