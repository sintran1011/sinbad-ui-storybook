import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{Wt as n,a as r,n as i,o as a,t as o}from"./coffee-OzGVkF_d.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c=t({Colors:()=>f,Default:()=>d,Speeds:()=>p,__namedExportsOrder:()=>m,default:()=>u}),l,u,d,f,p,m,h=e((()=>{r(),i(),l=s(),u={title:`Button/StarBorder`,component:n,tags:[`autodocs`]},d={args:{color:`#60a5fa`,duration:3e3},render:function(e,t){let{StarBorder:n}=t.globals.profile===`coffee`?o:a;return(0,l.jsxs)(`div`,{className:`relative inline-flex rounded-xl border border-border px-8 py-4`,children:[(0,l.jsx)(n,{...e}),`Animated border`]})}},f={render:function(e,t){let{StarBorder:n}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(`div`,{className:`flex flex-wrap gap-4`,children:Object.entries({blue:`#60a5fa`,red:`#fb7185`,orange:`#fb923c`,pink:`#f472b6`,green:`#4ade80`,yellow:`#facc15`,purple:`#c084fc`,cyan:`#22d3ee`}).map(([e,t])=>(0,l.jsxs)(`div`,{className:`relative inline-flex rounded-xl border border-border bg-card px-8 py-4`,children:[(0,l.jsx)(n,{color:t}),e]},e))})}},p={render:function(e,t){let{StarBorder:n}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(`div`,{className:`flex flex-wrap gap-4`,children:[1500,3e3,6e3].map(e=>(0,l.jsxs)(`div`,{className:`relative inline-flex rounded-xl border border-border px-8 py-4`,children:[(0,l.jsx)(n,{color:`#60a5fa`,duration:e}),e/1e3,`s`]},e))})}},m=[`Default`,`Colors`,`Speeds`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: { color: '#60a5fa', duration: 3000 },
  render: function Demo(args, context) {
    const { StarBorder } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="relative inline-flex rounded-xl border border-border px-8 py-4">
        <StarBorder {...args} />
        Animated border
      </div>
    )
  },
}`,...d.parameters?.docs?.source}}},f.parameters={...f.parameters,docs:{...f.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { StarBorder } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="flex flex-wrap gap-4">
        {Object.entries({
          blue: '#60a5fa',
          red: '#fb7185',
          orange: '#fb923c',
          pink: '#f472b6',
          green: '#4ade80',
          yellow: '#facc15',
          purple: '#c084fc',
          cyan: '#22d3ee',
        }).map(([name, color]) => (
          <div
            key={name}
            className="relative inline-flex rounded-xl border border-border bg-card px-8 py-4"
          >
            <StarBorder color={color} />
            {name}
          </div>
        ))}
      </div>
    )
  },
}`,...f.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { StarBorder } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="flex flex-wrap gap-4">
        {[1500, 3000, 6000].map((duration) => (
          <div
            key={duration}
            className="relative inline-flex rounded-xl border border-border px-8 py-4"
          >
            <StarBorder color="#60a5fa" duration={duration} />
            {duration / 1000}s
          </div>
        ))}
      </div>
    )
  },
}`,...p.parameters?.docs?.source}}}}));h();export{f as Colors,d as Default,p as Speeds,m as __namedExportsOrder,u as default,h as n,c as t};