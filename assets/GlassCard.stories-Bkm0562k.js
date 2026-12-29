import{n as e}from"./chunk-zsgVPwQN.js";import{Et as t,a as n,n as r,o as i,t as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";var s,c,l,u,d,f;e((()=>{n(),r(),s=o(),c={title:`Card/GlassCard`,component:t,tags:[`autodocs`],args:{children:`Balance`}},l={args:{color:`emerald`,className:`max-w-sm`},render:function(e,t){let{GlassCard:n}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(n,{...e,children:(0,s.jsxs)(`div`,{className:`p-6`,children:[(0,s.jsx)(`div`,{className:`text-sm`,children:`Balance`}),(0,s.jsx)(`div`,{className:`text-3xl font-bold`,children:`$12,450`})]})})}},u=[`emerald`,`sky`,`amber`,`rose`,`violet`,`indigo`,`cyan`,`slate`],d={render:function(e,t){let{GlassCard:n}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(`div`,{className:`grid grid-cols-[repeat(auto-fit,minmax(190px,1fr))] gap-5`,children:u.map((e,t)=>(0,s.jsx)(n,{color:e,children:(0,s.jsxs)(`div`,{className:`p-5`,children:[(0,s.jsx)(`div`,{className:`text-sm font-medium`,children:e}),(0,s.jsxs)(`div`,{className:`mt-2 text-2xl font-bold`,children:[`$`,(12450+t*720).toLocaleString(`en-US`)]}),(0,s.jsx)(`div`,{className:`mt-1 text-xs opacity-80`,children:`Account balance`})]})},e))})}},f=[`Default`,`Colors`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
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
}`,...l.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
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
}`,...d.parameters?.docs?.source}}}}))();export{d as Colors,l as Default,f as __namedExportsOrder,c as default};