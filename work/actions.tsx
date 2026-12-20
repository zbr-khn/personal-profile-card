import {useState, useRef} from 'react'
import {Moon, Sun, Download} from 'lucide-react'
import pdf from '../resume.pdf'

export function Actions(){
  const [dark,setDark]=useState(document.documentElement.dataset.theme==='dark')
  const start=useRef(0)
  const dragged=useRef(false)
  function select(next:boolean){
    const mode=next?'dark':'light'
    document.documentElement.dataset.theme=mode
    setDark(next)
    try { localStorage.setItem('profile-theme',mode) } catch {}
  }
  return <div className="actions">
    <button type="button" role="switch" aria-label="Dark mode" aria-checked={dark}
      title={dark?'Switch to day mode':'Switch to night mode'}
      onPointerDown={e=>{
        start.current=e.clientX
        dragged.current=false
        e.currentTarget.setPointerCapture(e.pointerId)
      }}
      onPointerUp={e=>{
        const dx=e.clientX-start.current
        dragged.current=Math.abs(dx)>6
        if(dragged.current) select(dx>0)
      }}
      onClick={e=>{if(!dragged.current || !e.detail) select(!dark)}}
      onKeyDown={e=>{
        if(e.key==='ArrowLeft'||e.key==='ArrowRight'){
          e.preventDefault()
          select(e.key==='ArrowRight')
        }
      }}>
      <span className="track" aria-hidden="true"><Sun size={16}/><Moon size={16}/></span>
    </button>
    <a href={location.protocol==='file:'?pdf:'resume.pdf'} download="Zubair-Ahmed-Khan-Resume.pdf">Download Résumé <Download size={17}/></a>
  </div>
}
