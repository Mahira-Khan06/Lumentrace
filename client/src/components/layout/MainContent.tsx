interface MainContentProps {
  children: React.ReactNode
}

export function MainContent({ children }: MainContentProps) {
  return (
    <main style={{
      marginLeft: "var(--sidebar-width)",
      marginTop: "var(--topnav-height)",
      padding: "24px",
      minHeight: "calc(100vh - var(--topnav-height))",
      background: "var(--bg-base)",
    }}>
      {children}
    </main>
  )
}