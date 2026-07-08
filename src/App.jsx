import Section1 from "./components/Section1/Section1";
import Section2 from "./components/Section2/Section2"
import Page1Content from "./components/Section1/Page1Content";

const users = [
  {
    img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?q=80&w=2576&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro: 'Experienced consultant known for delivering client satisfaction through strategic insights and clear communication.',
    color: 'royalblue',
    tag: 'Satisfied'
  },
  {
    img: 'https://plus.unsplash.com/premium_photo-1661769159995-f3af0089875f?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro: 'Community advocate dedicated to improving access to essential services and empowering underserved groups.',
    color: 'lightseagreen',
    tag: 'Underserved'
  },
  {
    img: 'https://images.unsplash.com/photo-1498758536662-35b82cd15e29?q=80&w=2576&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro: 'Financial advisor focused on innovative solutions for underbanked communities, bridging gaps in financial inclusion.',
    color: 'orange',
    tag: 'Underbanked'
  },
  {
    img: 'https://images.unsplash.com/photo-1600275669439-14e40452d20b?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro: 'Creative professional with a flair for design and branding, bringing fresh perspectives to modern marketing.',
    color: 'pink',
    tag: 'Underwear'
  },
  {
    img: 'https://images.unsplash.com/photo-1748785826435-83c5062a5737?q=80&w=774&auto=format&fit=crop&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D',
    intro: 'Reliable team player with a balanced approach to problem-solving and consistent performance across projects.',
    color: 'black',
    tag: 'Average'
  }
]

function App() {
  return (
    <div className="h-screen w-full">
      <Section1 users={users} />
      <Section2 />
    </div>
  );
}

export default App;