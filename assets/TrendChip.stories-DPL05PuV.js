import{n as e}from"./chunk-zsgVPwQN.js";import{Lt as t,a as n,n as r,o as i,t as a}from"./coffee-DTne4SGB.js";import{t as o}from"./jsx-runtime-CM0gwDA6.js";var s,c,l,u,d,f;e((()=>{n(),r(),s=o(),c={title:`Badge/TrendChip`,component:t,tags:[`autodocs`]},l={args:{text:`+12.5%`,value:12.5},render:function(e,t){let{TrendChip:n}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(n,{...e})}},u={...l,args:{text:`-4.8%`,value:-4.8}},d={args:{text:`+12.5%`,value:12.5},render:function(e,t){let{TrendChip:n}=t.globals.profile===`coffee`?a:i;return(0,s.jsx)(`div`,{className:`space-y-5`,children:[`default`,`dark`].map(e=>(0,s.jsxs)(`div`,{className:`space-y-2`,children:[(0,s.jsx)(`div`,{className:`text-xs font-medium text-muted-foreground`,children:e}),(0,s.jsxs)(`div`,{className:`flex flex-wrap gap-3`,children:[(0,s.jsx)(n,{text:`+12.5%`,value:12.5,variant:e}),(0,s.jsx)(n,{text:`-4.8%`,value:-4.8,variant:e}),(0,s.jsx)(n,{text:`0.0%`,value:0,variant:e})]})]},e))})}},f=[`Default`,`Negative`,`AllTrends`],l.parameters={...l.parameters,docs:{...l.parameters?.docs,source:{originalSource:`{
  args: { text: '+12.5%', value: 12.5 },
  render: function Demo(args, context) {
    const { TrendChip } = context.globals.profile === 'coffee' ? Coffee : Trading
    return <TrendChip {...args} />
  },
}`,...l.parameters?.docs?.source}}},u.parameters={...u.parameters,docs:{...u.parameters?.docs,source:{originalSource:`{ ...Default, args: { text: '-4.8%', value: -4.8 } }`,...u.parameters?.docs?.source}}},d.parameters={...d.parameters,docs:{...d.parameters?.docs,source:{originalSource:`{
  args: { text: '+12.5%', value: 12.5 },
  render: function Demo(_, context) {
    const { TrendChip } = context.globals.profile === 'coffee' ? Coffee : Trading
    return (
      <div className="space-y-5">
        {(['default', 'dark'] as const).map((variant) => (
          <div key={variant} className="space-y-2">
            <div className="text-xs font-medium text-muted-foreground">{variant}</div>
            <div className="flex flex-wrap gap-3">
              <TrendChip text="+12.5%" value={12.5} variant={variant} />
              <TrendChip text="-4.8%" value={-4.8} variant={variant} />
              <TrendChip text="0.0%" value={0} variant={variant} />
            </div>
          </div>
        ))}
      </div>
    )
  },
}`,...d.parameters?.docs?.source}}}}))();export{d as AllTrends,l as Default,u as Negative,f as __namedExportsOrder,c as default};