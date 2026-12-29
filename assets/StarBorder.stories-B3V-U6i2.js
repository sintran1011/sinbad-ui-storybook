import{n as e}from"./chunk-zsgVPwQN.js";import{Wt as t,a as n,n as r,o as i,t as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";var s,c,l,u,d,f;e((()=>{n(),r(),s=o(),c={title:`Button/StarBorder`,component:t,tags:[`autodocs`]},l={args:{color:`#60a5fa`,duration:3e3},render:function(e,t){let{StarBorder:n}=t.globals.profile===`coffee`?a:i;return(0,s.jsxs)(`div`,{className:`relative inline-flex rounded-xl border border-border px-8 py-4`,children:[(0,s.jsx)(n,{...e}),`Animated border`]})}},u={render:function(e,t){let{StarBorder:n}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(`div`,{className:`flex flex-wrap gap-4`,children:Object.entries({blue:`#60a5fa`,red:`#fb7185`,orange:`#fb923c`,pink:`#f472b6`,green:`#4ade80`,yellow:`#facc15`,purple:`#c084fc`,cyan:`#22d3ee`}).map(([e,t])=>(0,s.jsxs)(`div`,{className:`relative inline-flex rounded-xl border border-border bg-card px-8 py-4`,children:[(0,s.jsx)(n,{color:t}),e]},e))})}},d={render:function(e,t){let{StarBorder:n}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(`div`,{className:`flex flex-wrap gap-4`,children:[1500,3e3,6e3].map(e=>(0,s.jsxs)(`div`,{className:`relative inline-flex rounded-xl border border-border px-8 py-4`,children:[(0,s.jsx)(n,{color:`#60a5fa`,duration:e}),e/1e3,`s`]},e))})}},f=[`Default`,`Colors`,`Speeds`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{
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
}`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}}}))();export{u as Colors,l as Default,d as Speeds,f as __namedExportsOrder,c as default};