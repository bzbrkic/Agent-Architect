import React, {useState, useEffect} from 'react'

export default function ThemeToggle(){
  const [theme, setTheme] = useState(localStorage.getItem('aa:theme') || 'light')

  useEffect(()=>{
    document.documentElement.setAttribute('data-theme', theme)
    localStorage.setItem('aa:theme', theme)
  },[theme])

  return (
    <div className="theme-toggle">
      <label className="switch">
        <input type="checkbox" checked={theme==='dark'} onChange={e=>setTheme(e.target.checked? 'dark':'light')} />
        <span className="slider" />
      </label>
    </div>
  )
}
