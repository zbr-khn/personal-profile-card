import {createRoot} from 'react-dom/client'
import Elias, {type EliasBook} from './components/ui/elias-author-hero'
import photo from './profile.webp'

const projects: EliasBook[]=[
  {label:'MoodVerses 2.0',title:'MoodVerses',coverLines:['Mood','Verses','2.0'],topics:['Kotlin','Gemini'],art:'sunrise',
   colors:{cover:'#f8dccb',type:'#171412',spine:'#ff9f80'},chapter:'Android app',chapterTitle:'MoodVerses',
   text:'An Android app built with Kotlin and Jetpack Compose. It connects to Google Gemini and includes an offline fallback.',url:'https://github.com/zbr-khn/MoodVerses'},
  {label:'EndoQuest',title:'EndoQuest',coverLines:['Endo','Quest'],topics:['Android','Game'],art:'path',
   colors:{cover:'#d3e6f1',type:'#171412',spine:'#a3c8de'},chapter:'Learning game',chapterTitle:'EndoQuest',
   text:'A game for dental students at Sharda University. Players work through mazes, timed quizzes and a root canal simulation.',url:'https://github.com/zbr-khn/EndoQuest/'}
]
createRoot(document.getElementById('root')!).render(
  <Elias brand={{name:'ZAK.',href:'#root'}} navStatus={{label:'New Delhi',detail:'India'}}
    navLinks={{left:[{label:'Portfolio',href:'https://zubairkhan-online.vercel.app/'}],right:[{label:'Contact',href:'mailto:khan.zubair3103@gmail.com'}]}}
    name={{first:'Zubair',last:'Ahmed Khan'}}
    intro={{roles:['JavaScript','React.js','TypeScript'],headline:['Software','Developer'],description:'I build responsive websites for clients and Android apps that use generative AI.'}}
    portrait={{src:photo,alt:'Zubair Ahmed Khan',width:1024,height:1024}}
    books={projects} bookCard={{href:"https://github.com/zbr-khn",open:"Open project",close:"Close and show next project after",folio:"1"}} motion={{bookCycle:7,letterStagger:0.035}}
    splash={{drawAt:0,drawDuration:0.35,floodAt:0.25,floodDuration:0.35,openAt:0.6,openDuration:0.45}}
    letter={{eyebrow:'Developer notes',greeting:'Field notes,',stamp:'ZAK',postmark:'New Delhi',seal:'Z',sealing:'Filed in project notes',counter:'Note',
      messages:['A weak connection shouldn’t stop someone from using an app. That’s why I build offline fallbacks.','For EndoQuest, I turned a dental syllabus into timed quizzes, mazes and a simulation.']}}
    socialLinks={[{label:'GitHub',href:'https://github.com/zbr-khn'},{label:'LinkedIn',href:'https://linkedin.com/in/zbrkhn'},{label:'Portfolio',href:'https://zubairkhan-online.vercel.app/'}]}/>
)

