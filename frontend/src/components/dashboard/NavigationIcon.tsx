type NavigationIconProps = {
  path: string
}

export function NavigationIcon({ path }: NavigationIconProps) {
  return (
    <svg aria-hidden="true" viewBox="0 0 24 24" fill="none">
      <path d={path} />
    </svg>
  )
}
