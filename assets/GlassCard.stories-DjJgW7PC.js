import{n as e,r as t}from"./chunk-zsgVPwQN.js";import{Et as n,a as r,n as i,o as a,t as o}from"./coffee-B5WoxL2u.js";import{t as s}from"./jsx-runtime-CM0gwDA6.js";var c=t({Colors:()=>p,Default:()=>d,__namedExportsOrder:()=>m,default:()=>u}),l,u,d,f,p,m,h=e((()=>{r(),i(),l=s(),u={title:`Card/GlassCard`,component:n,tags:[`autodocs`],args:{children:`Balance`}},d={args:{color:`emerald`,className:`max-w-sm`},render:function(e,t){let{GlassCard:n}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(n,{...e,children:(0,l.jsxs)(`div`,{className:`p-6`,children:[(0,l.jsx)(`div`,{className:`text-sm`,children:`Balance`}),(0,l.jsx)(`div`,{className:`text-3xl font-bold`,children:`$12,450`})]})})}},f=[`emerald`,`sky`,`amber`,`rose`,`violet`,`indigo`,`cyan`,`slate`],p={render:function(e,t){let{GlassCard:n}=t.globals.profile===`coffee`?o:a;return(0,l.jsx)(`div`,{className:`grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))] gap-5`,children:f.map((e,t)=>(0,l.jsx)(n,{color:e,children:(0,l.jsxs)(`div`,{className:`p-5`,children:[(0,l.jsx)(`div`,{className:`text-sm font-medium`,children:e}),(0,l.jsxs)(`div`,{className:`mt-2 text-2xl font-bold`,children:[`$`,(12450+t*720).toLocaleString(`en-US`)]}),(0,l.jsx)(`div`,{className:`mt-1 text-xs opacity-80`,children:`Account balance`})]})},e))})}},m=[`Default`,`Colors`],d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: { color: 'emerald', className: 'max-w-sm' },
  render: function Demo(args, context) {
    const { GlassCard } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <GlassCard {...args}>
        <div className="p-6">
          <div className="text-sm">Balance</div>
          <div className="text-3xl font-bold">$12,450</div>
        </div>
      </GlassCard>
    )
  },
}`,...d.parameters?.docs?.source}}},p.parameters={...p.parameters,docs:{...p.parameters?.docs,source:{originalSource:`{
  render: function Demo(_, context) {
    const { GlassCard } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))] gap-5">
        {colors.map((color, index) => (
          <GlassCard key={color} color={color}>
            <div className="p-5">
              <div className="text-sm font-medium">{color}</div>
              <div className="mt-2 text-2xl font-bold">
                \${(12450 + index * 720).toLocaleString('en-US')}
              </div>
              <div className="mt-1 text-xs opacity-80">Account balance</div>
            </div>
          </GlassCard>
        ))}
      </div>
    )
  },
}`,...p.parameters?.docs?.source}}}}));h();export{p as Colors,d as Default,m as __namedExportsOrder,u as default,h as n,c as t};